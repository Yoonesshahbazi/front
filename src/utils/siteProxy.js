/**
 * Keep browser traffic on the storefront origin.
 * Vercel already proxies /go and /media; Iranian clients often cannot TLS
 * to *.arvancaas.ir or *.arvanstorage.ir directly.
 */

const DEAD_BROWSER_HOST = /(?:^|\.)(?:arvancaas|arvanstorage)\.ir$/i;

export function isBrowserDeadHost(host) {
  return DEAD_BROWSER_HOST.test(String(host || ''));
}

export function toSameOriginGoUrl(
  goUrl,
  origin = typeof window !== 'undefined' ? window.location.origin : 'https://coremega.ir',
) {
  if (!goUrl) return goUrl;
  try {
    const u = new URL(goUrl, origin);
    if (!u.pathname.startsWith('/go/')) return goUrl;
    return `${origin}${u.pathname}${u.search}${u.hash}`;
  } catch {
    return goUrl;
  }
}

export function toSameOriginMediaUrl(href) {
  if (!href) return href;
  try {
    const u = new URL(href);
    if (!isBrowserDeadHost(u.host)) return href;
    let path = u.pathname || '/';
    if (!path.startsWith('/media/') && /arvanstorage\.ir$/i.test(u.host)) {
      path = path.startsWith('/') ? `/media${path}` : `/media/${path}`;
    }
    if (path.startsWith('/media/')) return `${path}${u.search}`;
    return href;
  } catch {
    return href;
  }
}
