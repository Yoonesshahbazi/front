/**
 * @vitest-environment node
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  isClarityHost,
  isLabAuditBrowser,
  prepareStylesForClarity,
  queueClarityConsent,
  shouldInitClarity,
  initClarity,
} from './clarity';

function makeLink({ href, media = 'print', onload = true }) {
  const attrs = new Map();
  attrs.set('href', href);
  attrs.set('media', media);
  if (onload) attrs.set('onload', "this.media='all'");
  return {
    rel: 'stylesheet',
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    setAttribute: (k, v) => attrs.set(k, v),
    removeAttribute: (k) => attrs.delete(k),
    sheet: null,
    addEventListener: () => {},
  };
}

describe('clarity helpers', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete globalThis.window;
    delete globalThis.document;
  });

  it('allows only coremega production hosts', () => {
    expect(isClarityHost('coremega.ir')).toBe(true);
    expect(isClarityHost('www.coremega.ir')).toBe(true);
    expect(isClarityHost('localhost')).toBe(false);
    expect(isClarityHost('127.0.0.1')).toBe(false);
    expect(isClarityHost('coremega-front.vercel.app')).toBe(false);
  });

  it('detects Lighthouse / PageSpeed lab user agents', () => {
    expect(isLabAuditBrowser('Mozilla/5.0 Chrome-Lighthouse')).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 (compatible; PageSpeed Insights)')).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 PTST/1.0')).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 (Macintosh) Chrome/120.0.0.0')).toBe(false);
  });

  it('skips when project id missing, internal, non-prod host, or lab audit', () => {
    expect(shouldInitClarity({ projectId: '', hostname: 'coremega.ir' })).toBe(false);
    expect(
      shouldInitClarity({
        projectId: 'z2xgf5x96w',
        hostname: 'localhost',
        internal: false,
      }),
    ).toBe(false);
    expect(
      shouldInitClarity({
        projectId: 'z2xgf5x96w',
        hostname: 'coremega.ir',
        internal: true,
      }),
    ).toBe(false);
    expect(
      shouldInitClarity({
        projectId: 'z2xgf5x96w',
        hostname: 'coremega.ir',
        internal: false,
        userAgent: 'Mozilla/5.0 Chrome-Lighthouse',
      }),
    ).toBe(false);
    expect(
      shouldInitClarity({
        projectId: 'z2xgf5x96w',
        hostname: 'coremega.ir',
        internal: false,
        userAgent: 'Mozilla/5.0 Chrome/120.0.0.0',
      }),
    ).toBe(true);
  });

  it('queues consentv2 with analytics granted for SPA session continuity', () => {
    const calls = [];
    const clarity = (...args) => calls.push(args);
    expect(queueClarityConsent(clarity)).toBe(true);
    expect(calls).toEqual([
      [
        'consentv2',
        {
          ad_Storage: 'denied',
          analytics_Storage: 'granted',
        },
      ],
      ['consent', true],
    ]);
    expect(queueClarityConsent(null)).toBe(false);
  });

  it('rewrites stylesheet links to absolute href + media=all for replay', () => {
    const link = makeLink({ href: '/assets/index-abc.css', media: 'print' });
    const doc = {
      baseURI: 'https://coremega.ir/',
      querySelectorAll: (sel) =>
        String(sel).includes('stylesheet') || String(sel).includes('as="style"') ? [link] : [],
    };
    vi.stubGlobal('window', { location: { href: 'https://coremega.ir/search' } });

    const touched = prepareStylesForClarity(doc);
    expect(touched).toEqual(['https://coremega.ir/assets/index-abc.css']);
    expect(link.getAttribute('media')).toBe('all');
    expect(link.getAttribute('onload')).toBeNull();
    expect(link.getAttribute('href')).toBe('https://coremega.ir/assets/index-abc.css');
  });

  it('initClarity no-ops off production and injects tag on prod host', async () => {
    const inserted = [];
    const head = {
      appendChild: (el) => {
        inserted.push(el);
        return el;
      },
    };
    const doc = {
      baseURI: 'https://coremega.ir/',
      head,
      documentElement: head,
      createElement: (tag) => {
        const el = { tagName: tag, async: false, src: '' };
        return el;
      },
      getElementsByTagName: () => [],
      querySelectorAll: () => [],
    };
    const win = {
      location: { hostname: 'localhost', href: 'http://localhost/' },
      __cmClarityReady: undefined,
    };
    vi.stubGlobal('window', win);
    vi.stubGlobal('document', doc);

    const off = await initClarity({
      projectId: 'z2xgf5x96w',
      hostname: 'localhost',
      internal: false,
      document: doc,
      styleTimeoutMs: 5,
    });
    expect(off).toBe(false);
    expect(inserted).toHaveLength(0);

    win.location = { hostname: 'coremega.ir', href: 'https://coremega.ir/' };
    const on = await initClarity({
      projectId: 'z2xgf5x96w',
      hostname: 'coremega.ir',
      internal: false,
      document: doc,
      styleTimeoutMs: 5,
    });
    expect(on).toBe(true);
    expect(win.__cmClarityReady).toBe(true);
    expect(typeof win.clarity).toBe('function');
    expect(inserted.some((s) => String(s.src).includes('clarity.ms/tag/z2xgf5x96w'))).toBe(true);
    const consentCall = win.clarity.q?.find((args) => args[0] === 'consentv2');
    expect(consentCall?.[1]).toEqual({
      ad_Storage: 'denied',
      analytics_Storage: 'granted',
    });
  });
});
