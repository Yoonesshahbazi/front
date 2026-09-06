/** @vitest-environment node */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  canonicalGameId,
  fc27CanonicalGameId,
  fc27LegalPathSeoDesc,
  gameDetailSeoTitle,
  gameHasIndexableOffers,
  gta6CanonicalGameId,
  gta6LegalPathSeoDesc,
  isGta6SearchQuery,
  isFc27SearchQuery,
  shouldNoindexGamePage,
  storeHubSeoDesc,
  storeHubSeoTitle,
} from './pageSeo';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const YUNG_TITLE = 'مقایسه قیمت اکانت یانگ سنتر کنار بقیه فروشگاه‌ها';
const YUNG_DESC = 'قیمت اکانت قانونی یانگ سنتر را کنار بقیه فروشگاه‌ها می‌بینی.';

describe('pageSeo', () => {
  it('uses قانونی on every game title, with GTA/FC variants', () => {
    expect(
      gameDetailSeoTitle({ id: 'ps-painkiller', seoTitle: 'پین‌کیلر' }),
    ).toBe('قیمت اکانت قانونی پین‌کیلر');
    expect(gameDetailSeoTitle({ id: 'ps-gta6', seoTitle: 'GTA' })).toBe(
      'قیمت اکانت جی تی ای ۶ | خرید اکانت قانونی GTA 6',
    );
    expect(gameDetailSeoTitle({ id: 'ps-ea-fc-27', seoTitle: 'FC' })).toBe(
      'خرید فیفا ۲۷ | قیمت اکانت قانونی FC 27',
    );
    expect(
      gameDetailSeoTitle({
        id: 'ps-the-blood-of-dawnwalker',
        seoTitle: 'x',
      }),
    ).toBe('قیمت اکانت Dawnwalker | خرید قانونی The Blood of Dawnwalker');
    expect(
      gameDetailSeoTitle({ id: 'ps-fc27-standard-edition', seoTitle: 'FC' }),
    ).toBe('خرید فیفا ۲۷ | قیمت اکانت قانونی FC 27');
  });

  it('names store hubs as فروشگاه, with Yung Center buy-comparison title', () => {
    expect(storeHubSeoTitle('یانگ سنتر')).toBe('فروشگاه یانگ سنتر در کورمگا');
    expect(storeHubSeoTitle('یانگ سنتر', { storeId: 'yungcenter' })).toBe(
      YUNG_TITLE,
    );
    expect(storeHubSeoTitle('', { storeId: 'yungcenter' })).toBe(YUNG_TITLE);
    expect(storeHubSeoTitle('')).toBe('فروشگاه');
    expect(YUNG_TITLE.length).toBeGreaterThanOrEqual(40);
    expect(YUNG_TITLE.length).toBeLessThanOrEqual(60);
  });

  it('explains Yung Center comparison in the store-hub meta description', () => {
    expect(storeHubSeoDesc('یانگ سنتر', { storeId: 'yungcenter' })).toBe(
      YUNG_DESC,
    );
    expect(storeHubSeoDesc('', { storeId: 'yungcenter' })).toBe(YUNG_DESC);
    expect(storeHubSeoDesc('حاجی گیم', { storeId: 'hajigame' })).toMatch(
      /حاجی گیم/,
    );
    expect(storeHubSeoDesc('')).toBe('صفحه فروشگاه در کورمگا.');
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    const start = prerender.indexOf("path: '/store/yungcenter'");
    const end = prerender.indexOf("path: '/blog'");
    const block = prerender.slice(start, end);
    expect(block).toContain(YUNG_TITLE);
    expect(block).toContain(YUNG_DESC);
    expect(block).not.toContain('مقایسه اکانت‌های یانگ سنتر');
  });

  it('noindexes catalog games without offers, keeps GTA 6 indexable', () => {
    expect(
      shouldNoindexGamePage({ id: 'ps-obscure', offers: [], bestOffer: null }),
    ).toBe(true);
    expect(
      shouldNoindexGamePage({
        id: 'ps-painkiller',
        offers: [{ price: 1 }],
      }),
    ).toBe(false);
    expect(
      shouldNoindexGamePage({ id: 'ps-gta6', offers: [], bestOffer: null }),
    ).toBe(false);
    expect(
      shouldNoindexGamePage({
        id: 'ps-the-blood-of-dawnwalker',
        offers: [],
        bestOffer: null,
      }),
    ).toBe(false);
    expect(shouldNoindexGamePage(null, { notFound: true })).toBe(true);
    expect(gameHasIndexableOffers({ id: 'ps-ea-fc-27', offers: [] })).toBe(true);
  });

  it('detects GTA 6 search intent without stealing GTA V', () => {
    expect(isGta6SearchQuery('gta 6')).toBe(true);
    expect(isGta6SearchQuery('جی تی ای ۶')).toBe(true);
    expect(isGta6SearchQuery('GTA VI')).toBe(true);
    expect(isGta6SearchQuery('انتشار جی تی ای ۶')).toBe(true);
    expect(isGta6SearchQuery('پیش فروش GTA 6')).toBe(true);
    expect(isGta6SearchQuery('لوسیا')).toBe(true);
    expect(isGta6SearchQuery('lucia')).toBe(true);
    expect(isGta6SearchQuery('gta')).toBe(false);
    expect(isGta6SearchQuery('gta 5')).toBe(false);
    expect(isGta6SearchQuery('انتشار gta 5')).toBe(false);
    expect(gta6LegalPathSeoDesc()).toMatch(/قیمت اکانت جی تی ای ۶/);
    expect(gta6LegalPathSeoDesc()).toMatch(/GTA 6/);
    expect(gta6CanonicalGameId('ps-gta-vi')).toBe('ps-gta6');
    expect(
      shouldNoindexGamePage({ id: 'ps-gta-vi', offers: [], bestOffer: null }),
    ).toBe(true);
  });

  it('folds FC27 edition aliases onto the SEO hub', () => {
    expect(fc27CanonicalGameId('ps-fc27-standard-edition')).toBe('ps-ea-fc-27');
    expect(fc27CanonicalGameId('ps-ea-sports-fc-27-ultimate-edition')).toBe(
      'ps-ea-fc-27',
    );
    expect(canonicalGameId('ps-fc27-standard-edition')).toBe('ps-ea-fc-27');
    expect(canonicalGameId('ps-ea-fc-27')).toBe('ps-ea-fc-27');
  });

  it('redirects deleted MK1 upgrade DLC onto the Definitive hub', () => {
    expect(
      canonicalGameId('ps-mortal-kombat-1-definitive-edition-upgrade-full-dlc'),
    ).toBe('ps-mk1-definitive');
    expect(canonicalGameId('ps-mk1-definitive')).toBe('ps-mk1-definitive');
  });

  it('uses buy-intent copy on the FC 27 price table', () => {
    expect(fc27LegalPathSeoDesc()).toMatch(/خرید/);
    expect(fc27LegalPathSeoDesc()).toMatch(/فیفا ۲۷/);
  });

  it('detects FC 27 search intent', () => {
    expect(isFc27SearchQuery('fc 27')).toBe(true);
    expect(isFc27SearchQuery('fc27')).toBe(true);
    expect(isFc27SearchQuery('فیفا 27')).toBe(true);
    expect(isFc27SearchQuery('fifa 27')).toBe(true);
    expect(isFc27SearchQuery('ea sports fc 27')).toBe(true);
    expect(isFc27SearchQuery('control')).toBe(false);
    expect(isFc27SearchQuery('ufc 5')).toBe(false);
  });
});
