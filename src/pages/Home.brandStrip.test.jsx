import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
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
    getGames: vi.fn().mockResolvedValue({
      results: [
        {
          id: 'ps-control',
          title: 'Control',
          titleFa: 'کنترل',
          console: 'playstation',
          cover: '/covers/ps-control.jpg',
          bestOffer: null,
        },
      ],
      count: 1,
    }),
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
    expect(screen.getByRole('link', { name: 'فیفا ۲۷' })).toHaveAttribute(
      'href',
      '/game/ps-ea-fc-27',
    );
    const strip = document.querySelector('.brand-strip');
    expect(strip).toBeTruthy();
    expect(within(strip).queryByRole('link', { name: 'اکانت قانونی چیست؟' })).toBeNull();
    expect(within(strip).queryByRole('link', { name: /جی‌تی‌ای ۶/ })).toBeNull();
    expect(screen.queryByRole('link', { name: 'شروع مقایسه' })).toBeNull();
    expect(screen.getByTestId('home-gta6-path')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /راهنمای جی‌تی‌ای ۶/ })).toHaveAttribute(
      'href',
      '/landing/gta6',
    );
    expect(
      screen.getByRole('link', { name: 'جدول قیمت اکانت قانونی' }),
    ).toHaveAttribute('href', '/game/ps-gta6');

    await waitFor(() => {
      expect(screen.getByText(/به‌روز/)).toBeInTheDocument();
      expect(screen.getByText(/آفر/)).toBeInTheDocument();
    });
  });

  it('places the GTA 6 path below the blog section', async () => {
    const { api } = await import('../services/api');
    api.getBlogHome.mockResolvedValueOnce([
      {
        slug: 'sample-post',
        title: 'نمونه',
        titleFa: 'نمونه',
        excerpt: 'خلاصه',
        excerptFa: 'خلاصه',
        publishedAt: '2026-08-01T00:00:00.000Z',
      },
    ]);
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    const blog = await waitFor(() => {
      const el = document.querySelector('.home-blog');
      expect(el).toBeTruthy();
      return el;
    });
    const gta = screen.getByTestId('home-gta6-path');
    expect(blog.compareDocumentPosition(gta) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(gta.compareDocumentPosition(blog) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(0);
  });

  it('shows view-all games links when the home grid has games', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await waitFor(() => {
      const links = screen.getAllByRole('link', { name: 'مشاهده همه بازی‌ها' });
      expect(links.length).toBeGreaterThanOrEqual(2);
      for (const link of links) {
        expect(link).toHaveAttribute('href', '/games');
      }
    });
  });

  it('links store chips to hub pages', async () => {
    const { api } = await import('../services/api');
    api.getStores.mockResolvedValueOnce([
      {
        id: 'hajigame',
        nameFa: 'حاجی گیم',
        logo: '/stores/hajigame.png',
      },
    ]);
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    await waitFor(() => {
      expect(
        screen.getByRole('link', { name: /حاجی گیم/ }),
      ).toHaveAttribute('href', '/store/hajigame');
    });
  });
});
