import { describe, expect, it, vi, beforeEach } from 'vitest';
import request from 'supertest';

const {
  mockSendVerificationCodeEmail,
  mockSendVerificationConfirmationEmail,
  mockGenerateLink,
  mockVerifyOtp
} = vi.hoisted(() => ({
  mockSendVerificationCodeEmail: vi.fn(),
  mockSendVerificationConfirmationEmail: vi.fn(),
  mockGenerateLink: vi.fn(),
  mockVerifyOtp: vi.fn()
}));

vi.mock('../../src/modules/auth/email.service.js', () => ({
  EmailService: {
    sendVerificationCodeEmail: mockSendVerificationCodeEmail,
    sendVerificationConfirmationEmail: mockSendVerificationConfirmationEmail
  }
}));

vi.mock('../../src/config/supabase.js', () => ({
  supabase: {
    auth: {
      verifyOtp: mockVerifyOtp
    }
  },
  supabaseAdmin: {
    auth: {
      getUser: vi.fn(),
      admin: {
        generateLink: mockGenerateLink,
        deleteUser: vi.fn()
      }
    },
    from: vi.fn()
  }
}));

import { createApp } from '../../src/app.js';
import { AuthService } from '../../src/modules/auth/auth.service.js';

describe('All-Email Verification & Confirmation Email Flow', () => {
  const app = createApp();

  beforeEach(() => {
    vi.clearAllMocks();
    AuthService.clearOtpStoreForTests();

    mockSendVerificationCodeEmail.mockResolvedValue({
      sent: true,
      provider: 'test',
      previewUrl: null
    });
    mockSendVerificationConfirmationEmail.mockResolvedValue({
      sent: true,
      provider: 'test',
      previewUrl: null
    });
    mockGenerateLink.mockResolvedValue({
      data: { properties: { hashed_token: 'mock-hashed-token' } },
      error: null
    });
    mockVerifyOtp.mockResolvedValue({
      data: {
        session: {
          access_token: 'mock-access-token',
          refresh_token: 'mock-refresh-token',
          expires_in: 3600
        },
        user: { id: 'user-1', email: 'test@gmail.com' }
      },
      error: null
    });
  });

  it('accepts any valid email domain (gmail, outlook, yahoo, edu) for verification', async () => {
    const emails = [
      'alice@gmail.com',
      'bob@outlook.com',
      'carol@yahoo.com',
      'dave@college.edu.in'
    ];

    for (const email of emails) {
      const res = await request(app)
        .post('/v1/auth/send-verification')
        .send({ email });

      expect(res.status).toBe(200);
      expect(res.body.data.sent).toBe(true);
      expect(res.body.data.email).toBe(email);
    }

    expect(mockSendVerificationCodeEmail).toHaveBeenCalledTimes(emails.length);
  });

  it('rejects malformed email addresses with 422 VALIDATION_FAILED', async () => {
    const res = await request(app)
      .post('/v1/auth/send-verification')
      .send({ email: 'not-an-email' });

    expect(res.status).toBe(422);
    expect(res.body.code).toBe('VALIDATION_FAILED');
    expect(mockSendVerificationCodeEmail).not.toHaveBeenCalled();
  });

  it('verifies 6-digit OTP and sends a confirmation email to the verified address', async () => {
    const targetEmail = 'student.user@gmail.com';

    const sendRes = await request(app)
      .post('/v1/auth/send-verification')
      .send({ email: targetEmail });
    expect(sendRes.status).toBe(200);

    const issuedCode = mockSendVerificationCodeEmail.mock.calls[0][1];
    expect(issuedCode).toMatch(/^\d{6}$/);

    const verifyRes = await request(app)
      .post('/v1/auth/verify')
      .send({ email: targetEmail, token: issuedCode });

    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.data.verified).toBe(true);
    expect(verifyRes.body.data.email).toBe(targetEmail);
    expect(verifyRes.body.data.confirmation_email_sent).toBe(true);
    expect(verifyRes.body.data.access_token).toBe('mock-access-token');
    expect(mockSendVerificationConfirmationEmail).toHaveBeenCalledTimes(1);
    expect(mockSendVerificationConfirmationEmail).toHaveBeenCalledWith(targetEmail);

    // Code is single-use and cannot be reused
    const reuseRes = await request(app)
      .post('/v1/auth/verify')
      .send({ email: targetEmail, token: issuedCode });
    expect(reuseRes.status).toBe(422);
  });

  it('rejects invalid OTPs and does not send a confirmation email', async () => {
    const targetEmail = 'someone@outlook.com';

    await request(app)
      .post('/v1/auth/send-verification')
      .send({ email: targetEmail });

    const issuedCode = mockSendVerificationCodeEmail.mock.calls[0][1];
    const wrongCode = issuedCode === '000000' ? '111111' : '000000';

    const verifyRes = await request(app)
      .post('/v1/auth/verify')
      .send({ email: targetEmail, token: wrongCode });

    expect(verifyRes.status).toBe(422);
    expect(verifyRes.body.code).toBe('VALIDATION_FAILED');
    expect(mockSendVerificationConfirmationEmail).not.toHaveBeenCalled();
  });
});
