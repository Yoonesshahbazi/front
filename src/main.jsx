import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import './ui-kit.css';
import App from './App.jsx';
import { installPersianNumberDisplay } from './utils/digits';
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

// Patch Number/Date immediately; DOM walker waits for idle to cut main-thread work.
installPersianNumberDisplay(null);
const startDigitObserver = () => installPersianNumberDisplay(document.body);
if (typeof window !== 'undefined') {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(startDigitObserver, { timeout: 2500 });
  } else {
    setTimeout(startDigitObserver, 1);
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
