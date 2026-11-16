/**
 * Microsoft Clarity (session replay) — production only.
 *
 * Why not a bare snippet in index.html:
 * 1. Localhost / Vercel preview CSS is not fetchable by Clarity-Bot → unstyled replays.
 * 2. Our Vite build loads CSS as media="print" then flips to "all" onload. Clarity
 *    records the link attributes; if media stays "print", replay looks broken.
 * 3. Absolute stylesheet hrefs make Clarity cache the public production URLs.
 *
 * Cookies / consent:
 * Clarity stitches SPA route changes into one session only when analytics cookies
 * are allowed (`_clck` / `_clsk`). With analytics_Storage denied, every React Router
 * URL change becomes a new session — that broke landing → blog journeys.
 * We grant analytics_Storage and keep ad_Storage denied (no MUID / Ads).
 * Lab audits (Lighthouse / PSI) skip the tag entirely via isLabAuditBrowser.
 *
 * Env: VITE_CLARITY_PROJECT_ID (optional). Default is the production project id —
 * .env.production is gitignored, so Vercel builds need this baked-in fallback.
 * Still gated to coremega.ir hosts only.
 */

import { isMarkedInternal } from './analytics';
import { isLabAuditBrowser } from './labAudit';

export { isLabAuditBrowser } from './labAudit';

const PROD_HOSTS = new Set(['coremega.ir', 'www.coremega.ir']);
/** Public Clarity project id (same as dashboard snippet; not a secret). */
const DEFAULT_PROJECT_ID = 'z2xgf5x96w';

export function clarityProjectId() {
  return String(import.meta.env.VITE_CLARITY_PROJECT_ID || '').trim() || DEFAULT_PROJECT_ID;
}

export function isClarityHost(hostname) {
  const host = String(hostname || '')
    .trim()
    .toLowerCase()
    .replace(/\.$/, '');
  return PROD_HOSTS.has(host);
}

export function shouldInitClarity({
  projectId = clarityProjectId(),
  hostname = typeof window !== 'undefined' ? window.location.hostname : '',
  internal = typeof window !== 'undefined' ? isMarkedInternal() : false,
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
  webdriver = typeof navigator !== 'undefined' ? Boolean(navigator.webdriver) : false,
} = {}) {
  if (!projectId) return false;
  if (internal) return false;
  if (!isClarityHost(hostname)) return false;
  if (isLabAuditBrowser(userAgent, webdriver)) return false;
  return true;
}

/** Make stylesheet links replay-safe before Clarity starts recording. */
export function prepareStylesForClarity(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc || !doc.querySelectorAll) return [];
  const base =
    (typeof window !== 'undefined' && window.location && window.location.href) ||
    doc.baseURI ||
    '';
  const touched = [];
  const links = doc.querySelectorAll('link[rel="stylesheet"], link[rel="preload"][as="style"]');
  links.forEach((link) => {
    const hrefAttr = link.getAttribute('href');
    if (!hrefAttr) return;
    let abs = hrefAttr;
    try {
      abs = new URL(hrefAttr, base).href;
    } catch {
      /* keep relative */
    }
    if (abs && abs !== hrefAttr) {
      link.setAttribute('href', abs);
    }
    const media = String(link.getAttribute('media') || 'all')
      .trim()
      .toLowerCase();
    // Async-CSS pattern: media=print until onload. Clarity must see screen media.
    if (!media || media === 'print') {
      link.setAttribute('media', 'all');
    }
    link.removeAttribute('onload');
    touched.push(abs || hrefAttr);
  });
  return touched;
}

function stylesheetReady(link) {
  try {
    if (link.sheet) return true;
  } catch {
    // Cross-origin sheet access can throw; treat as loaded.
    return true;
  }
  return false;
}

export function waitForStylesheets(
  doc = typeof document !== 'undefined' ? document : null,
  timeoutMs = 5000,
) {
  if (!doc || !doc.querySelectorAll) return Promise.resolve();
  const links = [...doc.querySelectorAll('link[rel="stylesheet"]')];
  if (!links.length) return Promise.resolve();

  const ready = Promise.all(
    links.map(
      (link) =>
        new Promise((resolve) => {
          if (stylesheetReady(link)) {
            resolve();
            return;
          }
          const done = () => resolve();
          link.addEventListener('load', done, { once: true });
          link.addEventListener('error', done, { once: true });
        }),
    ),
  );

  return Promise.race([
    ready,
    new Promise((resolve) => {
      setTimeout(resolve, timeoutMs);
    }),
  ]);
}

/**
 * Queue Consent V2 before the tag runs (keys are case-sensitive).
 * analytics granted → first-party session cookies so SPA navigations stay one session.
 * ad denied → no Microsoft Ads / MUID third-party cookie.
 */
export function queueClarityConsent(clarityFn = typeof window !== 'undefined' ? window.clarity : null) {
  if (typeof clarityFn !== 'function') return false;
  clarityFn('consentv2', {
    ad_Storage: 'denied',
    analytics_Storage: 'granted',
  });
  // Legacy grant — older Clarity builds still honor this before cookies land.
  clarityFn('consent', true);
  return true;
}

function injectClarityTag(projectId) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__cmClarityReady) return;
  window.__cmClarityReady = true;

  /* Official Clarity bootstrap (project id injected). */
  (function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    // Grant analytics cookies before the remote tag executes — SPA session continuity.
    queueClarityConsent(c[a]);
    t = l.createElement(r);
    t.async = 1;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    if (y && y.parentNode) {
      y.parentNode.insertBefore(t, y);
    } else {
      (l.head || l.documentElement).appendChild(t);
    }
  })(window, document, 'clarity', 'script', projectId);
}

/**
 * Start Clarity after first paint + stylesheets are screen-ready.
 * Safe to call multiple times; no-ops off production / without project id.
 */
export async function initClarity(options = {}) {
  if (typeof window === 'undefined') return false;
  if (!shouldInitClarity(options)) return false;
  if (window.__cmClarityReady) return true;

  const projectId = options.projectId || clarityProjectId();
  const doc = options.document || document;

  try {
    await waitForStylesheets(doc, options.styleTimeoutMs ?? 5000);
  } catch {
    /* still start — better partial CSS than no session data */
  }
  prepareStylesForClarity(doc);
  injectClarityTag(projectId);
  return true;
}
