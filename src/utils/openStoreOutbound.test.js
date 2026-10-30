/** @vitest-environment node */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const handoffMemory = new Map();

vi.stubGlobal('window', {
  location: {
    origin: 'http://localhost:5173',
    host: 'localhost:5173',
    assign: vi.fn(),
  },
  open: vi.fn(),
});

vi.stubGlobal('localStorage', {
  getItem: (key) => (handoffMemory.has(key) ? handoffMemory.get(key) : null),
  setItem: (key, value) => {
    handoffMemory.set(key, String(value));
  },
});

vi.mock('../constants/features', () => ({
  REQUIRE_LOGIN_FOR_STORE: false,
}));

vi.mock('../context/UserAuthContext', () => ({
  savePendingOutbound: vi.fn(),
}));

vi.mock('./trackOutbound', () => ({
  landOutboundClick: vi.fn(async () => ({ goUrl: 'https://api.example/go/t/' })),
}));

vi.mock('./analytics', () => ({
  trackStoreOutbound: vi.fn(),
}));

import { openStoreOutbound } from './openStoreOutbound';
import { savePendingOutbound } from '../context/UserAuthContext';
import { landOutboundClick } from './trackOutbound';

describe('openStoreOutbound (guest allowed)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    handoffMemory.clear();
    window.open = vi.fn(() => ({ closed: false }));
  });

  it('opens a handoff tab with the logo motion, then lands /go/ in the background', async () => {
    let resolveLand;
    landOutboundClick.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveLand = resolve;
        }),
    );
    const navigate = vi.fn();
    const pending = openStoreOutbound({
      isAuthenticated: false,
      navigate,
      storeId: 'hajigame',
      gameId: 'ps-astro',
      url: 'https://shop.example/game',
    });

    expect(window.open).toHaveBeenCalledWith(
      expect.stringMatching(/^\/leaving\.html\?v=12#/),
      '_blank',
    );
    expect(handoffMemory.get('coremega_store_handoff')).toContain(
      'https://shop.example/game',
    );
    expect(window.open.mock.calls[0][0]).not.toContain('/go/');
    expect(savePendingOutbound).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    resolveLand({ goUrl: '/go/t/' });
    await pending;
    expect(landOutboundClick).toHaveBeenCalledWith(
      expect.objectContaining({
        storeId: 'hajigame',
        url: 'https://shop.example/game',
      }),
    );
  });

  it('still opens the handoff if landing is still in flight', async () => {
    landOutboundClick.mockImplementation(() => new Promise(() => {}));
    void openStoreOutbound({
      isAuthenticated: true,
      navigate: vi.fn(),
      storeId: 'hajigame',
      url: 'https://shop.example/game',
    });
    expect(window.open.mock.calls[0][0]).toMatch(/^\/leaving\.html\?v=12#/);
    expect(handoffMemory.get('coremega_store_handoff')).toContain(
      'https://shop.example/game',
    );
    expect(handoffMemory.get('coremega_store_handoff')).not.toContain('/go/');
  });

  it('keeps the handoff in the same tab when the popup is blocked', async () => {
    window.open = vi.fn().mockReturnValueOnce(null);
    window.location = { assign: vi.fn(), origin: 'http://localhost:5173' };
    void openStoreOutbound({
      isAuthenticated: true,
      navigate: vi.fn(),
      storeId: 'hajigame',
      url: 'https://shop.example/game',
    });
    expect(window.open.mock.calls[0][0]).toMatch(/^\/leaving\.html\?v=12#/);
    expect(window.location.assign).toHaveBeenCalledWith(
      expect.stringMatching(/^\/leaving\.html\?v=12#/),
    );
  });

  it('does not open a tab when storeId or url is missing', async () => {
    const navigate = vi.fn();
    expect(
      await openStoreOutbound({
        isAuthenticated: true,
        navigate,
        storeId: 'hajigame',
        url: '',
      }),
    ).toBe(false);
    expect(
      await openStoreOutbound({
        isAuthenticated: true,
        navigate,
        url: 'https://shop.example/game',
      }),
    ).toBe(false);
    expect(window.open).not.toHaveBeenCalled();
    expect(landOutboundClick).not.toHaveBeenCalled();
  });
});
