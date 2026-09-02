# BugMemory

**A personal, searchable memory for bugs you've already fixed.**

Paste an error, and BugMemory searches your own past fixes by *meaning*, not exact wording — so a differently-worded error still finds the right solution. No more re-Googling something you've already solved.

**Live:** [Bugmemory](https://bugmemory-ashen.vercel.app)

---

## The problem

You hit an error, think *"wait, I've fixed this before,"* then spend 20 minutes digging through old projects, browser history, and Stack Overflow tabs trying to remember how. BugMemory solves this by letting you file a fix once, then find it again instantly — even if you describe the error completely differently the second time.

## How it works

1. **File it** — when you solve a bug, log the error and how you fixed it. Takes 20 seconds.
2. **Search it** — next time something breaks, paste the error. BugMemory searches by meaning, not exact text.
3. **Recall it** — if you've solved it before, your own fix shows up instantly.

Optionally, mark a fix **public** — it becomes part of a shared, searchable community archive that helps other developers who hit the same wall, while your private fixes stay private.

---

## Features

- **Semantic search** over your own debugging history — vector embeddings mean a reworded error still finds the right past fix
- **Personal library** — browse and filter every fix you've logged, by project or keyword
- **Full CRUD** — edit or delete any entry
- **Patterns** — see which errors and projects you hit most
- **Community archive** — opt-in public sharing, with individually shareable, SEO-friendly bug pages
- **Guest browsing** — search and explore without an account; login only required to save/log the bug

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Database | [Supabase](https://supabase.com) — Postgres + [pgvector](https://github.com/pgvector/pgvector) |
| Embeddings | [Google Gemini](https://ai.google.dev) (`gemini-embedding-001`) |
| Auth | Supabase Auth (email/OTP + Google OAuth) |
| Rate limiting | [Upstash Redis](https://upstash.com) |
| Email | [Resend](https://resend.com) |
| Hosting | [Vercel](https://vercel.com) |
| Language | TypeScript |
| Styling | Tailwind CSS |

---

## Architecture notes

A few real engineering problems solved along the way, documented here in case they help someone hitting the same thing:

- **Postgres RLS recursion** — a Row Level Security policy that queries its own table can trigger infinite recursion. Fixed by routing the check through a `security definer` function instead of having the policy query the same table directly.
- **Embedding model deprecation mid-build** — `text-embedding-004` was deprecated in favor of `gemini-embedding-001`, which also defaults to a different vector dimension. Required migrating stored embeddings and explicitly requesting a matching output size.
- **Next.js 16 middleware deprecation** — `middleware.ts`-based auth is no longer recommended (see [CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)). Auth checks were moved into layouts instead, per Next.js's current guidance.

---

## Getting started locally

```bash
git clone https://github.com/TheAihtesham/Bugmemory.git
cd Bugmemory
npm install
```

Fill in `.env.local` with your own keys:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Run the database migrations in `supabase/migrations/` against your own Supabase project (via the SQL Editor, in order), then:

```bash
npm run dev
```

---

## Roadmap

- [ ] Stripe-powered Pro tier (unlimited storage)
- [ ] "Ask your archive" — natural-language Q&A over your own debugging history
- [ ] Recurring pattern alerts
- [ ] VSCode Marketplace publish 

---

## Built by

[Aihtesham Chaudhary](https://github.com/TheAihtesham) — full-stack developer.
