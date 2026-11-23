# Mind Safe Speak Free — Database Architecture

## 1. Overview
The database layer is managed by PostgreSQL hosted on Supabase.
All client access is gated by PostgreSQL Row-Level Security (RLS) policies.

```mermaid
erDiagram
    auth_users ||--|| profiles : "1:1 Anonymous Identity"
    auth_users ||--o{ room_memberships : joins
    auth_users ||--o{ messages : authors
    auth_users ||--o{ message_reports : reports
    auth_users ||--o{ user_strikes : receives
    auth_users ||--o{ intake_results : completes
    rooms ||--o{ room_memberships : contains
    rooms ||--o{ messages : contains
    messages ||--o{ message_reports : targets
```

---

## 2. Data Privacy & Zero-Trust Separation

### Real Email vs. Public Anonymous Alias
- Student emails reside exclusively within the isolated `auth.users` schema.
- The `profiles` table stores solely the randomized `alias` (e.g. "Peaceful Otter 302") and chosen `mascot`.
- Foreign keys link to `auth.users(id)`, but email addresses are NEVER queryable by peers.

### Strict Non-Storage Invariants
1. **No Journal Table**: Journals are strictly local to the student's browser device. No backend endpoint or table exists.
2. **No AI Companion Chat Storage**: AI companion interactions are ephemeral and stateless. No conversation transcripts are stored.
3. **No Individual Intake Answers**: Only the computed band (`low`, `moderate`, `high`) and timestamp are stored in `intake_results`.
4. **No Crisis Message Logging**: In `crisis_events`, only the severity and category are recorded. The message text is NEVER saved.

---

## 3. Core Tables

| Table Name | Description | Key Fields |
|---|---|---|
| `profiles` | Anonymous public identity | `user_id`, `alias`, `mascot`, `is_muted`, `mute_until` |
| `rooms` | 4 official sanctuary rooms | `id`, `name`, `topic`, `theme`, `is_active` |
| `room_memberships` | Active student room joins | `user_id`, `room_id`, `joined_at` |
| `messages` | Peer room chat messages | `id`, `room_id`, `sender_alias`, `content`, `moderation_status` |
| `message_reports` | Confidential flagged reports | `message_id`, `reporter_id`, `reason`, `status` |
| `user_strikes` | Progressive safety strike logs | `user_id`, `reason`, `action_type`, `created_at` |
| `intake_results` | Triage band records | `user_id`, `band`, `score`, `evaluated_at` |
| `crisis_events` | Min-data crisis event audit | `severity`, `category`, `detected_at` |
| `volunteers` | Peer supporter registrations | `user_id`, `skills`, `status` |
| `volunteer_alerts` | Staged peer assistance alerts | `requested_by`, `room_id`, `urgency`, `status` |
| `resources` | Mental health directory | `title`, `category`, `contact_phone`, `url` |
| `guideline_acceptances`| Compliance audit log | `user_id`, `version`, `accepted_at` |
