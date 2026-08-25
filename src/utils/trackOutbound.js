import { API_BASE } from '../services/http';
import { toSameOriginGoUrl } from './siteProxy';

/**
 * Create a pending outbound intent; returns goUrl for the redirect hop.
 * Auth via httpOnly cookie (credentials: include).
 */
export async function trackOutboundClick({
  storeId,
  gameId,
  capacity,
  url,
  source,
  sponsorAdId,
}) {
  if (!storeId || !url) return null;

  const payload = JSON.stringify({
    storeId,
    gameId: gameId || undefined,
    capacity: capacity ?? undefined,
    url,
    source: source || 'direct',
    sponsorAdId: sponsorAdId || undefined,
  });
  const base = API_BASE.startsWith('http')
    ? API_BASE.replace(/\/$/, '')
    : `${window.location.origin}${API_BASE.startsWith('/') ? API_BASE : `/${API_BASE}`}`.replace(
        /\/$/,
        ''
      );
  const endpoint = `${base}/clicks/outbound/`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: payload,
      credentials: 'include',
      keepalive: true,
      mode: 'cors',
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data?.goUrl) {
      const goUrl = toSameOriginGoUrl(data.goUrl);
      return {
        goUrl,
        destinationUrl: data.destinationUrl || url,
        id: data.id,
        token: data.token,
      };
    }
    return null;
  } catch {
    return null;
  }
}
