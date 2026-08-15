import { describe, expect, it } from 'vitest';
import { storeHubJsonLd } from './jsonld';

describe('storeHubJsonLd', () => {
  it('builds CollectionPage for an active store hub', () => {
    const data = storeHubJsonLd({
      id: 'dragonshop',
      nameFa: 'دراگون شاپ',
      logo: '/stores/dragonshop.png',
    });
    expect(data).toMatchObject({
      '@type': 'CollectionPage',
      name: 'قیمت اکانت قانونی دراگون شاپ',
      url: 'https://coremega.ir/store/dragonshop',
    });
    expect(data.image).toBe('https://coremega.ir/stores/dragonshop.png');
  });

  it('returns null without store id', () => {
    expect(storeHubJsonLd(null)).toBeNull();
    expect(storeHubJsonLd({})).toBeNull();
  });
});
