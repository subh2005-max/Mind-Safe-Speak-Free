# Mind Safe Speak Free — Architectural Decision Records (ADR)

## ADR 001: Stateless Express Backend + Supabase Foundation
- **Context**: The application requires high availability, realtime messaging, relational data persistence, and secure authentication.
- **Decision**: Use a stateless Node.js + Express backend in TypeScript for business logic, deterministic crisis checks, and AI orchestration. Use Supabase for PostgreSQL, Supabase Auth, and Supabase Realtime subscriptions.
- **Consequence**: Backend instances can scale horizontally with zero shared memory state.

## ADR 002: Deterministic Safety Over LLM Classification
- **Context**: LLMs can hallucinate, experience latency spikes, or fail during API outages.
- **Decision**: Crisis detection, intake triage scoring, politeness checks, and output validation are 100% deterministic rule engines. An optional classifier may raise crisis severity, never lower it.
- **Consequence**: Zero latency variance, reliable crisis intervention, and immunity to prompt injection on safety paths.

## ADR 003: Client-Side Journal & Companion Transcript Isolation
- **Context**: Student reflections, drafts, and AI companion conversations are sensitive personal data.
- **Decision**: Keep journaling (`Talk to Yourself`) and companion conversation context purely client-side. Never create backend journal or companion transcript tables; store only privacy-preserving `companion_traces` metadata.
- **Consequence**: Zero risk of server-side transcripts leaking student reflections.

## ADR 004: Bounded Gemini Companion with 10s Timeout, 1 Retry & Fallback
- **Context**: AI companions must offer gentle comfort without clinical overreach or latency hangs.
- **Decision**: Implement the `Generator` provider interface returning `Result<GenerateResponse>` (`Ok<T> | ProviderError`), bounded to 10-second timeout, 1 retry, 10-turn context, strict 150-word JSON output validation, and deterministic `FallbackService` replies when unavailable or validation fails twice.
- **Consequence**: Consistent, warm experience with zero unhandled exceptions crossing service boundaries.

## ADR 005: Privacy-Enforcing Logger
- **Context**: Logging request payloads can accidentally leak student emails, tokens, location, or distress messages.
- **Decision**: Implement a structured logger with automatic redaction for keys containing `email`, `password`, `message`, `text`, `content`, `token`, `authorization`. Server logs must never contain secrets, message content, email addresses, or coordinates.
- **Consequence**: Logs remain privacy-preserving under a 30-day retention assumption.

## ADR 006: College Email Domain Restriction (Trigger vs Supabase Auth Hook)
- **Context**: Design Doc Section 6 specifies a `BEFORE INSERT` trigger on `auth.users` checking `public.allowed_domains`, noting that hosted Supabase projects may restrict triggers on `auth.users`.
- **Decision**: Keep `public.enforce_college_domain()` in `002_design_doc_alignment.sql` (commented out by default so migrations succeed without superuser privileges on `auth.users`), enforce `allowed_domains` + `ALLOWED_COLLEGE_DOMAINS` in `AuthService.requestEmailVerification`, and document enabling either the `auth.users` trigger (where permitted) or Supabase's `before-user-created` Auth Hook in production.
- **Consequence**: Domain restriction works out of the box on OTP requests and can be enforced at the Auth DB/Hook layer once deployed to Supabase.

## ADR 007: Repository Layout (`frontend/` + `backend/` vs `packages/contracts`)
- **Context**: The Design Doc references a monorepo with `packages/contracts`, while the existing teammate repository separates `frontend/` (React + Vite prototype) and `backend/` (Node/Express/TypeScript).
- **Decision**: Preserve teammates' existing `frontend/` and `backend/` layout without restructuring; keep shared Zod request/response schemas and deterministic safety constants/rules in `backend/src/shared/` (`schemas/`, `constants/`, `types/`, `errors/`).
- **Consequence**: Avoids breaking existing Vite/Express setups; migrating to npm workspaces + `packages/contracts` remains an optional clean refactor when adding the Expo Android app.

## ADR 008: `profiles` Primary Key Alignment (`id` + `user_id`) & `intake_results.score`
- **Context**: Migration `001_initial_schema.sql` created `profiles(id, user_id UNIQUE)` and `intake_results(id, user_id, band, score NOT NULL, evaluated_at)`, whereas Design Doc Section 6 shows `profiles(id = auth.users.id)` and `intake_results(user_id, band, created_at)` without storing scores.
- **Decision**: Never edit `001_initial_schema.sql`. Keep `profiles.user_id` as the authoritative `auth.users(id)` reference in migrations `002`/`003`, and write `score: 0` in `intake_results` while returning only `band` (plus transient computed score in the response) and never storing individual question answers.
- **Consequence**: Fully backward-compatible with applied migration `001` and honors the non-storage invariant for individual intake answers.

## ADR 009: Account Deletion Behavior (`DELETE /v1/me`)
- **Context**: `001_initial_schema.sql` uses `ON DELETE CASCADE` on `messages.sender_id`, while the initial `AccountService` stub anonymized messages to `'Former Student'`. Design Doc Section 6 Retention table states room messages are *"Deleted with the account"*.
- **Decision**: `DELETE /v1/me` explicitly deletes the user's `messages`, `profiles`, `intake_results`, `crisis_alerts`, `user_strikes`, `guideline_acceptances`, `room_memberships`, `user_preferences`, `companion_traces`, and `message_reports`, nullifies `crisis_events.user_id` (preserving anonymous 12-month event counts without PII), and deletes the Supabase Auth record via `supabaseAdmin.auth.admin.deleteUser(userId)`.
- **Consequence**: Complete erasure of user-identifiable server data and Auth email upon account deletion.

## ADR 010: Prototype Rate Limits & Unverified Helpline Draft Notice
- **Context**: `express-rate-limit` defaults to in-memory storage, and Design Doc Section 4 states crisis wording and helpline numbers require counsellor verification before any real student uses the app.
- **Decision**: Document in-memory rate-limit counters as prototype-only (reset on restart; never relied on for safety or authorization). Mark all helpline entries in `GET /v1/config` with `verifiedForRelease: false` and include a bundled fallback notice until verified by a counsellor.
- **Consequence**: Clear boundary between prototype behavior and production requirements.
