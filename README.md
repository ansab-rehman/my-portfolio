# Ansab Rehman — Portfolio

Soft-dark, product-spec personal site for [Ansab Rehman](https://linkedin.com/in/ansabrehman/),
with a built-in "Ask the portfolio" chat. Built with Vite, React, and TypeScript.
No UI kit, no template layout.

**Live:** [ansabrehman.com](https://ansabrehman.com/)

## Local development

Requires Node 20+.

```bash
npm install
npm run dev       # Vite dev server (usually http://localhost:5173)
npm run build     # type-check + production build → dist/
npm run preview   # serve dist locally
npm run lint      # oxlint
```

`npm run dev` serves the site only. It does **not** run `/api/ask`, so the chat uses
local retrieval. To test the LLM route locally:

```bash
cp .env.example .env.local   # add GROQ_API_KEY and/or GEMINI_API_KEY
npx vercel dev
```

To check a Groq key and its models without the app:

```bash
GROQ_API_KEY=gsk_... node scripts/test-groq.mjs
```

## Project structure

```
api/ask.ts                     Vercel Edge function for the Ask chat
src/
  App.tsx, main.tsx            App shell
  content.ts                   Site copy (work, tenure, testimonials, links)
  components/                  Page sections (Opening, SelectedWork, Craft, Tenure,
                               Testimonials, Close) + Ask chat (AskPortfolio, AskFab)
  data/portfolio-knowledge.json  Knowledge base the chat retrieves from
  lib/                         Retrieval, prompt building, chat history, API client
  hooks/                       Theme toggle, scroll reveal
  assets/                      Portrait, logos, case-study media, fonts
public/                        CV PDF, favicon, Open Graph image
scripts/test-groq.mjs          Groq key/model diagnostic
```

## Ask the portfolio

1. The client sends the question (1–280 characters) plus the last 6 chat turns to
   `POST /api/ask`.
2. Greetings, small talk and goodbyes are answered directly, with no LLM call.
3. Otherwise the route retrieves matching passages from
   `src/data/portfolio-knowledge.json` and asks an LLM for a short, grounded answer.
   It tries each provider in order:
   - Groq `openai/gpt-oss-20b` (low reasoning effort)
   - Groq `llama-3.3-70b-versatile` (if the first returns nothing)
   - Gemini `gemini-2.5-flash-lite` (if no Groq answer)
4. If no key is set or every provider fails, the route returns `503` and the client
   composes an answer from local retrieval. The chat keeps working either way.

To answer new questions, update `portfolio-knowledge.json`.

### API keys

1. Create a free key at [Groq Console](https://console.groq.com/keys) (preferred)
   or [Google AI Studio](https://aistudio.google.com/apikey).
2. In Vercel → Project → **Settings** → **Environment Variables**, add
   `GROQ_API_KEY` and/or `GEMINI_API_KEY`.
3. Redeploy.

## Deploy

### Vercel (recommended — includes the LLM chat)

Connect the GitHub repo in Vercel. Framework: **Vite**, output: **`dist`**.
Add the environment variables above. `vercel.json` rewrites non-API routes to
`index.html` for SPA routing. Every push to `main` redeploys.

### Cloudflare Pages / Workers (static only)

In the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** →
**Create** → connect the repo, then set:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** 20+

`wrangler.jsonc` configures SPA fallback. `/api/ask` is a Vercel function, so on
Cloudflare the chat falls back to local retrieval unless you port it to a Worker.

## Custom domain — `ansabrehman.com`

Add `ansabrehman.com` and `www.ansabrehman.com` under your host's **Domains**
(Vercel) or **Custom domains** (Cloudflare Pages), then point DNS at it:

- Domain on Cloudflare: records are usually created for you. Wait for SSL to show **Active**.
- Domain elsewhere: switch nameservers to the host, or add the A/CNAME records it shows.

<details>
<summary>Choosing a registrar</summary>

Check live prices the day you buy (registry fees drift):

| Priority | Registrar | Notes |
| --- | --- | --- |
| Best long-term | [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) | At-cost `.com` (~$10/yr, register = renew), free WHOIS privacy. Requires Cloudflare DNS. |
| Best UX + extras | [Porkbun](https://porkbun.com) | Near at-cost (~$11/yr flat), free privacy + email forwarding. |
| Lowest year-1 only | [Namecheap](https://www.namecheap.com) | Promo first year; renewals usually higher. |

Avoid registrars that sell year 1 for $1–5 and then renew near $20+.

</details>

## Contact

The site uses mailto + LinkedIn only (no form backend):

- Email: ansabrehman@hotmail.com
- LinkedIn: https://linkedin.com/in/ansabrehman/

## Stack

- Vite + React 19 + TypeScript
- Plain CSS with design tokens (no Tailwind), light/dark theme
- Vercel Edge function for the chat (Groq, Gemini fallback)
- oxlint
- Fonts: Fraunces, Newsreader, IBM Plex Sans, IBM Plex Mono
