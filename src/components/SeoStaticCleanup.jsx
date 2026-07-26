import { useEffect } from 'react';

/**
 * Prerender injects #seo-static for crawlers; hide after React hydrates
 * so users don't see duplicate content.
 */
export default function SeoStaticCleanup() {
  useEffect(() => {
    const el = document.getElementById('seo-static');
    if (el) el.setAttribute('hidden', '');
  }, []);
  return null;
}
