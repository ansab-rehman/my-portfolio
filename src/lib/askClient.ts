import {
  askPortfolio,
  sourceHref,
  sourceLabel,
  type AskResult,
  type HistoryTurn,
  type KnowledgeSource,
} from "./askPortfolio";

type ApiAskResponse = {
  answer: string;
  empty: boolean;
  mode: "llm" | "local";
  matches: {
    id: string;
    title: string;
    text: string;
    tags: string[];
    source: KnowledgeSource;
    score: number;
  }[];
  error?: string;
};

const MAX_HISTORY = 6;
const MAX_HISTORY_TEXT = 600;
const CLIENT_TIMEOUT_MS = 20000;

/**
 * Prefer the Vercel /api/ask LLM route; fall back to local retrieval compose.
 */
export async function askPortfolioSmart(
  query: string,
  priorMessages: HistoryTurn[] = [],
): Promise<AskResult> {
  const local = askPortfolio(query);

  const history = priorMessages
    .filter((m) => typeof m.text === "string" && m.text.trim().length > 0)
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, MAX_HISTORY_TEXT),
    }));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, history }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return local;
    }

    const data = (await res.json()) as ApiAskResponse;
    if (!data?.answer || typeof data.answer !== "string") {
      return local;
    }

    return {
      answer: data.answer,
      empty: Boolean(data.empty),
      mode: data.mode === "llm" ? "llm" : "local",
      matches:
        data.matches?.map((m) => ({
          chunk: {
            id: m.id,
            title: m.title,
            text: m.text,
            tags: m.tags,
            source: m.source,
          },
          score: m.score,
        })) ?? local.matches,
    };
  } catch {
    return local;
  } finally {
    clearTimeout(timer);
  }
}

export { sourceHref, sourceLabel };
