import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Store from './Store';

const getStore = vi.fn();
const getGames = vi.fn();
const getStores = vi.fn();

vi.mock('../services/api', () => ({
  api: {
    getStore: (...args) => getStore(...args),
    getGames: (...args) => getGames(...args),
    getStores: (...args) => getStores(...args),
    toggleStoreLike: vi.fn(),
  },
}));

vi.mock('../components/Seo', () => ({
  default: ({ title, description }) => (
    <div data-testid="seo" data-title={title} data-description={description} />
  ),
}));
vi.mock('../components/JsonLd', () => ({ default: () => null }));
vi.mock('../components/GameCard', () => ({
  default: ({ game }) => <div data-testid={`game-${game.id}`}>{game.title}</div>,
}));
vi.mock('../components/EmptyState', () => ({
  default: ({ title }) => <div>{title}</div>,
}));
vi.mock('../components/Pagination', () => ({
  default: ({ page, onChange }) => (
    <div data-testid="pagination">
      <span>page:{page}</span>
      <button type="button" onClick={() => onChange(page + 1)}>
        بعدی
      </button>
    </div>
  ),
}));
vi.mock('../components/StoreFavicon', () => ({ default: () => null }));
vi.mock('../components/StoreActiveBar', () => ({
  default: ({ store }) => (
    <div data-testid="store-bar">{store.nameFa || store.name}</div>
  ),
}));
vi.mock('../utils/visitorKey', () => ({
  getVisitorKey: () => 'test-visitor-key-12',
}));

function renderStore(path = '/store/hajigame') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/store/:id" element={<Store />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Store hub page', () => {
  beforeEach(() => {
    getStore.mockReset();
    getGames.mockReset();
    getStores.mockReset();
    getStore.mockResolvedValue({
      id: 'hajigame',
      name: 'HajiGame',
      nameFa: 'حاجی گیم',
      storeKind: 'online',
      logo: '/stores/hajigame.png',
      entryUrl: 'https://hajigame.ir/',
      deliveryLabel: 'تحویل تا ۲ روز',
    });
    getGames.mockResolvedValue({
      results: [{ id: 'ps-control', title: 'Control' }],
      count: 1,
    });
  });

  it('loads store hub and games filtered by store id', async () => {
    renderStore('/store/hajigame');
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'حاجی گیم' })).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-control')).toBeInTheDocument();
    });
    expect(getStore).toHaveBeenCalledWith('hajigame', expect.any(Object));
    expect(getGames.mock.calls[0][0]).toMatchObject({
      store: 'hajigame',
      storeKind: 'online',
      pageSize: 24,
    });
    expect(screen.getByTestId('store-bar')).toHaveTextContent('حاجی گیم');
    expect(screen.getByRole('link', { name: 'دراگون شاپ' })).toHaveAttribute(
      'href',
      '/store/dragonshop',
    );
  });

  it('sets Yung Center comparison title and description', async () => {
    getStore.mockResolvedValue({
      id: 'yungcenter',
      nameFa: 'یانگ سنتر',
      storeKind: 'online',
    });
    renderStore('/store/yungcenter');
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'یانگ سنتر' })).toBeInTheDocument();
    });
    const seo = screen.getByTestId('seo');
    expect(seo).toHaveAttribute(
      'data-title',
      'مقایسه قیمت اکانت یانگ سنتر کنار بقیه فروشگاه‌ها',
    );
    expect(seo).toHaveAttribute(
      'data-description',
      'قیمت اکانت قانونی یانگ سنتر را کنار بقیه فروشگاه‌ها می‌بینی.',
    );
  });

  it('shows not-found when store API fails', async () => {
    getStore.mockRejectedValue(new Error('404'));
    renderStore('/store/missing');
    await waitFor(() => {
      expect(screen.getByText('فروشگاه یافت نشد')).toBeInTheDocument();
    });
    expect(getGames).not.toHaveBeenCalled();
  });

  it('falls back to store list when detail endpoint is missing', async () => {
    getStore.mockRejectedValue(new Error('404'));
    getStores.mockResolvedValue([
      {
        id: 'hajigame',
        nameFa: 'حاجی گیم',
        storeKind: 'online',
      },
    ]);
    renderStore('/store/hajigame');
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'حاجی گیم' })).toBeInTheDocument();
    });
    expect(getStores).toHaveBeenCalled();
  });
});
