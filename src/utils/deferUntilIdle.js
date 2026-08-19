/**
 * Run after first paint / idle so hydration is not competing with Sentry/gtag.
 * Falls back to setTimeout when requestIdleCallback is missing (Safari, tests).
 */
export function deferUntilIdle(fn, timeoutMs = 4000) {
  if (typeof window === 'undefined' || typeof fn !== 'function') {
    return () => {};
  }

  let idleId = 0;
  let safetyId = 0;
  let cancelled = false;
  let ran = false;
  let listeningLoad = false;

  const run = () => {
    if (cancelled || ran) return;
    ran = true;
    fn();
  };

  const armIdle = () => {
    if (cancelled || ran) return;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(run, { timeout: timeoutMs });
      return;
    }
    safetyId = window.setTimeout(run, Math.min(1200, timeoutMs));
  };

  if (document.readyState === 'complete') {
    armIdle();
  } else {
    listeningLoad = true;
    window.addEventListener('load', armIdle, { once: true });
    safetyId = window.setTimeout(armIdle, timeoutMs);
  }

  return () => {
    cancelled = true;
    if (idleId && typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(idleId);
    }
    if (safetyId) window.clearTimeout(safetyId);
    if (listeningLoad) window.removeEventListener('load', armIdle);
  };
}
