import { FEATURED_ONLINE_STORES } from '../constants/stores.js';

/** Game IDs that stay indexable even before offers exist (launch hubs). */
export const ALWAYS_INDEX_GAME_IDS = new Set([
  'ps-gta6',
  'ps-ea-fc-27',
  'ps-the-blood-of-dawnwalker',
]);

export const GTA6_CANONICAL_GAME_ID = 'ps-gta6';
export const FC27_CANONICAL_GAME_ID = 'ps-ea-fc-27';
export const MK1_CANONICAL_GAME_ID = 'ps-mk1-definitive';
export const MK1_UPGRADE_DLC_GAME_ID =
  'ps-mortal-kombat-1-definitive-edition-upgrade-full-dlc';

export function isGta6GameId(id) {
  return (
    id === 'ps-gta6' ||
    id === 'ps-gta-vi' ||
    id === 'ps-gta-vi-standard-edition' ||
    id === 'ps-gta-vi-ultimate-edition'
  );
}

export function isFc27GameId(id) {
  return (
    id === 'ps-ea-fc-27' ||
    id === 'ps-fc27-standard-edition' ||
    id === 'ps-fc27-ultimate-edition' ||
    id === 'ps-ea-fc-27-standard-edition' ||
    id === 'ps-ea-fc-27-ultimate-edition' ||
    id === 'ps-ea-fc-27-ultimate' ||
    id === 'ps-ea-sports-fc-27-ultimate-edition' ||
    id === 'ps-ea-sports-fc-27-ultimate-plus-edition' ||
    id === 'ps-fc-27'
  );
}

export function gta6CanonicalGameId(id) {
  return isGta6GameId(id) ? GTA6_CANONICAL_GAME_ID : id;
}

export function fc27CanonicalGameId(id) {
  return isFc27GameId(id) ? FC27_CANONICAL_GAME_ID : id;
}

export function isMk1UpgradeDlcGameId(id) {
  return id === MK1_UPGRADE_DLC_GAME_ID;
}

export function canonicalGameId(id) {
  if (isGta6GameId(id)) return GTA6_CANONICAL_GAME_ID;
  if (isFc27GameId(id)) return FC27_CANONICAL_GAME_ID;
  if (isMk1UpgradeDlcGameId(id)) return MK1_CANONICAL_GAME_ID;
  return id;
}

/** GTA 6 / VI buy intent — not a bare «gta» that should keep GTA V. */
export function isGta6SearchQuery(raw) {
  const s = String(raw || '')
    .replace(/[\u200c\u200d]/g, ' ')
    .replace(/[۰-۹]/g, (ch) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(ch))
    .replace(/[٠-٩]/g, (ch) => '٠١٢٣٤٥٦٧٨٩'.indexOf(ch))
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return false;
  const gta6Core =
    /\bgta\s*6\b/.test(s) ||
    /\bgta6\b/.test(s) ||
    /\bgta\s*vi\b/.test(s) ||
    /\bgtavi\b/.test(s) ||
    /grand theft auto\s*(6|vi)\b/.test(s) ||
    /جی\s*تی\s*ای\s*6/.test(s);
  if (gta6Core) return true;
  if (/\blucia\b/.test(s) || /لوسیا/.test(s)) return true;
  const gtaFamily = /\bgta\b/.test(s) || /جی\s*تی\s*ای/.test(s) || /grand theft/.test(s);
  const notGtaV =
    !/\bgta\s*5\b/.test(s) &&
    !/\bgta\s*v\b/.test(s) &&
    !/جی\s*تی\s*ای\s*5/.test(s);
  if (gtaFamily && notGtaV && (/پیش\s*فروش/.test(s) || /انتشار/.test(s))) {
    return true;
  }
  return false;
}

/** FC 27 / FIFA 27 / فیفا ۲۷ buy intent. */
export function isFc27SearchQuery(raw) {
  const s = String(raw || '')
    .replace(/[\u200c\u200d]/g, ' ')
    .replace(/[۰-۹]/g, (ch) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(ch))
    .replace(/[٠-٩]/g, (ch) => '٠١٢٣٤٥٦٧٨٩'.indexOf(ch))
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return false;
  return (
    /(?:ea\s*sports\s*)?(?:fc|fifa|فیفا|اف\s*سی)\s*27/.test(s) ||
    /\bfc27\b/.test(s) ||
    /\bfifa27\b/.test(s)
  );
}

export function gta6LegalPathSeoDesc() {
  return 'قیمت اکانت جی تی ای ۶ (GTA 6 / GTA VI) را بین فروشگاه‌ها مقایسه کنید — ظرفیت، ادیشن استاندارد/آلتیمیت و لینک خرید در Coremega.';
}

/** Buy-intent copy for the FC 27 legal price table (primary SERP URL). */
export function fc27LegalPathSeoDesc() {
  return 'خرید و مقایسه قیمت اکانت قانونی فیفا ۲۷ (FC 27 / FIFA 27) بین فروشگاه‌ها — ظرفیت، ادیشن Ultimate Team و لینک خرید در Coremega.';
}

export function dawnwalkerLegalPathSeoDesc() {
  return 'قیمت اکانت قانونی The Blood of Dawnwalker را بین فروشگاه‌ها مقایسه کنید — ادیشن، ظرفیت و لینک خرید در Coremega.';
}

export function isDawnwalkerGameId(id) {
  return id === 'ps-the-blood-of-dawnwalker';
}

export function gameDetailSeoTitle({ id, seoTitle }) {
  if (isGta6GameId(id)) {
    return 'قیمت اکانت جی تی ای ۶ | خرید اکانت قانونی GTA 6';
  }
  if (isFc27GameId(id)) {
    return 'خرید فیفا ۲۷ | قیمت اکانت قانونی FC 27';
  }
  if (isDawnwalkerGameId(id)) {
    return 'قیمت اکانت Dawnwalker | خرید قانونی The Blood of Dawnwalker';
  }
  return `قیمت اکانت قانونی ${seoTitle}`;
}

/** Hot games linked from every featured store hub (/store/:id). */
export const STORE_HUB_HOT_GAMES = [
  { href: '/game/ps-gta6', label: 'GTA 6', labelFa: 'جی‌تی‌ای ۶' },
  { href: '/game/ps-ea-fc-27', label: 'فیفا ۲۷', labelFa: 'FC 27' },
  {
    href: '/game/ps-resident-evil-requiem',
    label: 'Requiem',
    labelFa: 'Resident Evil Requiem',
  },
];

export function isYungCenterStore(storeId) {
  return String(storeId || '').trim().toLowerCase() === 'yungcenter';
}

export function storeHubDisplayName(name, { storeId } = {}) {
  const n = String(name || '').trim();
  if (n) return n;
  const id = String(storeId || '').trim().toLowerCase();
  return FEATURED_ONLINE_STORES.find((s) => s.id === id)?.nameFa || '';
}

export function storeHubSeoTitle(name, { storeId } = {}) {
  const n = storeHubDisplayName(name, { storeId });
  return n ? `قیمت اکانت قانونی ${n} — GTA 6 و فیفا ۲۷` : 'فروشگاه';
}

/** Visible H1 on /store/:id — indexable copy, not just the shop name. */
export function storeHubH1(name, { storeId } = {}) {
  const n = storeHubDisplayName(name, { storeId });
  return n
    ? `قیمت اکانت قانونی در ${n} — GTA 6، فیفا ۲۷، Requiem کنار بقیه فروشگاه‌ها`
    : 'فروشگاه';
}

/** Meta description for /store/:id. Yung Center also spells بانگ سنتر (GSC query). */
export function storeHubSeoDesc(name, { storeId } = {}) {
  const n = storeHubDisplayName(name, { storeId });
  if (!n) return 'صفحه فروشگاه در کورمگا.';
  const bang = isYungCenterStore(storeId)
    ? ' بانگ سنتر همان یانگ سنتر است.'
    : '';
  return `قیمت اکانت قانونی GTA 6، فیفا ۲۷ و Requiem در ${n} را کنار بقیه فروشگاه‌ها ببین.${bang} کورمگا فروشگاه نیست.`;
}

export function storeHubLead(name, { storeId } = {}) {
  const n = storeHubDisplayName(name, { storeId }) || 'این فروشگاه';
  const bang = isYungCenterStore(storeId)
    ? ' سرچ «بانگ سنتر» هم همین یانگ سنتر است.'
    : '';
  return `قیمت اکانت قانونی در ${n} را برای GTA 6، فیفا ۲۷ و Requiem کنار بقیه فروشگاه‌ها می‌بینی.${bang} کورمگا فروشگاه نیست؛ خرید در سایت خود فروشگاه تمام می‌شود.`;
}

export function gameHasIndexableOffers(game) {
  if (!game) return false;
  if (ALWAYS_INDEX_GAME_IDS.has(game.id)) return true;
  if (game.bestOffer) return true;
  return (game.offers || []).length > 0;
}

export function shouldNoindexGamePage(game, { notFound = false } = {}) {
  if (notFound) return true;
  if (!game) return false;
  return !gameHasIndexableOffers(game);
}
