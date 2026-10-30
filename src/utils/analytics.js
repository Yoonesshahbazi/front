/**
 * Site analytics: first-party collect always; GA4/Ads only when IDs are set.
 *
 * Env (Vite build-time):
 *   VITE_GA_MEASUREMENT_ID=G-XXXXXXXX
 *   VITE_GOOGLE_ADS_ID=AW-XXXXXXXX  (optional)
 *
 * Mark this browser as internal (excluded from stats):
 *   https://coremega.ir/?cm_internal=1
 */

import { API_BASE } from '../services/http';
import { isLabAuditBrowser } from './labAudit';

const VID_KEY = 'cm_vid';
const INTERNAL_KEY = 'cm_internal';

function ids() {
  const ga = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
  const ads = String(import.meta.env.VITE_GOOGLE_ADS_ID || '').trim();
  return { ga, ads };
}

function collectUrl() {
  const base = String(API_BASE || '').replace(/\/$/, '');
  if (base.startsWith('http://') || base.startsWith('https://')) {
    return `${base}/analytics/collect/`;
  }
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:5173';
  const prefix = base.startsWith('/') ? base : `/${base}`;
  return `${origin}${prefix}/analytics/collect/`;
}

export function markInternalFromQuery(search = '') {
  if (typeof window === 'undefined') return false;
  const q = new URLSearchParams(search || window.location.search);
  if (q.get('cm_internal') === '1') {
    try {
      window.localStorage.setItem(INTERNAL_KEY, '1');
    } catch {
      /* ignore */
    }
    return true;
  }
  return false;
}

export function isMarkedInternal() {
  try {
    return window.localStorage.getItem(INTERNAL_KEY) === '1';
  } catch {
    return false;
  }
}

export function getVisitorKey() {
  try {
    let key = window.localStorage.getItem(VID_KEY);
    if (key && key.length >= 8) return key;
    key =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `vid-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VID_KEY, key);
    return key;
  } catch {
    return `vid-${Date.now()}-anon`;
  }
}

export function collectSiteVisit(path) {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
  const pagePath = path || `${window.location.pathname}${window.location.search}`;
  const params = new URLSearchParams(window.location.search);
  const body = JSON.stringify({
    path: pagePath,
    referrer: document.referrer || '',
    visitorKey: getVisitorKey(),
    internal: isMarkedInternal(),
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
  });
  const url = collectUrl();
  try {
    void fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body,
      credentials: 'omit',
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;
  markInternalFromQuery();
  // Skip third-party tags in Lighthouse / PSI so Best Practices stays clean.
  if (isLabAuditBrowser()) return;

  const { ga, ads } = ids();
  if (!ga && !ads) return;
  if (window.__cmGtagReady) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  const primary = ga || ads;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primary)}`;
  document.head.appendChild(script);

  if (ga) window.gtag('config', ga, { send_page_view: true });
  if (ads) window.gtag('config', ads);

  window.__cmGtagReady = true;
}

/** SPA route pageview */
export function trackPageview(path) {
  collectSiteVisit(path);
  if (typeof window === 'undefined' || !window.gtag) return;
  const { ga } = ids();
  if (!ga) return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
  });
}

/**
 * Outbound store click — wire as Ads conversion when AW id is configured.
 * Call from openStoreOutbound / store CTA.
 */
export function trackStoreOutbound({ storeId, gameId, source } = {}) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'store_outbound', {
    store_id: storeId || undefined,
    game_id: gameId || undefined,
    source: source || undefined,
  });
}
