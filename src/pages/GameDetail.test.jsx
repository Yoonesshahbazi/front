import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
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
    store: { nameFa: 'نخل مارکت', productUrl: 'https://example.com/p' },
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

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({ isAuthenticated: true }),
}));

vi.mock('react-helmet-async', () => ({
  Helmet: ({ children }) => <>{children}</>,
}));

vi.mock('../components/MediaImage', () => ({
  default: ({ alt }) => <img alt={alt || ''} />,
}));

import { api } from '../services/api';

function renderDetail() {
  return render(
    <MemoryRouter initialEntries={['/game/ps-painkiller']}>
      <Routes>
        <Route path="/game/:id" element={<GameDetail />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('GameDetail layout', () => {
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
    resolveGame(game);
    await screen.findByRole('tablist');
  });

  it('puts the tabs right after the price sync line', async () => {
    const { container } = renderDetail();
    await screen.findByRole('tablist');

    const info = container.querySelector('.detail-info');
    const children = [...info.children];
    expect(children[0]).toHaveClass('detail-sync-top');
    expect(children[1]).toHaveClass('detail-section-chips');
  });

  it('keeps capacity and buy steps inside the compare tab', async () => {
    const { container } = renderDetail();
    await screen.findByRole('tablist');

    const panel = container.querySelector('.detail-stores-panel');
    expect(panel).toBeTruthy();
    expect(panel.textContent).toContain('ظرفیت را انتخاب کن');
    expect(panel.textContent).toContain('برو برای خرید');

    const steps = [...panel.querySelectorAll('.detail-step-num')].map(
      (el) => el.textContent,
    );
    expect(steps).toEqual(['۱', '۲']);
  });

  it('hides the steps when another tab is open', async () => {
    const user = userEvent.setup();
    renderDetail();
    await screen.findByRole('tablist');

    await user.click(screen.getByRole('tab', { name: /داستان/ }));
    await waitFor(() => {
      expect(screen.queryByText('ظرفیت را انتخاب کن')).toBeNull();
    });
    expect(screen.queryByText('برو برای خرید')).toBeNull();
  });

  it('uses a Solar back icon instead of a text chevron', async () => {
    renderDetail();
    const back = await screen.findByRole('link', { name: 'بازگشت به لیست' });
    expect(back.querySelector('.solar-icon')).toBeTruthy();
    expect(back.textContent.trim()).toBe('');
  });

  it('hides the other-stores list when the best deal is the only offer', async () => {
    const { container } = renderDetail();
    await screen.findByText('برو برای خرید');
    expect(
      screen.queryByText(/قیمت بقیه فروشگاه‌ها را هم ببین/),
    ).toBeNull();
    expect(container.querySelector('.store-price-list')).toBeNull();
  });

  it('names FC 27 as فیفا ۲۷ for SEO copy', async () => {
    api.getGame.mockResolvedValueOnce({
      ...game,
      id: 'ps-ea-fc-27',
      title: 'EA Sports FC 27',
      titleFa: 'ای‌ای اسپورتس اف‌سی ۲۷',
    });
    render(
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
  });
});
