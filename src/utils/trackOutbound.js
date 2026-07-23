import { API_BASE } from '../services/http';

/**
 * Fire-and-forget outbound click tracking (beacon preferred).
 */
export function trackOutboundClick({ storeId, gameId, capacity, url }) {
  if (!storeId || !url) return;
  const payload = JSON.stringify({
    storeId,
    gameId: gameId || undefined,
    capacity: capacity ?? undefined,
    url,
  });
  const endpoint = `${API_BASE}/clicks/outbound/`;

  try {
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      if (navigator.sendBeacon(endpoint, blob)) return;
    }
  } catch {
    /* fall through */
  }

  try {
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: payload,
      keepalive: true,
      mode: 'cors',
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}
