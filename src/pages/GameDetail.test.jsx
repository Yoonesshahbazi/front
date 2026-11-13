import { describe, expect, it, vi, afterEach } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import GameDetail from './GameDetail';

const game = {
  id: 'ps-painkiller',
  title: 'Painkiller',
  titleFa: 'پین‌کیلر',
  console: 'playstation',
  cover: '/media/covers/painkiller.webp',
  description: 'توضیح کوتاه بازی.',
  syncedAt: '2026-07-28T08:30:53Z',
  selectedCapacity: 3,
  capacities: [
    { id: 3, label: 'ظرفیت ۳', short: 'آنلاین', description: 'فقط آنلاین', available: true, bestPrice: 1180000 },
  ],
  bestOffer: {
    price: 1180000,
    capacity: 3,
    storeId: 'nakhl',
    store: {
      nameFa: 'نخل مارکت',
      productUrl: 'https://example.com/p',
      showCodeOnSite: true,
      referralCode: 'COREMEGA',
      userDiscountPercent: 5,
    },
    productUrl: 'https://example.com/p',
  },
  offers: [
    {
      price: 1180000,
      capacity: 3,
      storeId: 'nakhl',
      store: { nameFa: 'نخل مارکت', productUrl: 'https://example.com/p' },
      productUrl: 'https://example.com/p',
    },
  ],
  reviews: [],
};

vi.mock('../services/api', () => ({
  api: {
    getGame: vi.fn(async () => game),
    getBlogPosts: vi.fn(async () => ({ results: [] })),
  },
}));

const auth = vi.hoisted(() => ({ isAuthenticated: true, flash: vi.fn() }));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => auth,
}));

vi.mock('react-helmet-async', () => ({
  Helmet: ({ children }) => <>{children}</>,
}));

vi.mock('../components/MediaImage', () => ({
  default: ({ alt }) => <img alt={alt || ''} />,
}));

import { api } from '../services/api';

function fireSkeletonCoverLoad(container) {
  act(() => {
    container.querySelectorAll('.game-hero--skeleton img').forEach((img) => {
      img.dispatchEvent(new Event('load'));
    });
  });
}

function renderDetail() {
  const view = render(
    <MemoryRouter initialEntries={['/game/ps-painkiller']}>
      <Routes>
        <Route path="/game/:id" element={<GameDetail />} />
      </Routes>
    </MemoryRouter>,
  );
  fireSkeletonCoverLoad(view.container);
  return view;
}

function renderGame(ui) {
  const view = render(ui);
  fireSkeletonCoverLoad(view.container);
  return view;
}

describe('GameDetail layout', () => {
  afterEach(() => {
    auth.isAuthenticated = true;
  });

  it('paints a guessed cover while the game API is loading (LCP)', async () => {
    let resolveGame;
    api.getGame.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveGame = resolve;
        }),
    );
    const { container } = renderDetail();
    const skeleton = container.querySelector('.game-hero--skeleton img');
    expect(skeleton).toHaveAttribute('src', '/covers/ps-painkiller.webp');
    expect(skeleton).toHaveAttribute('fetchpriority', 'high');
    expect(skeleton).toHaveClass('is-pending');
    expect(container.querySelector('.game-hero-cover')).toHaveClass('skel-shimmer');
    expect(screen.getByTestId('game-detail-skeleton')).toBeInTheDocument();
    expect(container.querySelectorAll('.capacity-card--skeleton')).toHaveLength(3);
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
    resolveGame(game);
    await screen.findByRole('tablist');
  });

  it('keeps cover and info skeleton until the guessed cover decodes', async () => {
    let resolveGame;
    api.getGame.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveGame = resolve;
        }),
    );
    const { container } = render(
      <MemoryRouter initialEntries={['/game/ps-painkiller']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId('game-detail-skeleton')).toBeInTheDocument();
    expect(container.querySelector('.game-hero--skeleton img')).toHaveClass(
      'is-pending',
    );

    await act(async () => {
      resolveGame(game);
    });
    expect(screen.getByTestId('game-detail-skeleton')).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).toBeNull();

    fireSkeletonCoverLoad(container);
    await screen.findByRole('tablist');
    expect(screen.queryByTestId('game-detail-skeleton')).toBeNull();
    api.getGame.mockImplementation(async () => game);
  });

  it('opens the info block with the section tabs', async () => {
    const { container } = renderDetail();
    await screen.findByRole('tablist');

    const info = container.querySelector('.detail-info');
    const children = [...info.children];
    expect(children[0]).toHaveClass('detail-underline-tabs');
    expect(screen.queryByText(/آخرین به‌روزرسانی قیمت:/)).toBeNull();
  });

  it('uses a black canvas on the game page', async () => {
    renderDetail();
    await screen.findByRole('tablist');
    expect(document.body).toHaveClass('page-bg-black');
    expect(document.documentElement).toHaveClass('page-bg-black');
  });

  it('keeps capacity in the price tab and deal info in the sticky float', async () => {
    const { container } = renderDetail();
    await screen.findByRole('tablist');

    const panel = container.querySelector('.detail-stores-panel');
    expect(panel).toBeTruthy();
    expect(panel.querySelector('.capacity-rail')).toBeTruthy();
    expect(panel.querySelector('.best-deal-glass')).toBeNull();
    expect(panel.querySelector('.detail-step-num')).toBeNull();
    expect(panel.querySelector('.capacity-discount-star')).toBeNull();
    const coverStar = container.querySelector(
      '[data-testid="game-cover-discount-star"]',
    );
    expect(coverStar).toBeTruthy();
    expect(coverStar.textContent).toContain('5٪');
    const chip = container.querySelector('.affiliate-code-chip--box');
    expect(chip?.textContent).toContain('کد تخفیف 5٪');

    const sticky = container.querySelector('.detail-sticky-cta');
    expect(sticky).toBeTruthy();
    expect(sticky.querySelector('.detail-sticky-cta__pattern')).toBeTruthy();
    expect(sticky.querySelector('.detail-sticky-cta__price')).toBeTruthy();
    expect(sticky.querySelector('.detail-sticky-cta__price-row')).toBeTruthy();
    expect(sticky.querySelector('.detail-sticky-cta__bottom')).toBeTruthy();
    expect(sticky.querySelector('.detail-sticky-cta__cap')).toBeTruthy();
    expect(sticky.querySelector('.affiliate-code-chip--box')).toBeTruthy();
    expect(
      sticky.querySelector('.detail-sticky-cta__btn--orbit'),
    ).toBeNull();
  });

  it('blurs the sticky-bar discount code until login', async () => {
    auth.isAuthenticated = false;
    const { container } = renderDetail();
    await screen.findByRole('tablist');

    const sticky = container.querySelector('.detail-sticky-cta');
    const code = sticky.querySelector('[data-testid="affiliate-code-value"]');
    expect(code).toHaveClass('affiliate-code-chip__code--locked');
    expect(code.querySelector('.affiliate-code-chip__veil')).toBeTruthy();
    expect(code.textContent).not.toContain('COREMEGA');
    expect(sticky.textContent).toContain('کد تخفیف 5٪');
  });

  it('hides star and discount chip when the store has no on-site code', async () => {
    api.getGame.mockImplementation(async () => ({
      ...game,
      id: 'ps-ac-shadows',
      title: 'Assassin\'s Creed Shadows',
      titleFa: 'اسسینز کرید شدوز',
      bestOffer: {
        price: 2490000,
        capacity: 3,
        storeId: 'hajigame',
        store: {
          nameFa: 'حاجی گیم',
          productUrl: 'https://example.com/p',
          showCodeOnSite: false,
          referralCode: '',
          userDiscountPercent: 0,
        },
        productUrl: 'https://example.com/p',
      },
      offers: [
        {
          price: 2490000,
          capacity: 3,
          storeId: 'hajigame',
          store: {
            nameFa: 'حاجی گیم',
            productUrl: 'https://example.com/p',
            showCodeOnSite: false,
          },
          productUrl: 'https://example.com/p',
        },
      ],
    }));
    const { container } = render(
      <MemoryRouter initialEntries={['/game/ps-ac-shadows']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    fireSkeletonCoverLoad(container);
    await screen.findByRole('region', { name: 'بهترین قیمت' });
    expect(
      container.querySelector('[data-testid="game-cover-discount-star"]'),
    ).toBeNull();
    expect(container.querySelector('.affiliate-code-chip')).toBeNull();
    expect(
      container.querySelector('.detail-sticky-cta__btn--orbit'),
    ).toBeTruthy();
    api.getGame.mockImplementation(async () => game);
  });

  it('hides the price panel when another tab is open', async () => {
    const user = userEvent.setup();
    renderDetail();
    await screen.findByRole('tablist');

    await user.click(screen.getByRole('tab', { name: /داستان/ }));
    await waitFor(() => {
      expect(document.querySelector('.detail-stores-panel')).toBeNull();
    });
  });

  it('uses a Solar back icon instead of a text chevron', async () => {
    renderDetail();
    const back = await screen.findByRole('link', { name: 'بازگشت به لیست' });
    expect(back.querySelector('.solar-icon')).toBeTruthy();
    expect(back.textContent.trim()).toBe('');
  });

  it('hides the other-stores list when the best deal is the only offer', async () => {
    const { container } = renderDetail();
    await screen.findByRole('region', { name: 'بهترین قیمت' });
    expect(screen.queryByText('بقیه فروشگاه‌ها')).toBeNull();
    expect(container.querySelector('.store-price-list')).toBeNull();
  });

  it('names GTA 6 editions and the exact launch date', async () => {
    const gta = {
      ...game,
      id: 'ps-gta6',
      title: 'Grand Theft Auto VI',
      titleFa: 'جی‌تی‌ای ۶',
    };
    api.getGame.mockImplementation(async () => gta);
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-gta6']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole('link', { name: 'مسیر خرید قانونی GTA 6' }),
    ).toHaveAttribute('href', '/landing/gta6');
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'قیمت اکانت جی تی ای ۶ — مقایسه فروشگاه‌ها',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('قیمت اکانت جی تی ای ۶ را از کجا ببینم؟')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'راهنمای جی‌تی‌ای ۶' }),
    ).toHaveAttribute('href', '/landing/gta6');
    expect(screen.getByText('جی‌تی‌ای ۶ کی منتشر می‌شود؟')).toBeInTheDocument();
    expect(screen.getByText(/۱۹ نوامبر ۲۰۲۶/)).toBeInTheDocument();
    expect(screen.getByText('استاندارد بگیرم یا Ultimate؟')).toBeInTheDocument();
    expect(screen.getByText(/۷۹\.۹۹ دلار/)).toBeInTheDocument();
    api.getGame.mockImplementation(async () => game);
  });

  it('keeps GTA 6 on the online legal table when only telegram ads exist', async () => {
    const gtaEmpty = {
      ...game,
      id: 'ps-gta6',
      title: 'Grand Theft Auto VI',
      titleFa: 'جی‌تی‌ای ۶',
      bestOffer: null,
      offers: [],
      capacities: [],
    };
    api.getGame.mockImplementation(async (_id, _cap, opts = {}) => {
      if (opts.storeKind === 'physical') {
        return {
          ...gtaEmpty,
          bestOffer: {
            price: 3499000,
            capacity: 3,
            storeId: 'tg-overlordzone',
            store: { nameFa: 'OVERLORD ZONE', productUrl: 'https://t.me/x' },
            productUrl: 'https://t.me/x',
          },
        };
      }
      return gtaEmpty;
    });
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-gta6']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByTestId('gta6-legal-path')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'راهنمای مسیر خرید GTA 6' }),
    ).toHaveAttribute('href', '/landing/gta6');
    await waitFor(() => {
      expect(screen.queryByText(/حضوری ·/)).toBeNull();
    });
    expect(
      screen.getByText(/آفر فروشگاه آنلاین هنوز ثبت نشده/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/آفر فروشگاه آنلاین برای GTA 6 هنوز نیامده/),
    ).toBeInTheDocument();
    api.getGame.mockImplementation(async () => game);
  });

  it('shows shop buy CTA when GTA 6 has an online legal offer', async () => {
    const gtaLive = {
      ...game,
      id: 'ps-gta6',
      title: 'GTA 6',
      titleFa: 'جی‌تی‌ای ۶',
      selectedCapacity: 1,
      capacities: [
        {
          id: 1,
          label: 'ظرفیت ۱',
          short: 'آفلاین',
          description: 'فقط آفلاین',
          available: true,
          bestPrice: 2500000,
        },
      ],
      bestOffer: {
        price: 2500000,
        capacity: 1,
        storeId: 'yungcenter',
        inStock: true,
        store: {
          nameFa: 'یانگ سنتر',
          storeKind: 'online',
          url: 'https://yungcenter.com/',
          referralParam: 'ref',
          referralCode: 'coremega',
        },
        productUrl: 'https://yungcenter.com/product/gta-6-ps5/',
      },
      offers: [
        {
          price: 2500000,
          capacity: 1,
          storeId: 'yungcenter',
          inStock: true,
          store: {
            nameFa: 'یانگ سنتر',
            storeKind: 'online',
            url: 'https://yungcenter.com/',
          },
          productUrl: 'https://yungcenter.com/product/gta-6-ps5/',
        },
      ],
    };
    api.getGame.mockImplementation(async () => gtaLive);
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-gta6']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByTestId('gta6-legal-path')).toBeInTheDocument();
    expect(screen.queryByText(/آفر فروشگاه آنلاین هنوز ثبت نشده/)).toBeNull();
    expect(screen.queryByText(/آفر فروشگاه آنلاین برای GTA 6 هنوز نیامده/)).toBeNull();
    const shop = await screen.findAllByRole('button', { name: 'مشاهده در فروشگاه' });
    expect(shop.length).toBeGreaterThan(0);
    expect(screen.getAllByText('یانگ سنتر').length).toBeGreaterThan(0);
    api.getGame.mockImplementation(async () => game);
  });

  it('names FC 27 as فیفا ۲۷ for SEO copy', async () => {
    const fc = {
      ...game,
      id: 'ps-ea-fc-27',
      title: 'EA Sports FC 27',
      titleFa: 'ای‌ای اسپورتس اف‌سی ۲۷',
    };
    api.getGame.mockImplementation(async () => fc);
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-ea-fc-27']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'خرید اکانت قانونی فیفا ۲۷ (FC 27 / FIFA 27) — مقایسه قیمت',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'راهنمای فیفا ۲۷' })).toHaveAttribute(
      'href',
      '/guides/fc-27',
    );
    expect(screen.getByText('فیفا ۲۷ همان FC 27 است؟')).toBeInTheDocument();
    api.getGame.mockImplementation(async () => game);
  });

  it('shows story pillar link on the story tab when API provides slug', async () => {
    const bf6 = {
      ...game,
      id: 'ps-battlefield-6',
      title: 'Battlefield 6',
      titleFa: 'بتلفیلد ۶',
      description: 'Battlefield 6 سال ۲۰۲۷ را روایت می‌کند؛ Pax Armata.',
      storyPillarSlug: 'gheymat-account-battlefield-6',
    };
    api.getGame.mockImplementation(async () => bf6);
    const user = userEvent.setup();
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-battlefield-6']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    await screen.findByRole('tablist');
    await user.click(screen.getByRole('tab', { name: /داستان/ }));
    const pillar = await screen.findByRole('link', { name: /مقالهٔ بتلفیلد ۶/ });
    expect(pillar).toHaveAttribute('href', '/blog/gheymat-account-battlefield-6');
    api.getGame.mockImplementation(async () => game);
  });

  it('uses قانونی in the document title for catalog games', async () => {
    renderDetail();
    await screen.findByRole('tablist');
    expect(document.querySelector('title')?.textContent).toBe(
      'قیمت اکانت قانونی پین‌کیلر | Coremega',
    );
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'index, follow',
    );
  });

  it('noindexes catalog games that have no offers', async () => {
    const empty = {
      ...game,
      id: 'ps-obscure',
      titleFa: 'ابهام',
      bestOffer: null,
      offers: [],
      capacities: [],
    };
    api.getGame.mockImplementation(async () => empty);
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-obscure']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    await screen.findByRole('heading', {
      level: 2,
      name: 'خرید اکانت قانونی ابهام — مقایسه قیمت',
    });
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, nofollow',
    );
    api.getGame.mockImplementation(async () => game);
  });

  it('sends GTA 6 alias catalog rows to the legal table', async () => {
    const gta = {
      ...game,
      id: 'ps-gta6',
      title: 'Grand Theft Auto VI',
      titleFa: 'جی‌تی‌ای ۶',
      bestOffer: null,
      offers: [],
      capacities: [],
    };
    api.getGame.mockImplementation(async (id) => {
      expect(id).toBe('ps-gta6');
      return gta;
    });
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-gta-vi']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByTestId('gta6-legal-path')).toBeInTheDocument();
    expect(api.getGame).toHaveBeenCalledWith(
      'ps-gta6',
      expect.anything(),
      expect.objectContaining({ storeKind: 'online' }),
    );
    api.getGame.mockImplementation(async () => game);
  });

  it('redirects FC27 standard edition slug onto the SEO hub', async () => {
    const fc = {
      ...game,
      id: 'ps-ea-fc-27',
      title: 'EA Sports FC 27',
      titleFa: 'ای‌ای اسپورتس اف‌سی ۲۷',
    };
    api.getGame.mockImplementation(async (id) => {
      expect(id).toBe('ps-ea-fc-27');
      return fc;
    });
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-fc27-standard-edition']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'خرید اکانت قانونی فیفا ۲۷ (FC 27 / FIFA 27) — مقایسه قیمت',
      }),
    ).toBeInTheDocument();
    expect(api.getGame).toHaveBeenCalledWith(
      'ps-ea-fc-27',
      expect.anything(),
      expect.objectContaining({ storeKind: 'online' }),
    );
    api.getGame.mockImplementation(async () => game);
  });

  it('stacks capacities as radios and checks the selected one', async () => {
    const caps = {
      ...game,
      selectedCapacity: 3,
      capacities: [
        {
          id: 1,
          label: 'ظرفیت ۱ · فقط آفلاین',
          short: 'آفلاین',
          available: false,
          bestPrice: null,
        },
        {
          id: 2,
          label: 'ظرفیت ۲ · آنلاین و آفلاین',
          short: 'آنلاین و آفلاین',
          available: true,
          bestPrice: 1500000,
        },
        {
          id: 3,
          label: 'ظرفیت ۳ · فقط آنلاین',
          short: 'آنلاین',
          available: true,
          bestPrice: 1290000,
        },
      ],
    };
    api.getGame.mockImplementation(async (_id, cap) => ({
      ...caps,
      selectedCapacity: cap || 3,
    }));
    const user = userEvent.setup();
    renderGame(
      <MemoryRouter initialEntries={['/game/ps-painkiller']}>
        <Routes>
          <Route path="/game/:id" element={<GameDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const group = await screen.findByRole('radiogroup', { name: 'ظرفیت' });
    expect(group).toHaveClass('capacity-rail');
    const offline = screen.getByRole('radio', { name: /ظرفیت ۱/ });
    const both = screen.getByRole('radio', { name: /ظرفیت ۲/ });
    const online = screen.getByRole('radio', { name: /ظرفیت ۳/ });
    expect(offline).toBeDisabled();
    expect(offline).toHaveAttribute('aria-checked', 'false');
    expect(online).toHaveAttribute('aria-checked', 'true');
    expect(online).toHaveClass('active');
    expect(online.querySelector('.capacity-rail-chip__radio')).toBeTruthy();
    expect(online.querySelector('.capacity-rail-chip__mark')?.getAttribute('src')).toContain(
      '/patterns/capacity-3.png',
    );
    expect(offline.querySelector('.capacity-rail-chip__mark')?.getAttribute('src')).toContain(
      '/patterns/capacity-1-off.png',
    );
    expect(both.querySelector('.capacity-rail-chip__mark')?.getAttribute('src')).toContain(
      '/patterns/capacity-2.png',
    );

    await user.click(both);
    await waitFor(() => {
      expect(screen.getByRole('radio', { name: /ظرفیت ۲/ })).toHaveAttribute(
        'aria-checked',
        'true',
      );
    });
    expect(screen.getByRole('radio', { name: /ظرفیت ۳/ })).toHaveAttribute(
      'aria-checked',
      'false',
    );
    api.getGame.mockImplementation(async () => game);
  });
});
