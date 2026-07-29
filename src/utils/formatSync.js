/** Format API ISO timestamps for sync / price-update labels. */

export function formatSyncDateTime(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('fa-IR');
  } catch {
    return '';
  }
}

export function formatSyncDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}
