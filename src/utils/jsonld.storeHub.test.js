import { describe, expect, it } from 'vitest';
import { gameProductJsonLd, storeHubJsonLd } from './jsonld';

describe('storeHubJsonLd', () => {
  it('builds CollectionPage for an active store hub', () => {
    const data = storeHubJsonLd({
      id: 'dragonshop',
      nameFa: 'دراگون شاپ',
      logo: '/stores/dragonshop.png',
    });
    expect(data).toMatchObject({
      '@type': 'CollectionPage',
      name: 'قیمت اکانت قانونی دراگون شاپ — GTA 6 و فیفا ۲۷',
      url: 'https://coremega.ir/store/dragonshop',
    });
    expect(data.description).toMatch(/دراگون شاپ/);
    expect(data.description).toMatch(/GTA 6/);
    expect(data.image).toBe('https://coremega.ir/stores/dragonshop.png');
  });

  it('uses Yung Center comparison title and description', () => {
    const data = storeHubJsonLd({
      id: 'yungcenter',
      nameFa: 'یانگ سنتر',
    });
    expect(data).toMatchObject({
      '@type': 'CollectionPage',
      name: 'قیمت اکانت قانونی یانگ سنتر — GTA 6 و فیفا ۲۷',
      description:
        'قیمت اکانت قانونی GTA 6، فیفا ۲۷ و Requiem در یانگ سنتر را کنار بقیه فروشگاه‌ها ببین. بانگ سنتر همان یانگ سنتر است. کورمگا فروشگاه نیست.',
      url: 'https://coremega.ir/store/yungcenter',
    });
  });

  it('returns null without store id', () => {
    expect(storeHubJsonLd(null)).toBeNull();
    expect(storeHubJsonLd({})).toBeNull();
  });
});

describe('gameProductJsonLd', () => {
  it('marks a comparison game page as WebPage, not a merchant Product', () => {
    const data = gameProductJsonLd({
      id: 'ps-gta6',
      titleFa: 'جی‌تی‌ای ۶ (GTA 6 / GTA VI)',
      description: 'مقایسه قیمت اکانت قانونی',
      cover: '/covers/ps-gta6.webp',
      offers: [
        { price: 1800000, inStock: true },
        { price: 7500000, inStock: true },
      ],
      bestOffer: { price: 1800000 },
    });
    expect(data).toMatchObject({
      '@type': 'WebPage',
      '@id': 'https://coremega.ir/game/ps-gta6#webpage',
      url: 'https://coremega.ir/game/ps-gta6',
    });
    expect(data.about).toMatchObject({
      '@type': 'VideoGame',
      sku: 'ps-gta6',
      name: 'جی‌تی‌ای ۶ (GTA 6 / GTA VI)',
    });
    expect(data.offers).toBeUndefined();
    expect(JSON.stringify(data)).not.toContain('AggregateOffer');
    expect(JSON.stringify(data)).not.toContain('"@type":"Product"');
    expect(JSON.stringify(data)).not.toContain('"@type":"Offer"');
  });

  it('returns null without game id', () => {
    expect(gameProductJsonLd(null)).toBeNull();
    expect(gameProductJsonLd({})).toBeNull();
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

  it('uses NewsArticle for admin news slugs outside the seed list', () => {
    const data = articleJsonLd({
      slug: 'خبر-gta-6-استریم-سامسونگ',
      titleFa: 'GTA 6 روی تلویزیون سامسونگ استریم می‌شود',
      sourceUrl: 'https://coremega.ir/original/خبر-gta-6-استریم-سامسونگ',
    });
    expect(data['@type']).toBe('NewsArticle');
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

import { howToJsonLd } from './jsonld';

describe('howToJsonLd', () => {
  it('builds a HowTo for the GTA 6 legal buy path', () => {
    const data = howToJsonLd({
      name: 'خرید اکانت قانونی GTA 6 در ایران',
      description: 'ادیشن، ظرفیت، جدول، فروشگاه',
      path: '/landing/gta6',
      steps: [
        { name: 'ادیشن', text: 'استاندارد یا Ultimate', url: '/landing/gta6#gta6-editions-heading' },
        { name: 'ظرفیت', text: '۱ یا ۲ یا ۳', url: '/guides/ps-account-capacities' },
      ],
    });
    expect(data).toMatchObject({
      '@type': 'HowTo',
      name: 'خرید اکانت قانونی GTA 6 در ایران',
      url: 'https://coremega.ir/landing/gta6',
      inLanguage: 'fa-IR',
    });
    expect(data.step).toHaveLength(2);
    expect(data.step[0]).toMatchObject({
      '@type': 'HowToStep',
      position: 1,
      url: 'https://coremega.ir/landing/gta6#gta6-editions-heading',
    });
  });

  it('returns null without steps', () => {
    expect(howToJsonLd({ name: 'x' })).toBeNull();
  });
});
