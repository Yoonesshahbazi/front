/**
 * Short buying-guide tile copy — written to fit 4-up cards without ellipsis.
 * Prefer explicit titles over truncating long SEO headlines.
 */

/** Hot SEO guides first (product priority), checklist last. */
export const GUIDE_PRIORITY_SLUGS = [
  'gheymat-account-fc-27',
  'gheymat-account-black-ops-7',
  'gheymat-account-battlefield-6',
  'gheymat-account-ghost-of-yotei',
  'gheymat-account-resident-evil-requiem',
  'gheymat-account-ac-shadows',
  'gheymat-account-mortal-kombat-1',
  'checklist-kharid-account-ghanooni',
];

const BY_SLUG = {
  'gheymat-account-fc-27': {
    chip: 'FC 27',
    title: 'FC 27؛ ظرفیت و ادیشن',
    cta: 'مشاهده راهنما',
  },
  'gheymat-account-black-ops-7': {
    chip: 'Black Ops 7',
    title: 'BO7؛ مولتی یا کمپین؟',
    cta: 'مشاهده راهنما',
  },
  'gheymat-account-battlefield-6': {
    chip: 'Battlefield',
    title: 'BF6؛ ظرفیت آنلاین',
    cta: 'مشاهده راهنما',
  },
  'gheymat-account-ghost-of-yotei': {
    chip: 'Yotei',
    title: 'Yotei؛ کدوم ظرفیت؟',
    cta: 'مشاهده راهنما',
  },
  'gheymat-account-resident-evil-requiem': {
    chip: 'RE Requiem',
    title: 'Requiem؛ ادیشن و ظرفیت',
    cta: 'مشاهده راهنما',
  },
  'gheymat-account-ac-shadows': {
    chip: 'AC Shadows',
    title: 'Shadows؛ قبل خرید',
    cta: 'مشاهده راهنما',
  },
  'gheymat-account-mortal-kombat-1': {
    chip: 'MK1',
    title: 'MK1؛ آنلاین یا استوری',
    cta: 'مشاهده راهنما',
  },
  'kharid-account-borderlands-4': {
    chip: 'Borderlands',
    title: 'Borderlands 4؛ اکانت قانونی چند؟',
    cta: 'مشاهده راهنما',
  },
  'doom-dark-ages-zarfiat-account': {
    chip: 'DOOM',
    title: 'DOOM Dark Ages؛ کدوم ظرفیت؟',
    cta: 'مشاهده راهنما',
  },
  'kharid-account-spiderman-2': {
    chip: 'اسپایدرمن',
    title: 'اسپایدرمن ۲؛ قیمت و ظرفیت',
    cta: 'مشاهده راهنما',
  },
  'checklist-kharid-account-ghanooni': {
    chip: 'چک‌لیست',
    title: 'قبل پرداخت اینارو چک کن',
    cta: 'مشاهده راهنما',
  },
};

const MAX_TITLE = 36;
const MAX_CHIP = 14;

function compactTitle(raw) {
  let t = String(raw || '')
    .replace(/\s*[—–|-]\s*/g, '؛ ')
    .replace(/خرید اکانت قانونی\s*/g, '')
    .replace(/قیمت اکانت قانونی\s*/g, '')
    .replace(/اکانت قانونی\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return 'راهنمای خرید';
  if (t.length <= MAX_TITLE) return t;
  // Hard cut without ellipsis — keep a complete short phrase
  const cut = t.slice(0, MAX_TITLE);
  const sp = cut.lastIndexOf(' ');
  const sep = cut.lastIndexOf('؛');
  const breakAt = Math.max(sp, sep);
  return (breakAt > 12 ? cut.slice(0, breakAt) : cut).trim();
}

function chipFromTitle(title) {
  const t = String(title || '');
  const en = t.match(/[A-Za-z][A-Za-z0-9:.! ]{1,20}/);
  if (en) return en[0].trim().slice(0, MAX_CHIP);
  const fa = t.split(/[—–|;؛]/)[0]?.trim();
  return (fa || 'راهنما').slice(0, MAX_CHIP);
}

/** @returns {{ chip: string, title: string, cta: string }} */
export function guideCardCopy(post) {
  const slug = post?.slug || '';
  if (BY_SLUG[slug]) return { ...BY_SLUG[slug] };
  const raw = post?.titleFa || post?.title || '';
  return {
    chip: chipFromTitle(raw),
    title: compactTitle(raw),
    cta: 'مشاهده راهنما',
  };
}

/** Keep a single row of guide tiles; hot money SEO first. */
export function pickGuideCards(guides, limit = 4) {
  const list = Array.isArray(guides) ? [...guides] : [];
  const rankOf = (slug) => {
    const s = String(slug || '');
    // Checklist is useful but never crowds out game money pages.
    if (s.startsWith('checklist-')) return 90;
    const i = GUIDE_PRIORITY_SLUGS.indexOf(s);
    if (i >= 0) return i;
    return 40;
  };
  list.sort((a, b) => rankOf(a?.slug) - rankOf(b?.slug));
  return list.slice(0, limit);
}
