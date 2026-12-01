import {
  buildAiContext,
  buildLlmPrompt,
  smallTalkAnswer,
  type AskMatch,
  type HistoryTurn,
} from "../src/lib/askPortfolio";

export const config = {
  runtime: "edge",
};

type Body = {
  query?: string;
  history?: unknown;
};

type ChatTurn = { role: "user" | "assistant"; content: string };

const MAX_QUERY = 280;
const MAX_HISTORY = 6;
const MAX_HISTORY_TEXT = 600;
const PROVIDER_TIMEOUT_MS = 12000;

function sanitizeHistory(raw: unknown): HistoryTurn[] {
  if (!Array.isArray(raw)) return [];
  const out: HistoryTurn[] = [];
  for (const item of raw.slice(-MAX_HISTORY)) {
    if (!item || typeof item !== "object") continue;
    const { role, text } = item as { role?: unknown; text?: unknown };
    if (role !== "user" && role !== "assistant") continue;
    if (typeof text !== "string") continue;
    const trimmed = text.trim().slice(0, MAX_HISTORY_TEXT);
    if (!trimmed) continue;
    out.push({ role, text: trimmed });
  }
  return out;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function serializeMatches(matches: AskMatch[]) {
  return matches.map((m) => ({
    id: m.chunk.id,
    title: m.chunk.title,
    text: m.chunk.text,
    tags: m.chunk.tags,
    source: m.chunk.source,
    score: m.score,
  }));
}

async function generateWithGroq(
  model: string,
  extra: Record<string, unknown>,
  messages: { role: string; content: string }[],
  apiKey: string,
): Promise<{ text: string | null; error: string | null }> {
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ model, temperature: 0.3, ...extra, messages }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });

    const raw = await res.text();
    if (!res.ok) {
      try {
        const err = JSON.parse(raw) as { error?: { message?: string } };
        return {
          text: null,
          error: err.error?.message ?? `Groq HTTP ${res.status}`,
        };
      } catch {
        return { text: null, error: `Groq HTTP ${res.status}` };
      }
    }

    const data = JSON.parse(raw) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return { text: text || null, error: text ? null : "Empty Groq response" };
  } catch (e) {
    return { text: null, error: e instanceof Error ? e.message : "Groq failed" };
  }
}

async function generateWithGemini(
  system: string,
  turns: ChatTurn[],
  apiKey: string,
): Promise<string | null> {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: turns.map((t) => ({
          role: t.role === "assistant" ? "model" : "user",
          parts: [{ text: t.content }],
        })),
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 400,
        },
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim();
    return text || null;
  } catch {
    return null;
  }
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const query = typeof body.query === "string" ? body.query.trim() : "";
  if (!query || query.length > MAX_QUERY) {
    return json({ error: "Query must be 1 to 280 characters" }, 400);
  }

  const smallTalk = smallTalkAnswer(query);
  if (smallTalk) {
    return json({
      answer: smallTalk,
      empty: true,
      mode: "local",
      matches: [],
    });
  }

  const history = sanitizeHistory(body.history);
  const { matches, passages } = buildAiContext(query, history);
  const { system } = buildLlmPrompt(query, passages);
  const turns: ChatTurn[] = [
    ...history.map((t) => ({ role: t.role, content: t.text })),
    { role: "user", content: query },
  ];
  const groqKey = process.env.GROQ_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  let answer: string | null = null;
  let providerError: string | null = null;
  if (groqKey) {
    const messages = [{ role: "system", content: system }, ...turns];
    let groq = await generateWithGroq(
      "openai/gpt-oss-20b",
      {
        reasoning_effort: "low",
        include_reasoning: false,
        max_completion_tokens: 1024,
      },
      messages,
      groqKey,
    );
    if (!groq.text) {
      groq = await generateWithGroq(
        "llama-3.3-70b-versatile",
        { max_completion_tokens: 400 },
        messages,
        groqKey,
      );
    }
    answer = groq.text;
    providerError = groq.error;
  }
  if (!answer && geminiKey) {
    answer = await generateWithGemini(system, turns, geminiKey);
  }

  if (!answer) {
    // No key configured or provider error: tell the client to use local compose
    return json(
      {
        error: "LLM unavailable",
        providerError:
          process.env.NODE_ENV === "development" ? providerError : undefined,
        empty: false,
        mode: "local",
        matches: serializeMatches(matches),
      },
      503,
    );
  }

  return json({
    answer,
    empty: false,
    mode: "llm",
    matches: serializeMatches(matches),
  });
}
