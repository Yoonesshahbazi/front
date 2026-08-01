import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** On every route change, jump the viewport to the page head (not the previous scroll). */
export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // Prevent the browser from re-applying the previous page's scroll.
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    // Keep in-page anchors (e.g. #faq) — only reset for normal navigations.
    if (hash) return;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, search, hash]);

  return null;
}
