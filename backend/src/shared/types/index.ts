export type UserRole = 'student' | 'moderator' | 'admin';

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
  createdAt: string;
  updatedAt: string;
  isMuted: boolean;
  muteUntil?: string | null;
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
}

export interface ChatMessage {
  id: string;
  roomId: RoomId;
  senderId: string;
  senderAlias: string;
  senderMascot: MascotId;
  content: string;
  moderationStatus: ModerationStatus;
  createdAt: string;
}
