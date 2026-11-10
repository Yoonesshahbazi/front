/**
 * Temporary /blog news hero pin — keeps a slug first in «اخبار بازی» until expiry.
 * Update `until` when pinning a new campaign hero (ISO 8601, any TZ).
 */
export const PINNED_NEWS_HERO = {
  slug: 'khabar-gta-6-gameplay-netflix',
  /** Through 31 Dec 2026 (Iran) — GTA 6 coverage still leads the news hero */
  until: '2026-12-31T23:59:00+03:30',
};

export function isPinnedNewsHeroActive(nowMs = Date.now()) {
  const untilMs = Date.parse(PINNED_NEWS_HERO.until);
  if (!Number.isFinite(untilMs)) return false;
  return nowMs < untilMs;
}

/** Move pinned slug to index 0 while the pin is active. */
export function applyPinnedNewsHero(newsPosts, nowMs = Date.now()) {
  if (!Array.isArray(newsPosts) || newsPosts.length === 0) return newsPosts;
  if (!isPinnedNewsHeroActive(nowMs)) return newsPosts;

  const slug = PINNED_NEWS_HERO.slug;
  const idx = newsPosts.findIndex((post) => post?.slug === slug);
  if (idx <= 0) return newsPosts;

  const reordered = [...newsPosts];
  const [pinned] = reordered.splice(idx, 1);
  return [pinned, ...reordered];
}
