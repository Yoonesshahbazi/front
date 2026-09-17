import { useEffect, useState } from 'react';
import {
  bannerSrcSet,
  coverSrcSet,
  jpegFallbackPath,
  resolveMediaUrl,
} from '../utils/media';

/**
 * Optimized img for covers/banners — lazy by default, LCP-friendly when priority.
 * Local /banners/* use <picture> with WebP (+ optional 800w) and JPEG fallback.
 */
export default function MediaImage({
  src,
  alt = '',
  className = '',
  width,
  height,
  sizes,
  priority = false,
  onError,
  onLoad,
}) {
  const url = resolveMediaUrl(src);
  const jpg = jpegFallbackPath(url);
  const [failedWebp, setFailedWebp] = useState(false);
  // If a cover .webp 404s, fall back to jpg then png (legacy static files).
  const [coverFallback, setCoverFallback] = useState('');

  useEffect(() => {
    setFailedWebp(false);
    setCoverFallback('');
  }, [url]);

  if (!url) return null;

  const loading = priority ? 'eager' : 'lazy';
  const decoding = priority ? 'sync' : 'async';
  const fetchPriority = priority ? 'high' : undefined;
  const isBanner = url.startsWith('/banners/');
  const isCover = url.startsWith('/covers/');
  const bannerSizes =
    sizes || (isBanner ? '(max-width: 860px) 100vw, 1120px' : sizes);
  const webpSrcSet = !failedWebp && !coverFallback
    ? bannerSrcSet(url) || coverSrcSet(url)
    : '';

  const handleWebpError = (event) => {
    if (jpg && !failedWebp) {
      setFailedWebp(true);
      return;
    }
    if (isCover && /\.webp$/i.test(url)) {
      if (!coverFallback) {
        setCoverFallback(url.replace(/\.webp$/i, '.jpg'));
        return;
      }
      if (coverFallback.endsWith('.jpg')) {
        setCoverFallback(url.replace(/\.webp$/i, '.png'));
        return;
      }
    }
    onError?.(event);
  };

  // Banner with jpeg sibling: picture so LCP can pick WebP with sizes/srcset.
  if (isBanner && jpg && !failedWebp) {
    return (
      <picture>
        <source
          srcSet={webpSrcSet || url}
          type="image/webp"
          sizes={bannerSizes}
        />
        <img
          src={jpg}
          alt={alt}
          className={className}
          width={width}
          height={height}
          sizes={bannerSizes}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={onError}
          onLoad={onLoad}
        />
      </picture>
    );
  }

  return (
    <img
      src={coverFallback || (failedWebp && jpg ? jpg : url)}
      srcSet={!failedWebp && !coverFallback && webpSrcSet ? webpSrcSet : undefined}
      alt={alt}
      className={className}
      width={width}
      height={height}
      sizes={bannerSizes}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={handleWebpError}
      onLoad={onLoad}
    />
  );
}
