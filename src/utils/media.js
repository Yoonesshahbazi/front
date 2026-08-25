/**
 * Resolve image URLs for the storefront.
 * Absolute / data → as-is (except mis-hosted /covers|/banners|/stores on API)
 * Arvan S3/API hosts → same-origin /media (Vercel proxy)
 * /media/... → site origin (never Arvan TLS from the browser)
 * /covers|/banners|/stores → same origin (Vercel static)
 */
import { isBrowserDeadHost, toSameOriginMediaUrl } from './siteProxy';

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

/** Stale static files (wrong year) → cache-busted replacements. */
const STATIC_COVER_REWRITES = {
  '/covers/ps-ea-fc-27.jpg': '/covers/ps-ea-fc-27-v2.webp',
  '/covers/ps-ea-fc-27.webp': '/covers/ps-ea-fc-27-v2.webp',
};

function siteStaticPath(pathname) {
  return SITE_STATIC.some((prefix) => pathname.startsWith(prefix))
    ? pathname
    : null;
}

function rewriteStaticCover(path) {
  return STATIC_COVER_REWRITES[path] || path;
}

/** Prefer WebP for local banners/covers/stores when API still points at legacy .png/.jpg */
export function optimizeStaticImagePath(path) {
  if (!path) return path;
  const p = rewriteStaticCover(String(path));
  if (
    !p.startsWith('/banners/') &&
    !p.startsWith('/covers/') &&
    !p.startsWith('/stores/')
  ) {
    return p;
  }
  if (/\.webp$/i.test(p)) return p;
  if (/\.(png|jpe?g)$/i.test(p)) {
    return rewriteStaticCover(p.replace(/\.(png|jpe?g)$/i, '.webp'));
  }
  return p;
}

/** Guess static cover path from game id — used for early LCP preload on /game/:id. */
export function guessGameCoverPath(gameId) {
  const id = String(gameId || '')
    .trim()
    .toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) return '';
  return rewriteStaticCover(`/covers/${id}.webp`);
}

/** PNG sibling when a /stores/*.webp favicon 404s. */
export function storePngFallback(path) {
  const p = String(path || '');
  if (!p.startsWith('/stores/') || !/\.webp$/i.test(p)) return '';
  return p.replace(/\.webp$/i, '.png');
}

export function jpegFallbackPath(path) {
  if (!path) return '';
  const p = String(path);
  if (!p.startsWith('/banners/') || !/\.webp$/i.test(p)) return '';
  return p.replace(/\.webp$/i, '.jpg');
}

/** Responsive srcset for homepage banners displayed ~756–1120 CSS px wide. */
export function bannerSrcSet(path) {
  const url = optimizeStaticImagePath(path);
  if (!url || !url.startsWith('/banners/') || !/\.webp$/i.test(url)) return '';
  const mid = url.replace(/\.webp$/i, '-800.webp');
  return `${mid} 800w, ${url} 1120w`;
}

/**
 * Prefer the *-800.webp sibling for blog list/guide tiles (API generates these).
 * Absolute /media/blog/… and same-origin rewrite URLs are supported.
 */
export function blogCardCoverUrl(resolvedUrl) {
  const u = (resolvedUrl || '').trim();
  if (!u || /-800\.webp(?:$|\?)/i.test(u)) return u;
  const marker = '/media/blog/';
  const idx = u.indexOf(marker);
  if (idx < 0) return u;
  if (!/\.webp(?:$|\?)/i.test(u)) return u;
  return u.replace(/\.webp(?=$|\?)/i, '-800.webp');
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
      if (staticPath) return optimizeStaticImagePath(staticPath);
      const proxied = toSameOriginMediaUrl(href);
      if (proxied !== href) {
        // #region agent log
        fetch('http://127.0.0.1:7640/ingest/89c02922-2cd3-484b-a984-db19aef3106b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'70cede'},body:JSON.stringify({sessionId:'70cede',runId:'post-fix',hypothesisId:'B',location:'media.js:resolveMediaUrl',message:'rewrote arvan media to /media',data:{fromHost:u.host,to:String(proxied).slice(0,80)},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
        return proxied;
      }
      return href;
    } catch {
      return p;
    }
  }

  const normalized = p.startsWith('/') ? p : `/${p}`;
  if (siteStaticPath(normalized)) return optimizeStaticImagePath(normalized);

  if (normalized.startsWith('/media/')) {
    if (MEDIA_CDN) {
      try {
        if (!isBrowserDeadHost(new URL(MEDIA_CDN).host)) {
          return `${MEDIA_CDN}${normalized.replace(/^\/media/, '')}`;
        }
      } catch {
        /* ignore malformed CDN */
      }
    }
    const origin = apiOrigin();
    try {
      if (origin && isBrowserDeadHost(new URL(origin).host)) return normalized;
    } catch {
      /* keep origin prefix */
    }
    return origin ? `${origin}${normalized}` : normalized;
  }
  return normalized;
}
