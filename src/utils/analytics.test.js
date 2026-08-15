import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  collectSiteVisit,
  getVisitorKey,
  isMarkedInternal,
  markInternalFromQuery,
} from './analytics';

describe('first-party analytics', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it('marks this browser internal from ?cm_internal=1', () => {
    expect(markInternalFromQuery('?cm_internal=1')).toBe(true);
    expect(isMarkedInternal()).toBe(true);
  });

  it('posts pageviews with visitor key and google referrer', () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    Object.defineProperty(document, 'referrer', {
      configurable: true,
      get: () => 'https://www.google.com/search?q=coremega',
    });

    collectSiteVisit('/blog/gheymat-account-gta-6');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, opts] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('/analytics/collect/');
    expect(opts.method).toBe('POST');
    const body = JSON.parse(opts.body);
    expect(body.path).toBe('/blog/gheymat-account-gta-6');
    expect(body.referrer).toContain('google.com');
    expect(body.visitorKey).toBe(getVisitorKey());
    expect(body.internal).toBe(false);
  });
});
