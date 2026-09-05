import { savePendingOutbound } from '../context/UserAuthContext';
import { REQUIRE_LOGIN_FOR_STORE } from '../constants/features';
import { landOutboundClick } from './trackOutbound';
import { trackStoreOutbound } from './analytics';

/**
 * Open the store URL immediately; count via background POST + GET /go/.
 *
 * The tab must not wait on Vercel→Arvan. If landing fails, landOutboundClick
 * retries and queues the click for the next visit.
 *
 * @returns {Promise<boolean>} true if navigation to auth was scheduled
 */
export function openStoreTab(url) {
  if (typeof window !== 'undefined' && url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export async function openStoreOutbound({
  isAuthenticated,
  navigate,
  returnTo = '/',
  storeId,
  gameId,
  capacity,
  url,
  source = 'direct',
  sponsorAdId,
}) {
  if (!storeId || !url) return false;

  const payload = {
    storeId,
    gameId: gameId || undefined,
    capacity: capacity ?? undefined,
    url,
    source,
    sponsorAdId: sponsorAdId || undefined,
  };

  if (REQUIRE_LOGIN_FOR_STORE && !isAuthenticated) {
    savePendingOutbound(payload);
    const next = returnTo || '/';
    navigate(`/auth?tab=login&next=${encodeURIComponent(next)}&reason=store`);
    return true;
  }

  openStoreTab(url);
  trackStoreOutbound({ storeId, gameId, source });
  await landOutboundClick(payload);
  return false;
}
