/** @vitest-environment node */
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.stubGlobal('window', {
  location: { origin: 'http://localhost:5173', host: 'localhost:5173' },
  open: vi.fn(),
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
    window.open = vi.fn();
  });

  it('opens the store URL immediately, then lands /go/ in the background', async () => {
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
      'https://shop.example/game',
      '_blank',
      'noopener,noreferrer',
    );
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

  it('still opens the store if landing is still in flight', async () => {
    landOutboundClick.mockImplementation(() => new Promise(() => {}));
    void openStoreOutbound({
      isAuthenticated: true,
      navigate: vi.fn(),
      storeId: 'hajigame',
      url: 'https://shop.example/game',
    });
    expect(window.open.mock.calls[0][0]).toBe('https://shop.example/game');
    expect(window.open.mock.calls[0][0]).not.toContain('/go/');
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
