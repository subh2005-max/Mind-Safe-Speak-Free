import { MessageRepository } from './message.repository.js';
import { UserService } from '../users/user.service.js';
import { crisisEngine } from '../crisis/crisis.engine.js';
import { PolitenessEngine } from '../moderation/politeness.engine.js';
import { CrisisDetectedError, ForbiddenError, ValidationError } from '../../shared/errors/index.js';
import { CRISIS_RESOURCES } from '../crisis/crisis.resources.js';
import { RoomService } from '../rooms/room.service.js';

export class MessageService {
  public static async getRoomMessages(roomId: string, limit = 50, before?: string) {
    await RoomService.getRoomById(roomId);
    return MessageRepository.findByRoom(roomId, limit, before);
  }

  public static async postMessage(userId: string, roomId: string, rawContent: string) {
    // 1. Verify user profile and mute status
    const profile = await UserService.getProfile(userId);
    if (profile.isMuted) {
      throw new ForbiddenError(
        `Your account is temporarily muted until ${profile.muteUntil || 'further notice'} due to community safety review.`
      );
    }

    // 2. Deterministic crisis check (zero LLM dependency)
    const crisisCheck = crisisEngine.evaluate(rawContent);
    if (crisisCheck.detected && crisisCheck.severity === 'critical') {
      // NOTE: We do NOT store crisis text in the database!
      throw new CrisisDetectedError(CRISIS_RESOURCES);
    }

    // 3. Server-side politeness and moderation evaluation
    const moderation = PolitenessEngine.evaluate(rawContent);
    if (moderation.status === 'blocked') {
      throw new ValidationError(
        'Message blocked by safety shield: Please keep communication kind and supportive.',
        moderation.reasons
      );
    }

    // 4. Insert message
    const created = await MessageRepository.insert({
      room_id: roomId,
      sender_id: userId,
      sender_alias: profile.alias,
      sender_mascot: profile.mascot,
      content: rawContent,
      moderation_status: moderation.status
    });

    return {
      message: created,
      heldForReview: moderation.status === 'hold'
    };
  }
}
