# Mind Safe Speak Free — Backend

> **Prototype Disclaimer**: This backend is a **safety-minded prototype**, not production-ready. Crisis wording and helpline numbers require counsellor review and verification before any real student uses the app. In-memory rate-limit counters reset on server restart and must not be relied upon for authorization or safety correctness.

Stateless Node.js + Express + TypeScript API over Supabase (PostgreSQL, Auth, Realtime) and Gemini (behind the `Generator` provider interface).

## Architecture Highlights
- **Stateless Express API (`/v1`)**: Request validation with Zod, RFC 7807 `application/problem+json` errors, `request_id` on every response.
- **Supabase Core**: PostgreSQL with Row-Level Security (RLS) on every exposed table, Supabase Auth Bearer token verification, and Realtime subscriptions for visible room messages only.
- **Deterministic Safety Engine**: Crisis detection across normalized English, Hinglish, and Hindi runs deterministically before any LLM call; optional classifier can only raise severity, never lower it.
- **Bounded Companion Pipeline**: 10-second timeout, 1 retry, 150-word limit, allowed tool validation (`start_breathing`, `open_journal`, `suggest_room`, `offer_volunteer`), and typed canned fallback.
- **Privacy Invariants**: No journal storage, no companion transcripts stored, no individual intake answers stored, no crisis text stored, and real email isolated in `auth.users`.

## Local Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and fill in your values (never commit `.env` or real secrets):
```bash
cp .env.example .env
```
Required variables:
- `PORT` (default `4000`)
- `FRONTEND_URL` (e.g. `http://localhost:3000`)
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY` (optional for local testing; uses deterministic fallback when unset/mock)
- `ALLOWED_COLLEGE_DOMAINS` (comma-separated, e.g. `edu.in,ac.in`)

### 3. Apply Supabase Migrations & Seeds
Run in order in your Supabase SQL Editor:
1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/policies/001_rls_policies.sql`
3. `supabase/migrations/002_design_doc_alignment.sql`
4. `supabase/migrations/003_complete_alignment.sql`
5. `supabase/seed.sql`

> **Supabase Auth Domain Hook**: Hosted Supabase may disallow triggers on `auth.users`. Check if `CREATE TRIGGER enforce_domain` in `002` can be enabled; otherwise configure a Supabase `before-user-created` Auth Hook referencing `public.allowed_domains`.

### 4. Run & Verify
```bash
# Development server
npm run dev

# Typecheck
npm run lint

# Build
npm run build

# Run unit & boundary tests
npm test
```

## Documentation
- [API Contracts](docs/api.md)
- [Database, RLS & Retention](docs/database.md)
- [Safety Architecture](docs/safety.md)
- [Architecture Decision Records](docs/decisions.md)
