import { z } from 'zod';
import { ALLOWED_MASCOTS } from '../constants/index.js';

export const emailAuthSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase()
});

export const createProfileSchema = z.object({
  alias: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_\- ]+$/, 'Alias contains invalid characters'),
  avatar_key: z.string().min(1).max(30).default('otter'),
  companion_key: z.enum(['mellow', 'clover', 'juno']).default('mellow'),
  mascot: z.enum(ALLOWED_MASCOTS).optional().default('otter')
});

export const verifyEmailSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
  token: z.string().trim().regex(/^\d{6}$/, 'Code must be 6 digits')
});

export const profileCreationSchema = z.object({
  alias: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_\- ]+$/, 'Alias contains invalid characters'),
  avatar_key: z.string().min(1).max(30).default('otter'),
  companion_key: z.enum(['mellow', 'clover', 'juno']).default('mellow'),
  mascot: z.enum(ALLOWED_MASCOTS).optional().default('otter'),
  guidelineAccepted: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the community guidelines to proceed' })
  })
});

export const guidelinesAcceptSchema = z.object({
  version: z.string().min(1).max(20).default('1.0.0')
});

export const intakeSubmitSchema = z.object({
  responses: z.array(
    z.object({
      questionId: z.string(),
      score: z.number().int().min(0).max(3),
      isSafetyQuestion: z.boolean().optional()
    })
  ).min(1, 'At least one intake response is required')
});

export const sendMessageSchema = z.object({
  content: z.string().min(1, 'Message cannot be empty').max(1000, 'Message cannot exceed 1000 characters').optional(),
  body: z.string().min(1, 'Message cannot be empty').max(1000, 'Message cannot exceed 1000 characters').optional(),
  client_msg_id: z.string().uuid('client_msg_id must be a valid UUID').optional()
}).refine((data) => Boolean(data.content || data.body), {
  message: 'Message content is required',
  path: ['content']
});

export const companionChatSchema = z.object({
  message: z.string().min(1).max(500),
  companion: z.enum(['mellow', 'clover', 'juno']).optional(),
  profile: z.enum(['mellow', 'clover', 'juno']).optional(),
  context: z.array(
    z.object({
      role: z.enum(['user', 'companion', 'assistant']),
      text: z.string().max(500).optional(),
      content: z.string().max(500).optional()
    })
  ).max(10).optional().default([]),
  history: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string().max(500)
    })
  ).max(10).optional()
});

export const messageReportSchema = z.object({
  messageId: z.string().uuid('Invalid message ID').optional(),
  reason: z.enum(['harassment', 'self-harm', 'pii', 'spam', 'inappropriate']),
  details: z.string().max(500).optional()
});

export const crisisAlertSchema = z.object({
  confirmed: z.literal(true, {
    errorMap: () => ({ message: 'You must explicitly confirm the volunteer alert request' })
  }),
  consent_location: z.boolean().default(false),
  lat: z.number().min(-90).max(90).optional(),
  lng: z.number().min(-180).max(180).optional()
});

export const volunteerAlertSchema = z.object({
  roomId: z.string(),
  reason: z.string().min(3).max(200),
  urgency: z.enum(['low', 'medium', 'high']).default('medium')
});

export const moderationActionSchema = z.object({
  action: z.enum(['warn', 'mute_24h', 'remove', 'ban', 'dismiss']),
  report_id: z.string().uuid('report_id must be a valid UUID').optional(),
  message_id: z.string().uuid('message_id must be a valid UUID').optional(),
  target_user_id: z.string().uuid('target_user_id must be a valid UUID').optional(),
  note: z.string().max(500).optional(),
  notes: z.string().max(500).optional()
});

export const roomIdParamSchema = z.object({
  id: z.string().min(1).optional(),
  roomId: z.string().min(1).optional()
});

export const messageIdParamSchema = z.object({
  id: z.string().uuid('Invalid message ID')
});

export const messagesQuerySchema = z.object({
  limit: z.string().transform(v => parseInt(v, 10)).pipe(z.number().int().min(1).max(100)).optional(),
  before: z.string().optional()
});
