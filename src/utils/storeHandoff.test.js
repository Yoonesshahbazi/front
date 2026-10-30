import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  HANDOFF_STORAGE_KEY,
  STORE_HANDOFF_MS,
  isHttpStoreUrl,
  leavingHref,
  stashStoreHandoff,
  takeStoreHandoff,
} from './storeHandoff';

const memory = new Map();

beforeEach(() => {
  memory.clear();
  vi.stubGlobal('localStorage', {
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => {
      memory.set(key, String(value));
    },
  });
});

describe('store handoff storage', () => {
  it('stashes an http shop url and forgets it after one read', () => {
    const id = stashStoreHandoff('https://shop.example/game');
    expect(leavingHref(id, 'https://shop.example/game')).toBe(
      `/leaving.html?v=12#${encodeURIComponent(id)}|${encodeURIComponent('https://shop.example/game')}`,
    );
    expect(takeStoreHandoff(id)).toBe('https://shop.example/game');
    expect(takeStoreHandoff(id)).toBe('');
  });

  it('refuses a non-http target', () => {
    const id = 'bad';
    memory.set(
      HANDOFF_STORAGE_KEY,
      JSON.stringify({
        bad: { url: 'javascript:alert(1)', exp: Date.now() + 10_000 },
      }),
    );
    expect(takeStoreHandoff(id)).toBe('');
  });
});

describe('isHttpStoreUrl', () => {
  it('accepts http(s) only', () => {
    expect(isHttpStoreUrl('https://shop.example/game')).toBe(true);
    expect(isHttpStoreUrl('http://shop.example/game')).toBe(true);
    expect(isHttpStoreUrl('javascript:alert(1)')).toBe(false);
    expect(isHttpStoreUrl('not a url')).toBe(false);
  });
});

describe('leaving.html', () => {
  const html = readFileSync(resolve(process.cwd(), 'public/leaving.html'), 'utf8');

  it('runs the timeline (spring orb, cut wipe, flowing waves, sheen, progress), then leaves', () => {
    expect(html).toContain('در حال انتقال به سایت');
    expect(html).toContain('/leaving-grid.png');
    expect(html).toContain('id="wave-a"');
    expect(html).toContain('id="wave-b"');
    expect(html).toContain('requestAnimationFrame');
    expect(html).toContain('function wavePath');
    expect(html).toContain('id="sheen"');
    expect(html).toContain('/leaving-word-fill.png');
    expect(html).toContain('id="word-outline"');
    expect(html).toContain('id="word-hi"');
    expect(html).toContain('id="bar"');
    expect(html).toContain('prefers-reduced-motion');
    expect(html).toContain('class="glow"');
    expect(html).toContain('class="ring"');
    expect(html).toContain('id="grain-img"');
    expect(html).toContain('coremega_store_handoff');
    expect(html).toContain(String(STORE_HANDOFF_MS));
    expect(html).toContain('var MIN_MS = 2000');
    expect(html).toContain('content="no-referrer"');
    expect(html).toContain('function goShop');
    expect(html).toContain('sessionStorage');
    expect(html).toContain('ورود به فروشگاه');
    expect(html).not.toContain('function probe');
    expect(html).not.toContain('is-leaving');
  });
});
