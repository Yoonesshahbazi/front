import { formatFaNumber } from './digits';

export function formatPrice(amount) {
  if (amount == null) return '—';
  return `${formatFaNumber(amount)} تومان`;
}

export function consoleLabel(consoleType) {
  if (consoleType === 'playstation') return 'PlayStation';
  if (consoleType === 'xbox') return 'Xbox';
  return consoleType;
}

export function platformIcons(platforms = []) {
  return platforms.map((p) => {
    if (p === 'ps5' || p === 'ps4') return 'PS';
    if (p === 'xbox') return 'Xbox';
    return p;
  });
}
