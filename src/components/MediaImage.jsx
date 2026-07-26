import { resolveMediaUrl } from '../utils/media';

/**
 * Optimized img for covers/banners — lazy by default, LCP-friendly when priority.
 * no-referrer helps Steam/IGN CDNs that block hotlinks with a site referrer.
 */
export default function MediaImage({
  src,
  alt = '',
  className = '',
  width,
  height,
  priority = false,
  onError,
}) {
  const url = resolveMediaUrl(src);
  if (!url) return null;

  return (
    <img
      src={url}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'low'}
      referrerPolicy="no-referrer"
      onError={onError}
    />
  );
}
