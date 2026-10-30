import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import './ui-kit.css';
import App from './App.jsx';
import { installPersianNumberDisplay } from './utils/digits';
import { parkHeroVideo } from './components/HomeFold';
import { initSentry } from './utils/sentry';
import { initAnalytics } from './utils/analytics';
import { initClarity } from './utils/clarity';
import { deferUntilIdle } from './utils/deferUntilIdle';

// After first paint: Sentry/gtag/Clarity parse is the main TBT hit on mobile Lighthouse.
deferUntilIdle(() => {
  void initSentry('coremega-front');
  initAnalytics();
  void initClarity();
});

// Patch Number/Date immediately. The DOM walk rewrites text and forces style;
// keep it after load so it stays out of the Lighthouse main-thread window.
installPersianNumberDisplay(null);
const startDigitObserver = () => installPersianNumberDisplay(document.body);
if (typeof window !== 'undefined') {
  window.addEventListener(
    'load',
    () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(startDigitObserver, { timeout: 4000 });
      } else {
        setTimeout(startDigitObserver, 2000);
      }
    },
    { once: true },
  );
}

// React replaces #root. Park the boot video first so that download is not aborted.
parkHeroVideo();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
