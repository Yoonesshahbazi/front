import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { getPublic } from '../services/http';

describe('getPublic', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        status: 200,
        statusText: 'OK',
        text: async () => JSON.stringify({ ok: true }),
      })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches without credentials so CDN can cache home APIs', async () => {
    await getPublic('/banners/');
    expect(fetch).toHaveBeenCalledTimes(1);
    const [, init] = fetch.mock.calls[0];
    expect(init.credentials).toBe('omit');
  });
});
