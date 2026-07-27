import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildInviteUrl,
  captureReferralFromSearch,
  clearStoredReferral,
  getStoredReferral,
} from './referral';

describe('referral', () => {
  beforeEach(() => {
    clearStoredReferral();
  });

  it('captures and stores referral from search', () => {
    expect(captureReferralFromSearch('?ref=ABCD')).toBe('abcd');
    expect(getStoredReferral()).toBe('abcd');
  });

  it('ignores short refs', () => {
    expect(captureReferralFromSearch('?ref=ab')).toBeNull();
  });

  it('buildInviteUrl includes ref when present', () => {
    const url = buildInviteUrl('xyz9');
    expect(url).toContain('/auth?tab=register');
    expect(url).toContain('ref=xyz9');
    expect(buildInviteUrl('')).toContain('/auth?tab=register');
  });
});
