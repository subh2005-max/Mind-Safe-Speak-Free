import { MessageRepository } from './message.repository.js';
import { UserService } from '../users/user.service.js';
import { crisisEngine } from '../crisis/crisis.engine.js';
import { CrisisService } from '../crisis/crisis.service.js';
import { PolitenessEngine } from '../moderation/politeness.engine.js';
import { StrikeService } from '../moderation/strike.service.js';
import {
  CrisisDetectedError,
  ForbiddenError,
  MessageBlockedError,
  MutedError
} from '../../shared/errors/index.js';
import { CRISIS_RESOURCES } from '../crisis/crisis.resources.js';
import { RoomService } from '../rooms/room.service.js';

export class MessageService {
  public static async getRoomMessages(roomId: string, limit = 50, before?: string) {
    await RoomService.getRoomById(roomId);
    return MessageRepository.findByRoom(roomId, limit, before);
  }

  public static async postMessage(
    userId: string,
    roomId: string,
    rawContent: string,
    clientMsgId?: string
  ) {
    await RoomService.getRoomById(roomId);

    // 1. Verify user profile, account status, and mute status
    const profile = await UserService.getProfile(userId);
    if (profile.accountStatus === 'pending_removal' || profile.accountStatus === 'removed') {
      throw new ForbiddenError(
        'Your account is currently under moderator review and cannot send messages.',
        'ACCOUNT_REMOVED'
      );
    }

    if (profile.isMuted) {
      throw new MutedError(profile.muteUntil);
    }

    // 2. Idempotency check by (author_id, client_msg_id)
    if (clientMsgId) {
      const existing = await MessageRepository.findByClientMsgId(userId, clientMsgId);
      if (existing) {
        return {
          message: existing,
          heldForReview: existing.moderation_status === 'hold',
          idempotentReplay: true
        };
      }
    }

    // 3. Deterministic crisis check (rules + optional classifier; zero LLM dependency)
    const crisisCheck = await crisisEngine.evaluateWithOptionalClassifier(rawContent);
    if (crisisCheck.detected && crisisCheck.severity === 'critical') {
      // Log only event time, level, rule_id — NEVER store triggering message text!
      CrisisService.logCrisisEvent(
        userId,
        crisisCheck.severity,
        crisisCheck.category || 'self-harm',
        crisisCheck.ruleId
      );
      throw new CrisisDetectedError(CRISIS_RESOURCES);
    }

    // 4. Server-side politeness and moderation evaluation
    const moderation = PolitenessEngine.evaluate(rawContent);
    if (moderation.status === 'blocked') {
      const reason = moderation.reasons[0] || 'Message violated community politeness rules';
      await StrikeService.recordStrike(userId, reason, 'message_blocked');
      throw new MessageBlockedError(
        'Message blocked by safety shield: Please keep communication kind and supportive.',
        moderation.reasons
      );
    }

    // 5. Insert message (only visible/'pass' rows are broadcast by Supabase Realtime RLS)
    try {
      const created = await MessageRepository.insert({
        room_id: roomId,
        sender_id: userId,
        sender_alias: profile.alias,
        sender_mascot: profile.mascot,
        content: rawContent,
        moderation_status: moderation.status,
        client_msg_id: clientMsgId || null
      });

      return {
        message: created,
        heldForReview: moderation.status === 'hold',
        idempotentReplay: false
      };
    } catch (err: any) {
      // Handle race-condition duplicate on unique(sender_id, client_msg_id)
      if (err?.pgCode === '23505' && clientMsgId) {
        const existing = await MessageRepository.findByClientMsgId(userId, clientMsgId);
        if (existing) {
          return {
            message: existing,
            heldForReview: existing.moderation_status === 'hold',
            idempotentReplay: true
          };
        }
      }
      throw err;
    }
  }
}
