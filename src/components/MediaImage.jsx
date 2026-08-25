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
  // If a cover .webp 404s, fall back to jpg then png (legacy static files).
  const [coverFallback, setCoverFallback] = useState('');

  useEffect(() => {
    setFailedWebp(false);
    setCoverFallback('');
    // #region agent log
    try {
      const u = url ? new URL(url, typeof window !== 'undefined' ? window.location.origin : 'https://coremega.ir') : null;
      fetch('http://127.0.0.1:7640/ingest/89c02922-2cd3-484b-a984-db19aef3106b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'70cede'},body:JSON.stringify({sessionId:'70cede',runId:'perf-repro',hypothesisId:'B',location:'MediaImage.jsx:mount',message:'cover src',data:{host:u?u.host:'',path:(u&&u.pathname||'').slice(0,80),isS3:Boolean(u&&/arvanstorage|s3/i.test(u.host)),isArvanApi:Boolean(u&&/arvancaas/i.test(u.host))},timestamp:Date.now()})}).catch(()=>{});
    } catch { /* ignore */ }
    // #endregion
  }, [url]);

  if (!url) return null;

  const loading = priority ? 'eager' : 'lazy';
  const decoding = priority ? 'sync' : 'async';
  const fetchPriority = priority ? 'high' : 'low';
  const isBanner = url.startsWith('/banners/');
  const isCover = url.startsWith('/covers/');
  const bannerSizes =
    sizes || (isBanner ? '(max-width: 860px) 100vw, 1120px' : sizes);
  const webpSrcSet = !failedWebp && !coverFallback ? bannerSrcSet(url) : '';

  const handleWebpError = (event) => {
    // #region agent log
    fetch('http://127.0.0.1:7640/ingest/89c02922-2cd3-484b-a984-db19aef3106b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'70cede'},body:JSON.stringify({sessionId:'70cede',runId:'perf-repro',hypothesisId:'B',location:'MediaImage.jsx:onError',message:'cover error',data:{src:(coverFallback||url||'').slice(0,120),failedWebp,coverFallback:coverFallback.slice(0,80)},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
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
    />
  );
}
