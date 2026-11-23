# Mind Safe Speak Free — Backend

Stateless Express + TypeScript backend and Supabase data/realtime layer for **Mind Safe Speak Free**, an anonymous student-focused mental wellness and peer-support platform.

## Architecture Highlights
- **Stateless Express API**: Core business logic, deterministic crisis filtering, safety-critical moderation, and AI companion orchestration.
- **Supabase Core**: PostgreSQL database with Row-Level Security (RLS), Supabase Auth (JWT verification), and Realtime WebSocket channel subscriptions.
- **Deterministic Crisis Safety Engine**: Zero LLM dependency on crisis paths. Instant intervention with verified helplines (Tele-MANAS, Vandrevala Foundation, Kiran, 112) across English, Hinglish, and Hindi keyword patterns.
- **Anonymous Identity Shield**: Strict decoupling of verified student emails from public anonymous aliases and avatar companions.
- **Privacy by Design**: No journal storage on backend (local-only to user device), no individual intake answer storage (only resulting triage band and timestamp), and no AI conversation persistence.

## Getting Started

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and provide your project keys:
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Run Unit & Security Tests
```bash
npm test
```
