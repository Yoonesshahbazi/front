import { savePendingOutbound } from '../context/UserAuthContext';
import { REQUIRE_LOGIN_FOR_STORE } from '../constants/features';
import { landOutboundClick } from './trackOutbound';
import { trackStoreOutbound } from './analytics';
import { isHttpStoreUrl, leavingHref, stashStoreHandoff } from './storeHandoff';

/**
 * New tab plays the Coremega logo motion, then leaves for the shop.
 * Counting still happens in the opener via background POST + GET /go/.
 */
export function openStoreTab(url) {
  if (typeof window === 'undefined' || !url) return;

  if (!isHttpStoreUrl(url)) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }

  let href = '';
  try {
    href = leavingHref(stashStoreHandoff(url));
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }

  const tab = window.open(href, '_blank', 'noopener,noreferrer');
  if (!tab) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

/**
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

  openStoreTab(url);
  trackStoreOutbound({ storeId, gameId, source });
  await landOutboundClick(payload);
  return false;
}
