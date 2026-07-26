import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageview } from '../utils/analytics';

/** Fires GA4 page_view on SPA navigations when gtag is loaded. */
export default function AnalyticsRouteTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageview(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  return null;
}
