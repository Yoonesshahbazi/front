import { describe, expect, it } from 'vitest';
import {
  PINNED_NEWS_HERO,
  applyPinnedNewsHero,
  isPinnedNewsHeroActive,
} from './blogPinnedHero';

describe('blogPinnedHero', () => {
  const posts = [
    { slug: 'news-newer', titleFa: 'جدیدتر' },
    { slug: PINNED_NEWS_HERO.slug, titleFa: 'GTA 6 نگاه تمدیدشده' },
    { slug: 'news-older', titleFa: 'قدیمی‌تر' },
  ];

  it('pins hero slug first while active', () => {
    const beforeExpiry = Date.parse('2026-08-25T12:00:00+08:00');
    expect(isPinnedNewsHeroActive(beforeExpiry)).toBe(true);
    const reordered = applyPinnedNewsHero(posts, beforeExpiry);
    expect(reordered[0].slug).toBe(PINNED_NEWS_HERO.slug);
    expect(PINNED_NEWS_HERO.slug).toBe('khabar-gta-6-gameplay-netflix');
  });

  it('does not reorder after pin expiry', () => {
    const afterExpiry = Date.parse('2026-09-12T00:00:00+03:30');
    expect(isPinnedNewsHeroActive(afterExpiry)).toBe(false);
    expect(applyPinnedNewsHero(posts, afterExpiry)).toEqual(posts);
  });

  it('stays pinned through the September pin window', () => {
    expect(isPinnedNewsHeroActive(Date.parse('2026-09-11T23:00:00+03:30'))).toBe(
      true,
    );
    expect(PINNED_NEWS_HERO.until).toBe('2026-09-11T23:59:00+03:30');
  });
});
