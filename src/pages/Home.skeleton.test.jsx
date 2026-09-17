import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    isAuthenticated: false,
    loading: false,
    flash: vi.fn(),
  }),
}));

vi.mock('../services/api', () => ({
  api: {
    getBanners: vi.fn(() => new Promise(() => {})),
    getStores: vi.fn(() => new Promise(() => {})),
    getBlogHome: vi.fn(() => new Promise(() => {})),
    getSyncMeta: vi.fn(() => new Promise(() => {})),
    getGames: vi.fn(() => new Promise(() => {})),
  },
}));

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/JsonLd', () => ({ default: () => null }));
vi.mock('../components/BannerCarousel', () => ({ default: () => null }));
vi.mock('../components/ChannelTabs', () => ({ default: () => null }));
vi.mock('../components/SolarIcon', () => ({ default: () => null }));

describe('Home skeleton loading', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows game and blog skeletons instead of a loading sentence', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('game-grid-skeleton')).toBeInTheDocument();
    expect(screen.getByTestId('home-blog-skeleton')).toBeInTheDocument();
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
    expect(screen.queryByText('در حال بارگذاری بازی‌ها')).toBeNull();
  });
});
