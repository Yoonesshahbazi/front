import { savePendingOutbound } from '../context/UserAuthContext';
import { trackOutboundClick } from './trackOutbound';
import { trackStoreOutbound } from './analytics';

/**
 * Open an external store URL only when the user is logged in.
 * Guests are sent to /auth; after login the pending URL opens via /go/<token>/.
 *
 * Counted clicks require hitting our redirect (goUrl). If intent creation fails,
 * opens the raw URL without counting.
 *
 * @returns {Promise<boolean>} true if navigation to auth was scheduled
 */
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

  if (!isAuthenticated) {
    savePendingOutbound(payload);
    const next = returnTo || '/';
    navigate(`/auth?tab=login&next=${encodeURIComponent(next)}&reason=store`);
    return true;
  }

  const tracked = await trackOutboundClick(payload);
  const openUrl = tracked?.goUrl || url;
  trackStoreOutbound({ storeId, gameId, source });
  if (typeof window !== 'undefined') {
    window.open(openUrl, '_blank', 'noopener,noreferrer');
  }
  return false;
}
