import { describe, expect, it } from 'vitest';
import {
  guideCardCopy,
  guideCoverSrc,
  pickGuideCards,
} from './guideCardCopy';

describe('guideCardCopy', () => {
  it('uses short mapped titles without ellipsis', () => {
    const copy = guideCardCopy({ slug: 'kharid-account-borderlands-4' });
    expect(copy.title).toBe('Borderlands 4؛ اکانت قانونی چند؟');
    expect(copy.title).not.toContain('…');
    expect(copy.title).not.toContain('...');
    expect(copy.chip).toBe('Borderlands');
    expect(copy.cta).toBe('مشاهده راهنما');
  });

  it('falls back to a compact title without ellipsis', () => {
    const copy = guideCardCopy({
      slug: 'unknown-guide',
      titleFa: 'خرید اکانت قانونی بازی خیلی خیلی طولانی برای تیتر کارت راهنما',
    });
    expect(copy.title.length).toBeLessThanOrEqual(36);
    expect(copy.title).not.toContain('…');
    expect(copy.title).not.toContain('...');
  });

  it('orders hot SEO games first and keeps up to eight for the belt', () => {
    const many = [
      { slug: 'checklist-kharid-account-ghanooni' },
      { slug: 'kharid-account-borderlands-4' },
      { slug: 'gheymat-account-battlefield-6' },
      { slug: 'gheymat-account-black-ops-7' },
      { slug: 'gheymat-account-fc-27' },
      { slug: 'gheymat-account-ghost-of-yotei' },
      { slug: 'gheymat-account-resident-evil-requiem' },
      { slug: 'gheymat-account-ac-shadows' },
      { slug: 'gheymat-account-mortal-kombat-1' },
    ];
    const picked = pickGuideCards(many);
    expect(picked).toHaveLength(8);
    expect(picked.map((g) => g.slug).slice(0, 4)).toEqual([
      'gheymat-account-fc-27',
      'gheymat-account-black-ops-7',
      'gheymat-account-battlefield-6',
      'gheymat-account-ghost-of-yotei',
    ]);
    expect(picked.map((g) => g.slug)).not.toContain(
      'checklist-kharid-account-ghanooni',
    );
  });

  it('uses mapped game covers for hot guides', () => {
    expect(
      guideCoverSrc({
        slug: 'gheymat-account-ghost-of-yotei',
        coverImage: 'https://broken.example/missing.webp',
      }),
    ).toContain('ps-ghost-of-yotei');
    expect(
      guideCoverSrc({
        slug: 'gheymat-account-mortal-kombat-1',
        coverImage: '',
      }),
    ).toContain('ps-mortal-kombat-1');
    expect(
      guideCoverSrc({
        slug: 'gheymat-account-fc-27',
        coverImage: '/covers/ps-ea-fc-27.jpg',
      }),
    ).toBe('/covers/ps-ea-fc-27-v2.webp');
    expect(guideCardCopy({ slug: 'gheymat-account-battlefield-6' }).title).toBe(
      'BF6؛ جمعه شب اسکاد',
    );
  });
});

