import { useState } from 'react';
import { resolveMediaUrl } from '../utils/media';

/** Storefront brand mark — used when a blog has no crawlable cover. */
export const BLOG_COVER_FALLBACK = '/logo.png';

/**
 * Blog cover image. Falls back to Coremega logo when missing or broken.
 */
export default function BlogCover({ src, alt = '', className = '', priority = false }) {
  const resolved = resolveMediaUrl(src);
  const [failed, setFailed] = useState(false);
  const useFallback = !resolved || failed;
  const url = useFallback ? BLOG_COVER_FALLBACK : resolved;

  return (
    <img
      src={url}
      alt={alt}
      className={`blog-cover-img ${useFallback ? 'blog-cover-fallback' : ''} ${className}`.trim()}
      width={useFallback ? 308 : 1200}
      height={useFallback ? 219 : 675}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'low'}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!useFallback) setFailed(true);
      }}
    />
  );
}
