# Mind Safe Speak Free — Database Architecture & Security

## 1. Migrations
Versioned SQL migrations live in `backend/supabase/migrations/`:
- `001_initial_schema.sql`: Core tables (`profiles`, `rooms`, `room_memberships`, `messages`, `message_reports`, `moderation_actions`, `user_strikes`, `intake_results`, `crisis_events`, `volunteers`, `volunteer_alerts`, `resources`, `user_preferences`, `guideline_acceptances`).
- `002_design_doc_alignment.sql`: Adds `allowed_domains`, `profiles.companion_key` / `role` / `guidelines_accepted_at` / `avatar_key` / `strikes`, `messages.client_msg_id` unique index, `crisis_alerts`, `companion_traces`, restricted column `GRANT UPDATE` on `profiles`, Realtime publication on `messages`, and `enforce_college_domain()` trigger function.
- `003_complete_alignment.sql`: Adds `rooms.theme_key` / `slug` / `description`, `profiles.account_status`, `crisis_events.rule_id`, `moderation_actions.message_id`, unique `(message_id, reporter_id)` report constraint, full RLS coverage on all remaining tables, and `public.run_retention_cleanup()`.

> **Rule**: Never edit an already-applied migration; always add a new numbered migration.

## 2. College Email Domain Enforcement
- **Primary DB check**: `002_design_doc_alignment.sql` defines `public.enforce_college_domain()` checking `public.allowed_domains`.
- **Supabase Auth note**: Hosted Supabase projects restrict creating triggers directly on `auth.users` without elevated database ownership. Verify in your Supabase SQL Editor whether `CREATE TRIGGER enforce_domain BEFORE INSERT ON auth.users` is permitted; if not, enable a **Supabase `before-user-created` Auth Hook** calling the same domain check, alongside the server-side domain check in `AuthService.requestEmailVerification`.

## 3. Row-Level Security (RLS) & Realtime
- RLS is enabled on **every exposed table** (`001_rls_policies.sql`, `002_design_doc_alignment.sql`, `003_complete_alignment.sql`).
- `profiles`: Readable by authenticated users (contains no email/college ID). `REVOKE UPDATE` + `GRANT UPDATE (alias, mascot, avatar_key, companion_key)` prevents students from modifying `role`, `strikes`, `is_muted`, `mute_until`, or `account_status`.
- `messages`: Read-only to clients (`moderation_status = 'pass'` AND `profiles.guidelines_accepted_at IS NOT NULL`). No direct client insert/update/delete policies in production (`002`/`003` rely on API service-role writes; note `001_rls_policies.sql` had an initial `INSERT` policy that can be dropped if restricting purely to API writes). Supabase Realtime broadcasts only rows allowed by the `SELECT` RLS policy (`moderation_status = 'pass'`).
- `intake_results` & `crisis_alerts`: Readable only by `user_id = auth.uid()` (or moderators for alerts).
- `companion_traces` & `crisis_events`: Accessible only by admins; never contain message text.

## 4. Retention Policy Defaults
| Data | Retention | Cleanup Mechanism |
|---|---|---|
| Room messages | Until author deletes or `DELETE /v1/me` | Deleted with account |
| Reports & mod actions | 90 days after resolution | `public.run_retention_cleanup()` |
| Crisis alert location (`lat`, `lng`) | `resolved_at + 24 hours` | Cleared by `public.run_retention_cleanup()` |
| Crisis events (no text) | 12 months | Deleted by `public.run_retention_cleanup()` |
| AI companion context & journals | On phone only | Cleared on logout / account deletion |
| Server logs (no message text/PII) | 30 days | Log rotation / host retention |

## 5. Account Deletion (`DELETE /v1/me`)
1. Removes all student-owned rows across `guideline_acceptances`, `room_memberships`, `user_preferences`, `user_strikes`, `crisis_alerts`, `volunteer_alerts`, `volunteers`, `intake_results`, `companion_traces`, `message_reports`, `messages`, and `profiles`.
2. Nullifies `crisis_events.user_id` so anonymous aggregate counts remain without user link.
3. Calls `supabaseAdmin.auth.admin.deleteUser(userId)` to remove the email and Auth identity from `auth.users`.
