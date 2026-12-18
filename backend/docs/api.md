# Mind Safe Speak Free — API Specification (v1)

> **Prototype Maturity Notice**: MSSF is a safety-minded prototype. Helpline numbers and crisis wording require counsellor review and verification before any real student uses the app.

Base URL: `/v1` (plus public `GET /health`)

All responses carry `request_id`.
All errors use **RFC 7807 `application/problem+json`** with stable codes:
`AUTH_REQUIRED` (401), `GUIDELINES_REQUIRED` (403), `MUTED` (403), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` / `DUPLICATE_REPORT` / `ALIAS_TAKEN` / `PROFILE_ALREADY_EXISTS` (409), `MESSAGE_BLOCKED` (422), `VALIDATION_FAILED` (422), `CRISIS_INTERVENTION_ACTIVE` (422), `RATE_LIMITED` (429), `AI_UNAVAILABLE` (503).

---

## Endpoints

### `GET /health`
Public liveness check. Returns `{ status: 'ok', service, timestamp, request_id }`.

### `GET /v1/config`
Returns prototype helpline list (`verifiedForRelease: false` until counsellor/release verification, with client bundled fallback assumption), `ruleset_versions`, and `feature_flags`.

### `POST /v1/auth/send-verification`
Sends college-email OTP via Supabase Auth (`5/hour` per email and per IP). Enforces `allowed_domains` + `ALLOWED_COLLEGE_DOMAINS`.

### `GET /v1/alias/suggest`
Returns random alias suggestions (`{ alias, suggestions, request_id }`), checking uniqueness against `profiles` when database is reachable.

### `POST /v1/profile`
Authenticated (`Bearer <supabase_jwt>`). Creates profile (`alias`, `avatar_key`, `companion_key`, `mascot`) **once per user** (`409 PROFILE_ALREADY_EXISTS` if already created, `409 ALIAS_TAKEN` on duplicate alias).

### `POST /v1/guidelines/accept`
Authenticated. Records community guidelines acceptance in `guideline_acceptances` and updates `profiles.guidelines_accepted_at`. Required before entering or reading/posting in rooms.

### `POST /v1/intake`
Authenticated. Deterministic scoring over tap answers (`low`, `moderate`, `high`).
- **Non-storage invariant**: Individual answers are NEVER persisted; only `band` and `evaluated_at` are stored in `intake_results`.
- **Safety risk**: Any risk answer (`score > 0` on safety question) returns `{ crisis: true, level: 'high', screen: 'crisis', message_key: 'crisis_default', ... }` and logs `crisis_events` without text.

### `GET /v1/rooms`
Lists the 4 seeded rooms (`Calm Waves`, `Study Lamp`, `Campfire Night`, `Quiet Forest`) with `theme_key` (`calm_waves`, `study_lamp`, `campfire_night`, `quiet_forest`).

### `GET /v1/rooms/:id/messages`
Authenticated + **requires guidelines acceptance**. Returns visible (`moderation_status = 'pass'`) messages paginated by `limit` and `before`. Never exposes email or real identity.

### `POST /v1/rooms/:id/messages`
Authenticated + **requires guidelines acceptance** + rate limit (`15/min/user`).
- Enforces mute status (`403 MUTED`) and removal status (`403 ACCOUNT_REMOVED`).
- Idempotent via `(sender_id, client_msg_id)`.
- Runs deterministic crisis check (skips storage and logs `crisis_events` without text if critical).
- Runs server-side `PolitenessEngine`: `blocked` triggers a strike and returns `422 MESSAGE_BLOCKED` without inserting; `hold` inserts with `moderation_status = 'hold'` (never broadcast via Realtime RLS); `pass` inserts and broadcasts via Supabase Realtime.

### `POST /v1/messages/:id/report`
Authenticated + rate limit (`10/hr/user`). Enforces **one report per user per message** (`409 DUPLICATE_REPORT`).

### `POST /v1/companion/chat`
Authenticated + rate limits (`8/min/user` and `40/hr/user`). Runs the 6-step pipeline:
1. Input guard (length, language, prompt-injection delimiting)
2. Deterministic crisis check + optional classifier (can only raise level). If crisis: skips LLM, logs `crisis_events` without text, returns `{ crisis: true, level: 'high', screen: 'crisis', message_key: 'crisis_default', helplines, request_id }`.
3. Context builder (last 10 turns from client + latest `intake_results.band`)
4. Generator (`Generator` interface, 10s timeout, 1 retry, max 150 words, JSON output)
5. Output validator (schema, <= 150 words, banned medical/harmful content, allowed tool: `start_breathing | open_journal | suggest_room | offer_volunteer`)
6. Tool executor (`offer_volunteer` always `requiresConfirmation: true`)
- On double failure or unavailability, returns typed canned fallback (`fallback_used: true`).
- Stores privacy-preserving `companion_traces` metadata only (never message text or transcripts).

### `POST /v1/crisis/alert`
Authenticated + rate limit (`3/hr/user` — never disables access to helpline buttons). Requires `confirmed: true`. Location (`lat`, `lng`) is stored ONLY when `consent_location: true`.

### `DELETE /v1/me`
Authenticated. Deletes user's server-side records (`messages`, `profiles`, `intake_results`, `crisis_alerts`, `user_strikes`, `guideline_acceptances`, `room_memberships`, `user_preferences`, `companion_traces`, `message_reports`), nullifies `crisis_events.user_id`, and deletes the associated Supabase Auth identity via `supabaseAdmin.auth.admin.deleteUser(userId)`.

### `GET /v1/mod/queue` & `POST /v1/mod/actions`
Moderator/admin only (`403 FORBIDDEN` for students).
- `GET /v1/mod/queue`: returns pending reports and held messages.
- `POST /v1/mod/actions`: records audited `moderation_actions` row (reason required for non-dismiss actions) and applies documented Strike Policy: Strike 1 warning, Strike 2 24-hour mute, Strike 3 removal pending moderator review.
