# Mind Safe Speak Free — Architectural Decision Records (ADR)

## ADR 001: Stateless Express Backend + Supabase Foundation
- **Context**: The application requires high availability, realtime messaging, relational data persistence, and secure authentication.
- **Decision**: Use a stateless Node.js + Express backend in TypeScript for business logic, deterministic crisis checks, and AI orchestration. Use Supabase for PostgreSQL, Supabase Auth, and Supabase Realtime subscriptions.
- **Consequence**: Backend instances can scale horizontally with zero shared memory state.

## ADR 002: Deterministic Safety Over LLM Classification
- **Context**: LLMs can hallucinate, experience latency spikes, or fail during API outages.
- **Decision**: Crisis detection and intake triage scoring are 100% deterministic rule engines. LLMs are prohibited from deciding crisis severity or emergency escalation.
- **Consequence**: Zero latency variance, 100% reliable crisis intervention, and immunity to prompt injection on safety paths.

## ADR 003: Client-Side Journal & Breathing Isolation
- **Context**: Student reflections, trauma processing, and breathing logs are deeply sensitive personal data.
- **Decision**: Keep journaling and breathing activities purely client-side (local device storage). Do NOT create backend journal tables or endpoints.
- **Consequence**: Zero risk of server-side data breach or subpoenas compromising private student journals.

## ADR 004: Bounded Gemini Companion with Automatic Fallback
- **Context**: AI companions must offer gentle comfort without clinical overreach or latency hangs.
- **Decision**: Implement `ICompanionGenerator` with `GeminiCompanionGenerator` using `gemini-1.5-flash`, bounded 6-turn history, strict 150-word output validation, and instant `FallbackService` on timeout (8s) or validation failure.
- **Consequence**: Consistent, warm experience with zero unhandled exceptions crossing API boundaries.

## ADR 005: Privacy-Enforcing Logger
- **Context**: Logging request payloads can accidentally leak student emails, tokens, or distress messages.
- **Decision**: Implement a custom structured logger with automatic redaction for any keys containing `email`, `password`, `message`, `content`, `text`, `token`.
- **Consequence**: Production logs remain compliant with privacy and FERPA/GDPR principles.
