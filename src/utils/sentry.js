let started = false;

/**
 * Load Sentry only when a DSN is configured — keeps the home bundle free of the SDK.
 */
export async function initSentry(appName = 'coremega-front') {
  if (started) return;
  started = true;
  const dsn = String(import.meta.env.VITE_SENTRY_DSN || '').trim();
  if (!dsn) return;

  const Sentry = await import('@sentry/react');
  Sentry.init({
    dsn,
    enabled: true,
    environment: import.meta.env.MODE || 'production',
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: Number(import.meta.env.VITE_SENTRY_TRACES_SAMPLE_RATE || 0.05),
    sendDefaultPii: false,
    initialScope: { tags: { app: appName } },
  });
}
