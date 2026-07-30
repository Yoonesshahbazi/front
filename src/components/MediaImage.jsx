import { jpegFallbackPath, resolveMediaUrl } from '../utils/media';

/**
 * Optimized img for covers/banners — lazy by default, LCP-friendly when priority.
 * Local /banners/* use <picture> with WebP + JPEG fallback.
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
  if (!url) return null;

  const jpg = jpegFallbackPath(url);
  const loading = priority ? 'eager' : 'lazy';
  const decoding = priority ? 'sync' : 'async';
  const fetchPriority = priority ? 'high' : 'low';

  const img = (
    <img
      src={jpg || url}
      alt={alt}
      className={className}
      width={width}
      height={height}
      sizes={sizes}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={onError}
    />
  );

  if (jpg) {
    return (
      <picture>
        <source srcSet={url} type="image/webp" sizes={sizes} />
        {img}
      </picture>
    );
  }

  return img;
}
