import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    isAuthenticated: false,
    loading: false,
    flash: vi.fn(),
  }),
}));

const getGames = vi.fn();

vi.mock('../services/api', () => ({
  api: {
    getBanners: vi.fn().mockResolvedValue([]),
    getStores: vi.fn().mockResolvedValue([]),
    getBlogHome: vi.fn().mockResolvedValue([]),
    getSyncMeta: vi.fn().mockResolvedValue(null),
    getGames: (...args) => getGames(...args),
  },
}));

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/JsonLd', () => ({ default: () => null }));
vi.mock('../components/BannerCarousel', () => ({ default: () => null }));
vi.mock('../components/ChannelTabs', () => ({ default: () => null }));
vi.mock('../components/SolarIcon', () => ({ default: () => null }));
vi.mock('../components/GameCard', () => ({
  default: ({ game }) => <article data-testid={`game-${game.id}`}>{game.title}</article>,
}));

describe('Home popular empty fallback', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getGames.mockImplementation(async ({ label }) => {
      if (label === 'popular') {
        return { results: [], count: 0 };
      }
      if (label === 'newest') {
        return {
          results: [
            {
              id: 'ps-fallback',
              title: 'Fallback Game',
              titleFa: 'بازی جایگزین',
              console: 'playstation',
              cover: '',
              bestOffer: { price: 1, inStock: true },
            },
          ],
          count: 1,
        };
      }
      return { results: [], count: 0 };
    });
  });

  it('falls back to newest when popular returns an empty list', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('game-ps-fallback')).toBeInTheDocument();
    });
    expect(getGames).toHaveBeenCalledWith(
      expect.objectContaining({ label: 'popular' }),
    );
    expect(getGames).toHaveBeenCalledWith(
      expect.objectContaining({ label: 'newest' }),
    );
  });
});
