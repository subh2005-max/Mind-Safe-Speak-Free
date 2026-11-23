import { z } from 'zod';
import { ALLOWED_MASCOTS, ALLOWED_TOOLS } from '../constants/index.js';

export const emailAuthSchema = z.object({
  email: z.string().email('Invalid college email format').toLowerCase()
});

export const profileCreationSchema = z.object({
  alias: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_\- ]+$/, 'Alias contains invalid characters'),
  mascot: z.enum(ALLOWED_MASCOTS),
  guidelineAccepted: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the community guidelines to proceed' })
  })
});

export const intakeSubmitSchema = z.object({
  responses: z.array(
    z.object({
      questionId: z.string(),
      score: z.number().int().min(0).max(3)
    })
  ).min(1, 'At least one intake response is required')
});

export const sendMessageSchema = z.object({
  content: z.string().min(1, 'Message cannot be empty').max(1000, 'Message cannot exceed 1000 characters')
});

export const companionChatSchema = z.object({
  message: z.string().min(1).max(500),
  profile: z.enum(['mellow', 'clover', 'juno']).default('mellow'),
  history: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string().max(500)
    })
  ).max(10).optional().default([])
});

export const messageReportSchema = z.object({
  messageId: z.string().uuid('Invalid message ID'),
  reason: z.enum(['harassment', 'self-harm', 'pii', 'spam', 'inappropriate']),
  details: z.string().max(500).optional()
});

export const volunteerAlertSchema = z.object({
  roomId: z.string(),
  reason: z.string().min(3).max(200),
  urgency: z.enum(['low', 'medium', 'high']).default('medium')
});

export const moderationActionSchema = z.object({
  action: z.enum(['warn', 'mute_24h', 'ban', 'dismiss']),
  notes: z.string().max(500).optional()
});
