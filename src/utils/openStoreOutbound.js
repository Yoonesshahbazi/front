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
  // #region agent log
  try {
    const rawU = rawGo ? new URL(rawGo, typeof window !== 'undefined' ? window.location.origin : 'https://coremega.ir') : null;
    const outU = openUrl ? new URL(openUrl, typeof window !== 'undefined' ? window.location.origin : 'https://coremega.ir') : null;
    fetch('http://127.0.0.1:7640/ingest/89c02922-2cd3-484b-a984-db19aef3106b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'70cede'},body:JSON.stringify({sessionId:'70cede',runId:'post-fix',hypothesisId:'A',location:'openStoreOutbound.js:open',message:'outbound window.open url',data:{rawHost:rawU?rawU.host:'',outHost:outU?outU.host:'',path:(outU&&outU.pathname||'').slice(0,80)},timestamp:Date.now()})}).catch(()=>{});
  } catch { /* ignore */ }
  // #endregion
  trackStoreOutbound({ storeId, gameId, source });
  if (typeof window !== 'undefined') {
    window.open(openUrl, '_blank', 'noopener,noreferrer');
  }
  return false;
}
