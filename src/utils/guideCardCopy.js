/**
 * Short buying-guide tile copy — written to fit 4-up cards without ellipsis.
 * Prefer explicit titles over truncating long SEO headlines.
 */
const BY_SLUG = {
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
  'gheymat-account-fc-27': {
    chip: 'FC 27',
    title: 'FC 27؛ قبل خرید چی بگیریم؟',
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

/** Keep a single row of four guide tiles (game guides before generic checklist). */
export function pickGuideCards(guides, limit = 4) {
  const list = Array.isArray(guides) ? [...guides] : [];
  list.sort((a, b) => {
    const rank = (p) =>
      String(p?.slug || '').startsWith('checklist-') ? 1 : 0;
    return rank(a) - rank(b);
  });
  return list.slice(0, limit);
}
