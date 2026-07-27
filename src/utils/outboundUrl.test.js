import { describe, expect, it } from 'vitest';
import { buildOutboundUrl } from './outboundUrl';

describe('buildOutboundUrl', () => {
  it('returns empty for missing base', () => {
    expect(buildOutboundUrl('')).toBe('');
  });

  it('adds UTM params and store referral', () => {
    const url = buildOutboundUrl('https://shop.example/product/1', {
      storeId: 'nakhl',
      gameId: 'ps-fc-25',
      store: { referralParam: 'ref', referralCode: 'abc12' },
    });
    const u = new URL(url);
    expect(u.searchParams.get('utm_source')).toBe('coremega');
    expect(u.searchParams.get('utm_medium')).toBe('referral');
    expect(u.searchParams.get('utm_campaign')).toBe('nakhl');
    expect(u.searchParams.get('utm_term')).toBe('ps-fc-25');
    expect(u.searchParams.get('ref')).toBe('abc12');
  });

  it('returns raw string when URL is invalid', () => {
    expect(buildOutboundUrl('not a url')).toBe('not a url');
  });
});
