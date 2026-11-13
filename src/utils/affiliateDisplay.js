/** Public store affiliate fields from API — all dynamic, no hardcoding. */

/** Shown in place of the real code until the user is logged in. */
export const DISCOUNT_CODE_MASK = '••••••••';

export function maskDiscountCode() {
  return DISCOUNT_CODE_MASK;
}

export function affiliateCodeVisible(store) {
  if (!store) return false;
  if (!store.showCodeOnSite && !store.show_code_on_site) return false;
  const code = String(store.referralCode || store.referral_code || '').trim();
  if (code) return true;
  return Boolean(store.hasDiscountCode || store.has_discount_code);
}

function formatDiscountPercent(raw) {
  const discount = Number(raw) || 0;
  if (!(discount > 0)) return { discount: 0, discountText: '' };
  const discountText = String(discount).replace(/\.0+$/, '');
  return { discount, discountText };
}

export function affiliateCodeLabel(store) {
  const code = String(store?.referralCode || store?.referral_code || '').trim();
  const raw = store?.userDiscountPercent ?? store?.user_discount_percent ?? 0;
  const { discount, discountText } = formatDiscountPercent(raw);
  const discountLabel = discountText ? ` · ${discountText}٪ تخفیف` : '';
  const discountTitle = discountText ? `کد تخفیف ${discountText}٪` : 'کد تخفیف';
  return { code, discountLabel, discount, discountText, discountTitle };
}

/** Percent shown on cover star — same value as «کد تخفیف X٪», or '' when hidden. */
export function affiliateDiscountStarText(store) {
  if (!affiliateCodeVisible(store)) return '';
  return affiliateCodeLabel(store).discountText;
}

/** Sticky float: «ظرفیت ۳» without «· فقط آنلاین». */
export function shortCapacityLabel(label, capacityId) {
  const raw = String(label || '').trim();
  if (raw) {
    const short = raw.split('·')[0].trim();
    if (short) return short;
  }
  return capacityId != null ? `ظرفیت ${capacityId}` : '';
}

/** Short badge next to store name in multi-offer lists. */
export function affiliateOfferBadge(store) {
  if (!affiliateCodeVisible(store)) return '';
  const { discount } = affiliateCodeLabel(store);
  return discount > 0 ? `کد تخفیف ${String(discount).replace(/\.0+$/, '')}٪` : 'کد تخفیف';
}

/** True when the compare list mixes affiliate and non-affiliate stores. */
export function offersHaveAffiliateMix(offers = []) {
  let withCode = 0;
  let without = 0;
  for (const offer of offers) {
    if (affiliateCodeVisible(offer?.store)) withCode += 1;
    else without += 1;
  }
  return withCode > 0 && without > 0;
}
