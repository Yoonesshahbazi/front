/**
 * Resolve image URLs for the storefront.
 * Absolute / data → as-is (except mis-hosted /covers|/banners|/stores on API)
 * /media/... → API (or CDN via VITE_MEDIA_CDN_URL)
 * /covers|/banners|/stores → same origin (Vercel static)
 */
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';
const MEDIA_CDN = (import.meta.env.VITE_MEDIA_CDN_URL || '').replace(/\/$/, '');

function apiOrigin() {
  try {
    if (API_BASE.startsWith('/')) {
      return typeof window !== 'undefined' ? window.location.origin : '';
    }
    return new URL(API_BASE).origin;
  } catch {
    return 'http://127.0.0.1:8000';
  }
}

const SITE_STATIC = ['/covers/', '/banners/', '/stores/'];

function siteStaticPath(pathname) {
  return SITE_STATIC.some((prefix) => pathname.startsWith(prefix))
    ? pathname
    : null;
}

export function resolveMediaUrl(path) {
  if (!path) return '';
  const p = String(path).trim();
  if (!p) return '';
  if (p.startsWith('data:')) return p;

  if (/^https?:\/\//i.test(p) || p.startsWith('//')) {
    try {
      const href = p.startsWith('//') ? `https:${p}` : p;
      const u = new URL(href);
      const staticPath = siteStaticPath(u.pathname);
      // API (or any host) wrongly hosting front-static paths → load from site
      if (staticPath) return staticPath;
      return href;
    } catch {
      return p;
    }
  }

  const normalized = p.startsWith('/') ? p : `/${p}`;
  if (siteStaticPath(normalized)) return normalized;

  if (normalized.startsWith('/media/')) {
    if (MEDIA_CDN) return `${MEDIA_CDN}${normalized.replace(/^\/media/, '')}`;
    return `${apiOrigin()}${normalized}`;
  }
  return normalized;
}
