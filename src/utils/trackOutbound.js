import { API_BASE } from '../services/http';
import { getVisitorKey, isMarkedInternal } from './analytics';
import { toSameOriginGoUrl } from './siteProxy';

export const OUTBOUND_RETRY_QUEUE_KEY = 'coremega_outbound_retry';
export const OUTBOUND_RETRY_DELAYS_MS = [0, 400, 1200];
const QUEUE_MAX = 20;
const QUEUE_TTL_MS = 24 * 60 * 60 * 1000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readQueue() {
  try {
    const raw = globalThis.localStorage?.getItem(OUTBOUND_RETRY_QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - QUEUE_TTL_MS;
    return parsed.filter((item) => item?.url && item?.storeId && (!item.at || item.at > cutoff));
  } catch {
    return [];
  }
}

function writeQueue(items) {
  try {
    globalThis.localStorage?.setItem(
      OUTBOUND_RETRY_QUEUE_KEY,
      JSON.stringify(items.slice(-QUEUE_MAX)),
    );
  } catch {
    /* private mode / quota */
  }
}

function payloadKey(payload) {
  return `${payload?.storeId || ''}::${payload?.url || ''}`;
}

export function enqueueFailedOutbound(payload) {
  if (!payload?.storeId || !payload?.url) return;
  const next = readQueue().filter((item) => payloadKey(item) !== payloadKey(payload));
  next.push({
    storeId: payload.storeId,
    url: payload.url,
    gameId: payload.gameId,
    capacity: payload.capacity,
    source: payload.source || 'direct',
    sponsorAdId: payload.sponsorAdId,
    goUrl: payload.goUrl || undefined,
    at: Date.now(),
  });
  writeQueue(next);
}

function takeQueuedOutbound() {
  const items = readQueue();
  writeQueue([]);
  return items;
}

function pingSucceeded(res) {
  if (!res) return false;
  if (res.type === 'opaqueredirect') return true;
  return res.status === 0 || (res.status >= 300 && res.status < 400) || res.ok;
}

/**
 * Mark the click landed without navigating the user through /go/.
 * GET /go/<token>/ is what counts; following the 302 is what made the tab hang.
 */
export async function pingOutboundGo(goUrl) {
  if (!goUrl || typeof fetch === 'undefined') return false;
  const url = toSameOriginGoUrl(goUrl);
  if (!url || !String(url).includes('/go/')) return false;
  try {
    const res = await fetch(url, {
      redirect: 'manual',
      credentials: 'omit',
      keepalive: true,
    });
    return pingSucceeded(res);
  } catch {
    return false;
  }
}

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
    visitorKey: getVisitorKey(),
    internal: isMarkedInternal(),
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
      return {
        goUrl: toSameOriginGoUrl(data.goUrl),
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

/**
 * POST outbound + GET /go/ in the background. Retries, then queues for the next visit.
 */
export async function landOutboundClick(payload, delays = OUTBOUND_RETRY_DELAYS_MS) {
  if (!payload?.storeId || !payload?.url) return null;
  let tracked = payload.goUrl ? { goUrl: payload.goUrl } : null;
  for (let i = 0; i < delays.length; i += 1) {
    if (delays[i]) await sleep(delays[i]);
    if (!tracked?.goUrl) {
      tracked = await trackOutboundClick(payload);
    }
    if (tracked?.goUrl) {
      const landed = await pingOutboundGo(tracked.goUrl);
      if (landed) return tracked;
    }
  }
  enqueueFailedOutbound({
    ...payload,
    goUrl: tracked?.goUrl,
  });
  return null;
}

/** One extra attempt per queued click (next page load). Failures go back on the queue. */
export async function flushFailedOutbound() {
  const items = takeQueuedOutbound();
  for (const item of items) {
    await landOutboundClick(item, [0]);
  }
}
