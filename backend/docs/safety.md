# Mind Safe Speak Free — Crisis Safety Architecture

## 1. Safety-First Principle
In digital mental wellness platforms for students, safety-critical paths **must never depend on stochastic Large Language Models**.
The crisis safety system in Mind Safe Speak Free operates deterministically at the architectural perimeter.

```mermaid
flowchart TD
    Input[Incoming Student Message] --> DeterministicCheck{Deterministic Crisis Engine}
    DeterministicCheck -- "Pattern Matched (Critical)" --> CrisisInterception[Instant Safety Interception]
    CrisisInterception --> BlockStorage[Prevent Storage of Crisis Text]
    CrisisInterception --> LogMinAudit[Log Minimum Crisis Event]
    CrisisInterception --> ReturnHelplines[Return Verified Helplines & Grounding Steps]
    
    DeterministicCheck -- "No Crisis Pattern" --> ModerationCheck{Politeness Engine}
    ModerationCheck -- "Severe Harassment" --> BlockMessage[Block Message with Reason]
    ModerationCheck -- "Borderline" --> HoldForReview[Hold for Moderator Queue]
    ModerationCheck -- "Pass" --> ProcessNormal[Normal Delivery & Realtime Broadcast]
```

---

## 2. Multilingual Keyword Normalization
The `CrisisEngine` checks for urgent crisis expressions across:
- **English**: `suicide`, `kill myself`, `end my life`, `want to die`, `better off dead`
- **Hinglish**: `marna chahta`, `marne ka man`, `khudkhushi`, `jaan de dunga`, `zeher kha`
- **Hindi**: `आत्महत्या`, `मरना चाहता`, `जान दे दूंगा`, `सब खत्म करना`

All text is normalized (case folded, punctuation stripped, whitespace collapsed) prior to pattern matching.

---

## 3. Non-Storage Invariant
When a crisis event is detected:
- The raw message text is **never** written to database tables or server log files.
- Only a minimal metadata row is stored in `crisis_events` (`severity`, `category`, `detected_at`).
- An HTTP 422 `CRISIS_INTERVENTION_ACTIVE` response is returned immediately to the client with authentic emergency helplines.

---

## 4. Verified Helplines
1. **Tele-MANAS (Govt of India)**: `14416` (24/7 Free & Confidential, 20+ languages)
2. **Vandrevala Foundation**: `+91 9999 666 555` (24/7 Professional Counseling)
3. **KIRAN Mental Health Helpline**: `1800-599-0019`
4. **National Emergency**: `112`
