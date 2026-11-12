/** @vitest-environment node */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mem = new Map();

const storage = {
  getItem: (key) => (mem.has(key) ? mem.get(key) : null),
  setItem: (key, value) => {
    mem.set(key, String(value));
  },
  removeItem: (key) => {
    mem.delete(key);
  },
};
vi.stubGlobal('window', {
  location: { origin: 'http://localhost:5173', host: 'localhost:5173' },
  localStorage: storage,
});
vi.stubGlobal('localStorage', storage);

import {
  enqueueFailedOutbound,
  flushFailedOutbound,
  landOutboundClick,
  OUTBOUND_RETRY_QUEUE_KEY,
  pingOutboundGo,
  trackOutboundClick,
} from './trackOutbound';

describe('pingOutboundGo', () => {
  beforeEach(() => {
    mem.clear();
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(null, { status: 302, headers: { Location: 'https://shop.example/' } })),
    );
  });

  it('GETs /go/ with redirect=manual so the browser does not follow the store', async () => {
    const ok = await pingOutboundGo(`${window.location.origin}/go/t/`);
    expect(ok).toBe(true);
    const [url, opts] = fetch.mock.calls[0];
    expect(String(url)).toContain('/go/t/');
    expect(opts).toMatchObject({ redirect: 'manual', keepalive: true });
  });

  it('does not ping a raw store URL', async () => {
    expect(await pingOutboundGo('https://shop.example/game')).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('counts an opaqueredirect as landed', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ type: 'opaqueredirect', status: 0, ok: false })),
    );
    expect(await pingOutboundGo(`${window.location.origin}/go/t/`)).toBe(true);
  });
});

describe('landOutboundClick retries', () => {
  const payload = {
    storeId: 'hajigame',
    url: 'https://shop.example/game',
    gameId: 'ps-astro',
  };

  beforeEach(() => {
    mem.clear();
  });

  it('retries POST then pings /go/ on the next try', async () => {
    const fetchMock = vi.fn(async (url, opts) => {
      if (opts?.method === 'POST') {
        if (fetchMock.mock.calls.filter((c) => c[1]?.method === 'POST').length < 2) {
          return new Response('no', { status: 503 });
        }
        return new Response(
          JSON.stringify({ goUrl: 'http://localhost:5173/go/abc/', destinationUrl: payload.url }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        );
      }
      return new Response(null, { status: 302 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const tracked = await landOutboundClick(payload, [0, 0]);
    expect(tracked?.goUrl).toContain('/go/abc/');
    const posts = fetchMock.mock.calls.filter((c) => c[1]?.method === 'POST');
    const gets = fetchMock.mock.calls.filter((c) => c[1]?.method !== 'POST');
    expect(posts).toHaveLength(2);
    expect(gets).toHaveLength(1);
    expect(mem.get(OUTBOUND_RETRY_QUEUE_KEY)).toBeUndefined();
  });

  it('queues the click when every try fails, then counts on flush', async () => {
    const fetchMock = vi.fn(async (url, opts) => {
      if (opts?.method === 'POST') {
        const postCount = fetchMock.mock.calls.filter((c) => c[1]?.method === 'POST').length;
        if (postCount <= 2) return new Response('no', { status: 503 });
        return new Response(
          JSON.stringify({ goUrl: 'http://localhost:5173/go/later/' }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        );
      }
      return new Response(null, { status: 302 });
    });
    vi.stubGlobal('fetch', fetchMock);

    expect(await landOutboundClick(payload, [0, 0])).toBeNull();
    const queued = JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]');
    expect(queued).toHaveLength(1);
    expect(queued[0].storeId).toBe('hajigame');

    await flushFailedOutbound();
    expect(JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]')).toEqual([]);
    const posts = fetchMock.mock.calls.filter((c) => c[1]?.method === 'POST');
    expect(posts.length).toBeGreaterThanOrEqual(3);
  });

  it('reuses a queued goUrl on flush so it only pings, not POSTs again', async () => {
    const fetchMock = vi.fn(async (url, opts) => {
      if (opts?.method === 'POST') {
        return new Response(
          JSON.stringify({ goUrl: 'http://localhost:5173/go/kept/' }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        );
      }
      const getCount = fetchMock.mock.calls.filter((c) => c[1]?.method !== 'POST').length;
      if (getCount < 2) return new Response('fail', { status: 500 });
      return new Response(null, { status: 302 });
    });
    vi.stubGlobal('fetch', fetchMock);

    expect(await landOutboundClick(payload, [0])).toBeNull();
    const queued = JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]');
    expect(queued[0].goUrl).toContain('/go/kept/');

    await flushFailedOutbound();
    const posts = fetchMock.mock.calls.filter((c) => c[1]?.method === 'POST');
    const gets = fetchMock.mock.calls.filter((c) => c[1]?.method !== 'POST');
    expect(posts).toHaveLength(1);
    expect(gets.length).toBeGreaterThanOrEqual(2);
    expect(JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]')).toEqual([]);
  });

  it('puts the click back on the queue if flush still fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('no', { status: 503 })));
    expect(await landOutboundClick(payload, [0])).toBeNull();
    expect(JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]')).toHaveLength(1);

    await flushFailedOutbound();
    const queued = JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]');
    expect(queued).toHaveLength(1);
    expect(queued[0].storeId).toBe('hajigame');
  });

  it('returns null without fetching when storeId or url is missing', async () => {
    vi.stubGlobal('fetch', vi.fn());
    expect(await landOutboundClick({ storeId: 'hajigame' })).toBeNull();
    expect(await landOutboundClick({ url: 'https://shop.example/game' })).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe('enqueueFailedOutbound', () => {
  beforeEach(() => {
    mem.clear();
  });

  it('dedupes the same store+url and ignores incomplete payloads', () => {
    enqueueFailedOutbound({ storeId: 'hajigame', url: 'https://shop.example/game' });
    enqueueFailedOutbound({ storeId: 'hajigame', url: 'https://shop.example/game' });
    enqueueFailedOutbound({ storeId: 'hajigame' });
    enqueueFailedOutbound({ storeId: 'other', url: 'https://shop.example/other' });
    const queued = JSON.parse(mem.get(OUTBOUND_RETRY_QUEUE_KEY) || '[]');
    expect(queued).toHaveLength(2);
    expect(queued.map((item) => item.storeId)).toEqual(['hajigame', 'other']);
  });
});

describe('trackOutboundClick', () => {
  it('returns null when the POST is not ok', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('no', { status: 500 })));
    expect(
      await trackOutboundClick({ storeId: 's', url: 'https://shop.example/x' }),
    ).toBeNull();
  });

  it('sends the same browser visitor key used for pageviews', async () => {
    mem.set('cm_vid', 'visitor-abc-1234');
    mem.set('cm_internal', '1');
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ goUrl: 'http://localhost:5173/go/k/' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await trackOutboundClick({ storeId: 's', url: 'https://shop.example/x' });

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.visitorKey).toBe('visitor-abc-1234');
    expect(body.internal).toBe(true);
  });
});
