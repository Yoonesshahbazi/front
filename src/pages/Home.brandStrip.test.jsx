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
vi.mock('../components/SolarIcon', () => ({
  default: ({ className = '' }) => <span className={className} aria-hidden="true" />,
}));
vi.mock('../components/GameCard', () => ({
  default: ({ game }) => <article data-testid={`game-${game.id}`}>{game.title}</article>,
}));

describe('Home brand strip', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows the price CTA and sync meta without a launch countdown', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('heading', { name: 'دیگه چیزی نمونده ها' })).toBeNull();
    expect(
      screen.queryByRole('region', { name: 'Grand Theft Auto VI launch countdown' }),
    ).toBeNull();
    expect(document.querySelector('.home-fold-countdown')).toBeNull();
    const strip = document.querySelector('.brand-strip');
    expect(document.querySelector('.home-fold .brand-strip-logo')).toBeNull();
    expect(document.querySelector('.banner-carousel')).toBeNull();
    const title = screen.getByRole('heading', { level: 1, name: /سِت کاپلی با طرح/ });
    const mark = within(title).getByRole('img', { name: 'GTA VI' });
    expect(mark).toHaveAttribute('src', '/hero/gta6-vi-mark.webp?v=1');
    expect(mark).toHaveAttribute('width', '48');
    expect(mark).toHaveAttribute('height', '48');
    const watch = within(strip).getByRole('link', { name: 'مشاهده' });
    expect(watch).toHaveAttribute('href', 'https://t.me/coremega_game');
    expect(watch).toHaveClass('home-fold-btn--fill', 'home-fold-btn--white');
    expect(within(strip).queryByRole('link', { name: 'قیمت‌ها' })).toBeNull();
    const prices = within(strip).getByRole('link', { name: 'صفحه' });
    expect(prices).toHaveAttribute('href', '/game/ps-gta6');
    expect(prices).not.toHaveClass('home-fold-btn');
    expect(within(strip).getByText(/مراجعه کنید/)).toBeInTheDocument();
    expect(screen.queryByText(/هوشمندانه بخر/)).toBeNull();
    expect(within(strip).queryByRole('link', { name: 'همکاری با ما' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'راهنمای ظرفیت‌ها' })).toBeNull();
    expect(within(strip).queryByRole('link', { name: 'ورود / ثبت‌نام' })).toBeNull();
    expect(strip).toBeTruthy();
    expect(within(strip).queryByRole('link', { name: 'فیفا ۲۷' })).toBeNull();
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

    const gamesHead = document.querySelector('.home-games-head');
    await waitFor(() => {
      expect(within(gamesHead).getByText(/به‌روزرسانی قیمت‌ها/)).toBeInTheDocument();
    });
    expect(within(strip).queryByText(/به‌روزرسانی قیمت‌ها/)).toBeNull();
    await waitFor(() => {
      expect(screen.queryByTestId('brand-strip-sync-loading')).toBeNull();
      expect(gamesHead.querySelector('time')).toBeTruthy();
    });
    expect(document.body).toHaveClass('page-bg-black');
    expect(document.documentElement).toHaveClass('page-bg-black');
  });

  it('shows three-dot loading while sync meta is pending', async () => {
    const { api } = await import('../services/api');
    api.getSyncMeta.mockImplementationOnce(() => new Promise(() => {}));
    api.getStores.mockImplementationOnce(() => new Promise(() => {}));
    api.getBlogHome.mockImplementationOnce(() => new Promise(() => {}));
    api.getGames.mockImplementationOnce(() => new Promise(() => {}));
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByTestId('brand-strip-sync-loading')).toBeInTheDocument();
    expect(document.querySelector('.brand-strip-sync-dot.is-loading')).toBeTruthy();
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
      const el = document.querySelector('.home-blog:not(.home-blog--skeleton)');
      expect(el).toBeTruthy();
      return el;
    });
    const gta = screen.getByTestId('home-gta6-path');
    expect(blog.compareDocumentPosition(gta) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(gta.compareDocumentPosition(blog) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(0);
  });

  it('shows a compact more button below the home games', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'بیشتر' })).toHaveAttribute(
        'href',
        '/games',
      );
    });
    expect(document.querySelector('.home-games-more-icon')).toBeTruthy();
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
    expect(
      screen.getByRole('heading', { level: 2, name: 'فروشگاه‌های آنلاین' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('فروشگاه را انتخاب کن و موجودی بازی‌هایش را ببین.'),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.getByRole('link', { name: /حاجی گیم/ }),
      ).toHaveAttribute('href', '/store/hajigame');
    });
  });

  it('lays out home games as a reels feed, not a two-up grid', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-control')).toBeInTheDocument();
    });
    expect(document.querySelector('#home-games .game-grid')).toHaveClass(
      'game-grid--reels',
    );
  });
});
