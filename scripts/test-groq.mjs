#!/usr/bin/env node
/**
 * Local Groq diagnostic for Ask-the-portfolio.
 *
 * Usage:
 *   GROQ_API_KEY=gsk_... node scripts/test-groq.mjs
 *   # or: export GROQ_API_KEY from .env.local first
 */

const key = process.env.GROQ_API_KEY?.trim();
const models = ["openai/gpt-oss-20b", "llama-3.1-8b-instant"];

if (!key) {
  console.error("❌ GROQ_API_KEY is not set.");
  console.error("");
  console.error("Local setup:");
  console.error("  1. cp .env.example .env.local");
  console.error("  2. Add your key from https://console.groq.com/keys");
  console.error("  3. GROQ_API_KEY=gsk_... node scripts/test-groq.mjs");
  console.error("");
  console.error("Full /api/ask test needs Vercel dev (vite dev does NOT run /api):");
  console.error("  npx vercel dev");
  process.exit(1);
}

console.log(`✓ GROQ_API_KEY present (${key.length} chars, starts with ${key.slice(0, 4)}...)`);

for (const model of models) {
  console.log(`\n--- Testing model: ${model} ---`);
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.25,
      max_tokens: 40,
      messages: [
        { role: "system", content: "Reply in one short sentence." },
        { role: "user", content: "Say hello." },
      ],
    }),
  });

  const body = await res.text();
  console.log(`HTTP ${res.status}`);
  try {
    const json = JSON.parse(body);
    if (json.error) {
      console.log("Error:", JSON.stringify(json.error, null, 2));
    } else {
      const text = json.choices?.[0]?.message?.content;
      console.log("OK:", text ?? json);
    }
  } catch {
    console.log(body.slice(0, 500));
  }
}
