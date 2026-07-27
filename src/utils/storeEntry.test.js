import { describe, expect, it } from 'vitest';
import { getOfferEntryUrl, getOfferOutbound } from './storeEntry';

describe('storeEntry', () => {
  it('getOfferEntryUrl prefers product then store entry urls', () => {
    expect(getOfferEntryUrl(null)).toBe('');
    expect(
      getOfferEntryUrl({
        productUrl: 'https://a.example/p',
        store: { url: 'https://a.example' },
      }),
    ).toBe('https://a.example/p');
    expect(
      getOfferEntryUrl({
        store: { telegramUrl: 'https://t.me/shop' },
      }),
    ).toBe('https://t.me/shop');
  });

  it('getOfferOutbound wraps entry with UTM', () => {
    const out = getOfferOutbound(
      {
        storeId: 's1',
        productUrl: 'https://shop.example/g',
        store: { referral_code: 'zz', referral_param: 'ref' },
      },
      'ps-1',
    );
    expect(out).toContain('utm_source=coremega');
    expect(out).toContain('utm_campaign=s1');
  });
});
