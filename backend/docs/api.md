# Mind Safe Speak Free — API Specification (v1)

Base URL: `/v1`

All responses follow the standard JSON envelope:
```json
{
  "status": "success" | "error",
  "data": { ... },
  "code": "ERROR_CODE",
  "message": "Human readable summary",
  "requestId": "uuid"
}
```

---

## 1. Authentication (`/v1/auth`)

### `POST /v1/auth/send-verification`
Sends a one-time login link / OTP to a verified college email address.
- **Rate Limit**: 10 requests / 15 minutes.
- **Request Body**:
  ```json
  {
    "email": "student@college.edu.in"
  }
  ```
- **Validation**: Enforces college domain allowlist (`ALLOWED_COLLEGE_DOMAINS`).

### `GET /v1/auth/session`
Returns authenticated student context and role.
- **Headers**: `Authorization: Bearer <supabase_jwt>`

---

## 2. User & Identity (`/v1/users`)

### `GET /v1/users/me`
Retrieves the student's anonymous profile (alias, mascot, mute status).
- **Headers**: `Authorization: Bearer <jwt>`

### `POST /v1/users/generate-alias`
Generates an adorable, random anonymous alias (e.g., "Gentle Otter 418").
- **Public**: No auth required.

### `PATCH /v1/users/me/mascot`
Switches the active companion mascot.
- **Body**: `{ "mascot": "capybara" }`

---

## 3. Onboarding (`/v1/onboarding`)

### `POST /v1/onboarding/complete`
Creates the anonymous identity and records community guideline agreement.
- **Body**:
  ```json
  {
    "alias": "Quiet Willow 892",
    "mascot": "otter",
    "guidelineAccepted": true
  }
  ```

---

## 4. Emotional Intake (`/v1/intake`)

### `POST /v1/intake/submit`
Evaluates student mood responses through the rule-based scoring engine.
- **Privacy Rule**: Individual question scores are NEVER stored in the database. Only the resulting triage band and timestamp are persisted.
- **Response**:
  ```json
  {
    "band": "moderate",
    "score": 6,
    "suggestedAction": "guided_breathing"
  }
  ```

---

## 5. Community Rooms (`/v1/rooms`)

### `GET /v1/rooms`
Lists active official rooms (`calm-waves`, `study-lamp`, `campfire-night`, `quiet-forest`).

### `GET /v1/rooms/:roomId`
Returns room metadata and atmosphere details.

### `POST /v1/rooms/:roomId/join`
Enrolls student into the room membership roster.

---

## 6. Realtime Messaging (`/v1/rooms/:roomId/messages`)

### `GET /v1/rooms/:roomId/messages`
Retrieves moderated message history with pagination.
- **Query**: `?limit=50&before=2026-11-23T20:00:00Z`

### `POST /v1/rooms/:roomId/messages`
Sends a message into the room.
- **Pipeline**:
  1. Verify account is not muted.
  2. Deterministic crisis check. If critical, triggers safety interception.
  3. Server-side politeness check (`PolitenessEngine`).
  4. Stores message with `moderation_status = 'pass' | 'hold'`.
  5. Supabase Realtime broadcasts to connected students.

---

## 7. Moderation & Reporting (`/v1/moderation`)

### `POST /v1/moderation/report`
Submits an anonymous message report.
- **Body**: `{ "messageId": "uuid", "reason": "harassment", "details": "optional" }`

### `GET /v1/moderation/queue`
Moderator/Admin only: Retrieves flagged messages awaiting action.

### `POST /v1/moderation/queue/:reportId/action`
Moderator/Admin only: Applies warning, 24h mute, ban, or dismisses report.

---

## 8. AI Companion (`/v1/companion`)

### `POST /v1/companion/chat`
Interacts with the AI companion guide (Mellow, Clover, or Juno).
- **Rate Limit**: 20 requests / minute.
- **Body**:
  ```json
  {
    "message": "I feel so overwhelmed with finals.",
    "profile": "mellow",
    "history": []
  }
  ```
- **Validation**:
  - Deterministic crisis check before model invocation.
  - Max 150 words response limit enforced by `OutputValidator`.
  - Non-clinical, warm tone guardrails.
  - Allowed tools: `start_breathing`, `open_journal`, `suggest_room`, `offer_volunteer`.

---

## 9. Crisis Safety (`/v1/crisis`)

### `GET /v1/crisis/resources`
Returns 24/7 verified emergency helplines in India (Tele-MANAS, Vandrevala, Kiran, 112).

### `POST /v1/crisis/evaluate`
Direct deterministic safety evaluation endpoint for client forms.

---

## 10. Account Privacy (`/v1/account`)

### `DELETE /v1/account/me`
Performs complete privacy-first account erasure:
- Deletes user profile, preferences, and guideline records.
- Anonymizes previously sent public messages to "Former Student".
- Deletes user identity from Supabase Auth.
