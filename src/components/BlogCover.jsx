import { useEffect, useState } from 'react';
import { blogCardCoverUrl, resolveMediaUrl } from '../utils/media';

/** Storefront brand mark — used when a blog has no crawlable cover. */
export const BLOG_COVER_FALLBACK = '/logo.webp';

const VARIANT = {
  // Blog index cards ~400×225 CSS px
  card: {
    width: 800,
    height: 450,
    sizes: '(max-width: 520px) 100vw, (max-width: 900px) 50vw, 400px',
    preferCard: true,
  },
  // Horizontal guide belt tiles
  guide: {
    width: 480,
    height: 340,
    sizes: '(max-width: 700px) 70vw, 280px',
    preferCard: true,
  },
  // Featured news hero
  hero: {
    width: 1200,
    height: 675,
    sizes: '(max-width: 860px) 100vw, 756px',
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
 * Card/guide variants prefer /media/blog/*-800.webp when available.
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
    dims.preferCard && resolved ? blogCardCoverUrl(resolved) : resolved;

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
      alt={alt}
      className={`blog-cover-img ${useFallback ? 'blog-cover-fallback' : ''} ${className}`.trim()}
      width={useFallback ? 308 : dims.width}
      height={useFallback ? 219 : dims.height}
      sizes={dims.sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'low'}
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
