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

const SITE_STATIC = ['/covers/', '/banners/', '/stores/', '/blog-media/'];

/** First buying-guide tile on /blog — prerender + React preload this 400w file. */
export const BLOG_LCP_COVER = '/covers/ps-ea-fc-27-v2-400.webp';
export const BLOG_TILE_SIZES = '(max-width: 899px) 50vw, 25vw';
export const BLOG_HERO_SIZES = '(max-width: 860px) 100vw, 756px';

/** Stale static files (wrong year) → cache-busted replacements. */
const STATIC_COVER_REWRITES = {
  '/covers/ps-ea-fc-27.jpg': '/covers/ps-ea-fc-27-v2.webp',
  '/covers/ps-ea-fc-27.webp': '/covers/ps-ea-fc-27-v2.webp',
  '/covers/ps-gta6.png': '/covers/ps-gta6-v2.webp',
  '/covers/ps-gta6.jpg': '/covers/ps-gta6-v2.webp',
  '/covers/ps-gta6.webp': '/covers/ps-gta6-v2.webp',
  '/media/blog-media/gta6-netflix-cover.jpg': '/banners/gta6-netflix-cover.webp',
  '/blog-media/gta6-netflix-cover.jpg': '/banners/gta6-netflix-cover.webp',
  '/blog-media/gta6-leaks-lucia-jason.jpg': '/blog-media/gta6-leaks-lucia-jason.webp',
  '/media/blog-media/gta6-leaks-lucia-jason.jpg':
    '/blog-media/gta6-leaks-lucia-jason.webp',
  '/blog-media/gta6-cyberleek-cover.jpg': '/blog-media/gta6-cyberleek-cover.webp',
  '/media/blog-media/gta6-cyberleek-cover.jpg':
    '/blog-media/gta6-cyberleek-cover.webp',
};

function siteStaticPath(pathname) {
  return SITE_STATIC.some((prefix) => pathname.startsWith(prefix))
    ? pathname
    : null;
}

function rewriteStaticCover(path) {
  return STATIC_COVER_REWRITES[path] || path;
}

/** Prefer WebP for local banners/covers/stores/blog-media when API still points at legacy .png/.jpg */
export function optimizeStaticImagePath(path) {
  if (!path) return path;
  const p = rewriteStaticCover(String(path));
  if (
    !p.startsWith('/banners/') &&
    !p.startsWith('/covers/') &&
    !p.startsWith('/stores/') &&
    !p.startsWith('/blog-media/')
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

/** Game-card srcset: 400w sibling + original (typically 600w). */
export const GAME_CARD_SIZES =
  '(max-width: 639px) 50vw, (max-width: 959px) 33vw, 25vw';

function to400Webp(url) {
  return String(url).replace(/\.webp(?=$|\?)/i, '-400.webp');
}

export function coverSrcSet(path) {
  const url = String(optimizeStaticImagePath(path) || '');
  if (!url || !/\.webp(?:$|\?)/i.test(url) || /-400\.webp(?:$|\?)/i.test(url)) {
    return '';
  }
  if (!url.includes('/media/covers/')) return '';
  return `${to400Webp(url)} 400w, ${url} 600w`;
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

/** List/guide tiles: 400w sibling for static covers and durable S3 covers. */
export function tileCoverUrl(resolvedUrl) {
  const u = (resolvedUrl || '').trim();
  if (!u || /-400\.webp(?:$|\?)/i.test(u)) return u;
  const path = u.replace(/^https?:\/\/[^/]+/i, '');
  if (
    /\.webp(?:$|\?)/i.test(u) &&
    (path.startsWith('/covers/') ||
      path.startsWith('/blog-media/') ||
      path.includes('/media/covers/'))
  ) {
    return to400Webp(u);
  }
  return blogCardCoverUrl(u);
}

export function blogCoverSrcSet(path) {
  const url = String(optimizeStaticImagePath(path) || '');
  const banner = bannerSrcSet(url);
  if (banner) return banner;
  if (
    url &&
    /\.webp(?:$|\?)/i.test(url) &&
    !/-400\.webp(?:$|\?)/i.test(url) &&
    (url.startsWith('/covers/') || url.startsWith('/blog-media/'))
  ) {
    const largeW = url.startsWith('/blog-media/') ? 800 : 900;
    return `${to400Webp(url)} 400w, ${url} ${largeW}w`;
  }
  return coverSrcSet(url);
}

/**
 * Guide/card tiles only — never advertise the full cover in srcset.
 * A 900w candidate steals LCP on /blog after hydrate (DPR×sizes → full WebP).
 */
export function blogTileSrcSet(path) {
  const url = String(optimizeStaticImagePath(path) || '');
  if (!url || !/\.webp(?:$|\?)/i.test(url)) return '';
  if (/-400\.webp(?:$|\?)/i.test(url)) return `${url} 400w`;
  if (/-800\.webp(?:$|\?)/i.test(url)) return `${url} 800w`;
  const pathOnly = url.replace(/^https?:\/\/[^/]+/i, '');
  if (
    pathOnly.startsWith('/covers/') ||
    pathOnly.startsWith('/blog-media/') ||
    pathOnly.includes('/media/covers/')
  ) {
    return `${to400Webp(url)} 400w`;
  }
  const card = blogCardCoverUrl(url);
  if (card !== url) return `${card} 800w`;
  return '';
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
      const rewritten = rewriteStaticCover(u.pathname);
      if (rewritten !== u.pathname) return optimizeStaticImagePath(rewritten);
      const staticPath = siteStaticPath(u.pathname);
      // API (or any host) wrongly hosting front-static paths → load from site
      if (staticPath) return optimizeStaticImagePath(staticPath);
      const proxied = toSameOriginMediaUrl(href);
      if (proxied !== href) {
        return proxied;
      }
      return href;
    } catch {
      return p;
    }
  }

  const normalized = rewriteStaticCover(p.startsWith('/') ? p : `/${p}`);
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
