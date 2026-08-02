import { useEffect, useState } from 'react';
import { jpegFallbackPath, resolveMediaUrl } from '../utils/media';

/**
 * Optimized img for covers/banners — lazy by default, LCP-friendly when priority.
 * Local /banners/* use <picture> with WebP + JPEG fallback.
 * If the preferred source fails to decode (common on some mobile networks /
 * WebViews), fall back to the JPEG sibling instead of a broken icon.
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
  const usePicture = Boolean(jpg) && !failedWebp;
  const imgSrc = failedWebp && jpg ? jpg : jpg || url;

  const handleError = (event) => {
    if (jpg && !failedWebp) {
      setFailedWebp(true);
      return;
    }
    onError?.(event);
  };

  const img = (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      width={width}
      height={height}
      sizes={sizes}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={handleError}
    />
  );

  if (usePicture) {
    return (
      <picture>
        <source srcSet={url} type="image/webp" sizes={sizes} />
        {img}
      </picture>
    );
  }

  return img;
}
