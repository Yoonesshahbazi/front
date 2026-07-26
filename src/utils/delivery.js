import { formatFaNumber, toPersianDigits } from './digits';

/** Format store delivery_days as Persian label, e.g. «تحویل ۲ روزه». */
export function deliveryLabel(storeOrDays) {
  if (storeOrDays == null) return '';
  if (typeof storeOrDays === 'object') {
    const ready =
      storeOrDays.deliveryLabel || storeOrDays.delivery_label || '';
    if (ready) return toPersianDigits(ready);
    return deliveryLabel(storeOrDays.deliveryDays ?? storeOrDays.delivery_days);
  }
  const n = Number(storeOrDays);
  if (!Number.isFinite(n) || n < 1) return '';
  return `تحویل ${formatFaNumber(n)} روزه`;
}
