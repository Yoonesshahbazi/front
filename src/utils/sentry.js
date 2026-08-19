let started = false;

/**
 * Load Sentry only when a DSN is configured — keeps the home bundle free of the SDK.
 * Tracing is off: browserTracingIntegration is a long main-thread task on mobile.
 */
export async function initSentry(appName = 'coremega-front', { loadSdk } = {}) {
  if (started) return;
  started = true;
  const dsn = String(import.meta.env.VITE_SENTRY_DSN || '').trim();
  if (!dsn) return;

  const Sentry = loadSdk ? await loadSdk() : await import('@sentry/react');
  Sentry.init({
    dsn,
    enabled: true,
    environment: import.meta.env.MODE || 'production',
    tracesSampleRate: 0,
    sendDefaultPii: false,
    initialScope: { tags: { app: appName } },
  });
}
