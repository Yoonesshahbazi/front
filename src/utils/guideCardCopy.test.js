import { describe, expect, it } from 'vitest';
import { guideCardCopy, pickGuideCards } from './guideCardCopy';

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

  it('limits guide list to four cards and prioritizes hot SEO games', () => {
    const five = [
      { slug: 'checklist-kharid-account-ghanooni' },
      { slug: 'kharid-account-borderlands-4' },
      { slug: 'gheymat-account-battlefield-6' },
      { slug: 'gheymat-account-black-ops-7' },
      { slug: 'gheymat-account-fc-27' },
    ];
    const picked = pickGuideCards(five);
    expect(picked).toHaveLength(4);
    expect(picked.map((g) => g.slug)).toEqual([
      'gheymat-account-fc-27',
      'gheymat-account-black-ops-7',
      'gheymat-account-battlefield-6',
      'kharid-account-borderlands-4',
    ]);
  });
});

