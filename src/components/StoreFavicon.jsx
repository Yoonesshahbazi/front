import { useEffect, useState } from 'react';
import { resolveMediaUrl, storePngFallback } from '../utils/media';

/**
 * Tiny store logo (CSS ~20–22px). Prefers /stores/*.webp with PNG fallback.
 */
export default function StoreFavicon({
  src,
  alt = '',
  className = 'store-favicon',
  width = 22,
  height = 22,
  loading = 'lazy',
}) {
  const resolved = resolveMediaUrl(src);
  const [url, setUrl] = useState(resolved);

  useEffect(() => {
    setUrl(resolved);
  }, [resolved]);

  if (!url) return null;

  return (
    <img
      src={url}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => {
        const png = storePngFallback(url);
        if (png && png !== url) {
          setUrl(png);
          return;
        }
        setUrl('');
      }}
    />
  );
}
