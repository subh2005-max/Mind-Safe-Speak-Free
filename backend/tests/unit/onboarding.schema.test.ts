import { describe, expect, it } from 'vitest';
import { profileCreationSchema } from '../../src/shared/schemas/index.js';

describe('Profile creation schema', () => {
  const validProfile = {
    alias: 'QuietRiver42',
    guidelineAccepted: true
  };

  it('requires explicit acceptance of community guidelines', () => {
    expect(profileCreationSchema.safeParse({ alias: validProfile.alias }).success).toBe(false);
    expect(profileCreationSchema.safeParse(validProfile).success).toBe(true);
  });

  it('preserves selected avatar and companion while defaulting omitted values', () => {
    const result = profileCreationSchema.parse({
      ...validProfile,
      avatar_key: 'otter',
      companion_key: 'clover'
    });

    expect(result.avatar_key).toBe('otter');
    expect(result.companion_key).toBe('clover');
    expect(result.mascot).toBe('otter');
  });
});
