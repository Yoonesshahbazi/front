import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../constants/features', () => ({
  REQUIRE_LOGIN_FOR_STORE: false,
}));

vi.mock('../context/UserAuthContext', () => ({
  savePendingOutbound: vi.fn(),
}));

vi.mock('./trackOutbound', () => ({
  trackOutboundClick: vi.fn(async () => ({ goUrl: 'https://api.example/go/t/' })),
}));

vi.mock('./analytics', () => ({
  trackStoreOutbound: vi.fn(),
}));

import { openStoreOutbound } from './openStoreOutbound';
import { savePendingOutbound } from '../context/UserAuthContext';
import { trackOutboundClick } from './trackOutbound';

describe('openStoreOutbound (guest allowed)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('open', vi.fn());
  });

  it('opens store for guests without redirecting to auth', async () => {
    const navigate = vi.fn();
    const redirected = await openStoreOutbound({
      isAuthenticated: false,
      navigate,
      storeId: 'hajigame',
      gameId: 'ps-astro',
      url: 'https://shop.example/game',
    });

    expect(redirected).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
    expect(savePendingOutbound).not.toHaveBeenCalled();
    expect(trackOutboundClick).toHaveBeenCalled();
    expect(window.open).toHaveBeenCalledWith(
      `${window.location.origin}/go/t/`,
      '_blank',
      'noopener,noreferrer',
    );
  });
});
