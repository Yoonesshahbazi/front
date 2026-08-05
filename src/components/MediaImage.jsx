import { useEffect, useState } from 'react';
import {
  bannerSrcSet,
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
}) {
  const url = resolveMediaUrl(src);
  const jpg = jpegFallbackPath(url);
  const [failedWebp, setFailedWebp] = useState(false);

  useEffect(() => {
    setFailedWebp(false);
  }, [url]);

  if (!url) return null;

  const loading = priority ? 'eager' : 'lazy';
  const decoding = priority ? 'sync' : 'async';
  const fetchPriority = priority ? 'high' : 'low';
  const isBanner = url.startsWith('/banners/');
  const bannerSizes =
    sizes || (isBanner ? '(max-width: 860px) 100vw, 1120px' : sizes);
  const webpSrcSet = !failedWebp ? bannerSrcSet(url) : '';

  const handleWebpError = (event) => {
    if (jpg && !failedWebp) {
      setFailedWebp(true);
      return;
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
        />
      </picture>
    );
  }

  return (
    <img
      src={failedWebp && jpg ? jpg : url}
      srcSet={!failedWebp && webpSrcSet ? webpSrcSet : undefined}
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
    />
  );
}
