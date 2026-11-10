import { useEffect, useState } from 'react';
import {
  BLOG_HERO_SIZES,
  BLOG_TILE_SIZES,
  blogCoverSrcSet,
  blogTileSrcSet,
  resolveMediaUrl,
  tileCoverUrl,
} from '../utils/media';

/** Storefront brand mark — used when a blog has no crawlable cover. */
export const BLOG_COVER_FALLBACK = '/logo.webp?v=5';

const VARIANT = {
  // Blog index cards ~50vw phone / 25vw desktop
  card: {
    width: 400,
    height: 225,
    sizes: BLOG_TILE_SIZES,
    preferCard: true,
  },
  // Horizontal guide belt tiles (2-up phone, 4-up desktop)
  guide: {
    width: 400,
    height: 500,
    sizes: BLOG_TILE_SIZES,
    preferCard: true,
  },
  // Featured news hero
  hero: {
    width: 1200,
    height: 675,
    sizes: BLOG_HERO_SIZES,
    preferCard: false,
  },
  // Post detail
  detail: {
    width: 1200,
    height: 675,
    sizes: '(max-width: 860px) 100vw, 900px',
    preferCard: false,
  },
};

/**
 * Blog cover image. Falls back to Coremega logo when missing or broken.
 * Card/guide variants prefer 400w tiles (static /covers /blog-media /media/covers)
 * or *-800.webp for durable /media/blog/ covers.
 */
export default function BlogCover({
  src,
  alt = '',
  className = '',
  priority = false,
  variant = 'card',
}) {
  const resolved = resolveMediaUrl(src);
  const dims = VARIANT[variant] || VARIANT.card;
  const preferred =
    dims.preferCard && resolved ? tileCoverUrl(resolved) : resolved;
  // Guide/card: 400w (or 800w durable) only — full covers inflate LCP on /blog.
  const srcSet = resolved
    ? dims.preferCard
      ? blogTileSrcSet(resolved)
      : blogCoverSrcSet(resolved)
    : '';

  const [failedPreferred, setFailedPreferred] = useState(false);
  const [failedFull, setFailedFull] = useState(false);

  useEffect(() => {
    setFailedPreferred(false);
    setFailedFull(false);
  }, [resolved]);

  const useFallback = !resolved || failedFull;
  const url = useFallback
    ? BLOG_COVER_FALLBACK
    : failedPreferred || preferred === resolved
      ? resolved
      : preferred;

  return (
    <img
      src={url}
      srcSet={useFallback || failedPreferred ? undefined : srcSet || undefined}
      alt={alt}
      className={`blog-cover-img ${useFallback ? 'blog-cover-fallback' : ''} ${className}`.trim()}
      width={useFallback ? 308 : dims.width}
      height={useFallback ? 219 : dims.height}
      sizes={dims.sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      referrerPolicy="no-referrer"
      onError={() => {
        if (useFallback) return;
        if (url === preferred && preferred !== resolved) {
          setFailedPreferred(true);
          return;
        }
        setFailedFull(true);
      }}
    />
  );
}
