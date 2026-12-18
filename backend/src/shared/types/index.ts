export type UserRole = 'student' | 'volunteer' | 'moderator' | 'admin';

export type MascotId =
  | 'otter'
  | 'bunny'
  | 'elephant'
  | 'cat'
  | 'bear'
  | 'fox'
  | 'penguin'
  | 'capybara'
  | 'deer'
  | 'panda'
  | 'whale'
  | 'hedgehog';

export type IntakeBand = 'low' | 'moderate' | 'high' | 'crisis';

export type RoomId = 'calm-waves' | 'study-lamp' | 'campfire-night' | 'quiet-forest';

export type ModerationStatus = 'pass' | 'hold' | 'blocked' | 'flagged';

export type AICompanionProfile = 'mellow' | 'clover' | 'juno';

export type AllowedToolName =
  | 'start_breathing'
  | 'open_journal'
  | 'suggest_room'
  | 'offer_volunteer';

export interface AuthenticatedUser {
  id: string; // Supabase Auth UUID
  email: string;
  role: UserRole;
  domain: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  alias: string;
  mascot: MascotId;
  avatarKey?: string;
  companionKey?: AICompanionProfile;
  role?: UserRole;
  strikes?: number;
  guidelinesAcceptedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  isMuted: boolean;
  muteUntil?: string | null;
  accountStatus?: string;
}

export interface IntakeResult {
  id: string;
  userId: string;
  band: IntakeBand;
  score: number;
  evaluatedAt: string;
}

export interface CrisisRuleMatch {
  detected: boolean;
  severity: 'none' | 'moderate' | 'critical';
  category?: 'self-harm' | 'hopelessness' | 'urgency' | 'none';
  matchedKeywords?: string[];
  ruleId?: string;
}

export interface ChatMessage {
  id: string;
  roomId: RoomId;
  senderId: string;
  senderAlias: string;
  senderMascot: MascotId;
  content: string;
  moderationStatus: ModerationStatus;
  clientMsgId?: string | null;
  createdAt: string;
}

// Design Doc Section 5: Provider Contract
export type ProviderErrorCode =
  | 'TIMEOUT'
  | 'RATE_LIMITED'
  | 'UNAVAILABLE'
  | 'BAD_OUTPUT'
  | 'QUOTA_EXHAUSTED';

export type ProviderError = {
  ok: false;
  code: ProviderErrorCode;
  retryable: boolean;
  detailDev: string; // never shown to students
};

export type Ok<T> = {
  ok: true;
  value: T;
  provider: string;
  modelId: string;
  latencyMs: number;
  requestId: string;
};

export type Result<T> = Ok<T> | ProviderError;

export interface GenerateRequest {
  userMessage: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  companion: AICompanionProfile;
  intakeBand?: IntakeBand | null;
  allowedTools: AllowedToolName[];
  requestId: string;
}

export interface GenerateResponse {
  reply: string;
  tool: AllowedToolName | null;
}

export interface CompanionTraceEntry {
  step: string;
  result: string;
  durationMs: number;
  reasonCode?: string;
  promptVersion?: string;
  model?: string;
  validationOutcome?: string;
  toolSuggested?: string | null;
  fallbackUsed?: boolean;
}
