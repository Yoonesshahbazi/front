import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './index.css';
import './ui-kit.css';
import App from './App.jsx';
import { installPersianNumberDisplay } from './utils/digits';
import { initSentry } from './utils/sentry';
import { initAnalytics } from './utils/analytics';

initSentry('coremega-front');
initAnalytics();
installPersianNumberDisplay();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);
