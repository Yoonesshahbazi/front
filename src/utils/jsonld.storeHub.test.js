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

import { articleJsonLd } from './jsonld';

describe('articleJsonLd', () => {
  it('uses NewsArticle for original SEO news slugs', () => {
    const data = articleJsonLd({
      slug: 'khabar-gta-6-merkhasi-artesh-amerika',
      titleFa: 'مرخصی GTA 6',
      excerptFa: 'Fort Stewart',
      sourceUrl: 'https://coremega.ir/original/khabar-gta-6-merkhasi-artesh-amerika',
      coverImage: 'https://coremega.ir/blog-media/gta6-army-esports.webp',
      publishedAt: '2026-08-19T00:00:00Z',
    });
    expect(data['@type']).toBe('NewsArticle');
    expect(data.inLanguage).toBe('fa-IR');
    expect(data.mainEntityOfPage).toBe(
      'https://coremega.ir/blog/khabar-gta-6-merkhasi-artesh-amerika',
    );
  });

  it('uses Article for buying-guide SEO slugs', () => {
    const data = articleJsonLd({
      slug: 'gheymat-account-fc-27',
      titleFa: 'راهنمای FC 27',
      sourceUrl: 'https://coremega.ir/original/gheymat-account-fc-27',
    });
    expect(data['@type']).toBe('Article');
  });
});
