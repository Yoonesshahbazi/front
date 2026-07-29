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

vi.mock('../services/api', () => ({
  api: {
    getBanners: vi.fn().mockResolvedValue([]),
    getStores: vi.fn().mockResolvedValue([]),
    getBlogHome: vi.fn().mockResolvedValue([]),
    getSyncMeta: vi.fn().mockResolvedValue({
      syncedAt: '2026-07-26T18:05:00.000Z',
      offerCount: 555,
    }),
    getGames: vi.fn().mockResolvedValue({ results: [], count: 0 }),
  },
}));

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/JsonLd', () => ({ default: () => null }));
vi.mock('../components/BannerCarousel', () => ({ default: () => null }));
vi.mock('../components/ChannelTabs', () => ({ default: () => null }));
vi.mock('../components/SolarIcon', () => ({ default: () => null }));

describe('Home brand strip', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows clear title, primary partnership CTA, and sync meta', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'مقایسه قیمت اکانت قانونی' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'همکاری با ما' })).toHaveAttribute(
      'href',
      '/partners',
    );
    expect(screen.getByRole('link', { name: 'اکانت قانونی چیست؟' })).toHaveAttribute(
      'href',
      '/guides/legal-ps-accounts',
    );
    expect(screen.getByRole('link', { name: /جی‌تی‌ای ۶/ })).toHaveAttribute(
      'href',
      '/guides/gta-6',
    );
    expect(screen.queryByRole('link', { name: 'شروع مقایسه' })).toBeNull();

    await waitFor(() => {
      expect(screen.getByText(/به‌روز/)).toBeInTheDocument();
      expect(screen.getByText(/آفر/)).toBeInTheDocument();
    });
  });
});
