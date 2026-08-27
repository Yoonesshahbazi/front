import { savePendingOutbound } from '../context/UserAuthContext';
import { REQUIRE_LOGIN_FOR_STORE } from '../constants/features';
import { trackOutboundClick } from './trackOutbound';
import { trackStoreOutbound } from './analytics';
import { toSameOriginGoUrl } from './siteProxy';

/**
 * Open an external store URL via /go/<token>/ when possible.
 *
 * When REQUIRE_LOGIN_FOR_STORE is on, guests go to /auth and the click is
 * deferred. When off (current default), guests open the store immediately
 * and the click is tracked as unattributed if the API allows it.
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

  if (REQUIRE_LOGIN_FOR_STORE && !isAuthenticated) {
    savePendingOutbound(payload);
    const next = returnTo || '/';
    navigate(`/auth?tab=login&next=${encodeURIComponent(next)}&reason=store`);
    return true;
  }

  const tracked = await trackOutboundClick(payload);
  const rawGo = tracked?.goUrl || url;
  const openUrl = toSameOriginGoUrl(rawGo);
  trackStoreOutbound({ storeId, gameId, source });
  if (typeof window !== 'undefined') {
    window.open(openUrl, '_blank', 'noopener,noreferrer');
  }
  return false;
}
