/**
 * GA4 / Google Ads gtag loader — enabled only when measurement IDs are set.
 *
 * Env (Vite build-time):
 *   VITE_GA_MEASUREMENT_ID=G-XXXXXXXX
 *   VITE_GOOGLE_ADS_ID=AW-XXXXXXXX  (optional)
 */

function ids() {
  const ga = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
  const ads = String(import.meta.env.VITE_GOOGLE_ADS_ID || '').trim();
  return { ga, ads };
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;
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
