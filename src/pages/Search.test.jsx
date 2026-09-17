import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Search from './Search';

const search = vi.fn();
const getGame = vi.fn();

vi.mock('../services/api', () => ({
  api: {
    search: (...args) => search(...args),
    getGame: (...args) => getGame(...args),
  },
}));

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/SolarIcon', () => ({
  default: () => null,
}));
vi.mock('../components/GameCard', () => ({
  default: ({ game }) => <div data-testid={`game-${game.id}`}>{game.title}</div>,
}));

function renderSearch(path = '/search?q=FC%2025') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/search" element={<Search />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Search page', () => {
  beforeEach(() => {
    search.mockReset();
    getGame.mockReset();
    getGame.mockResolvedValue(null);
    search.mockResolvedValue({
      results: [{ id: 'ps-fc-25', title: 'EA Sports FC 25', titleFa: 'اف سی' }],
      count: 1,
    });
  });

  it('shows a game-grid shimmer while results load', async () => {
    let resolveSearch;
    search.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveSearch = resolve;
        }),
    );
    renderSearch();
    expect(screen.getByTestId('game-grid-skeleton')).toBeInTheDocument();
    resolveSearch({
      results: [{ id: 'ps-fc-25', title: 'EA Sports FC 25', titleFa: 'اف سی' }],
      count: 1,
    });
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-fc-25')).toBeInTheDocument();
    });
  });

  it('loads results for q and shows count', async () => {
    renderSearch();
    await waitFor(() => {
      expect(search).toHaveBeenCalled();
      expect(screen.getByTestId('game-ps-fc-25')).toBeInTheDocument();
    });
    expect(screen.getByText(/۱ نتیجه/)).toBeInTheDocument();
    const call = search.mock.calls[0];
    expect(call[0]).toBe('FC 25');
    expect(call[1].storeKind).toBe('online');
  });

  it('submits local form and requests again', async () => {
    const user = userEvent.setup();
    renderSearch('/search');
    await user.type(screen.getByLabelText('جستجوی بازی'), 'اسپایدرمن');
    await user.click(screen.getByRole('button', { name: 'جستجو' }));
    await waitFor(() => {
      expect(search.mock.calls.some((c) => c[0] === 'اسپایدرمن')).toBe(true);
    });
  });

  it('shows empty guidance when q is missing', () => {
    renderSearch('/search');
    expect(screen.getByText(/چی می‌خوای پیدا کنی/)).toBeInTheDocument();
  });

  it('reads page from the query string', async () => {
    search.mockResolvedValue({
      results: [{ id: 'ps-fc-25', title: 'EA Sports FC 25', titleFa: 'اف سی' }],
      count: 40,
    });
    renderSearch('/search?q=FC%2025&page=2');
    await waitFor(() => {
      expect(search).toHaveBeenCalled();
    });
    expect(search.mock.calls[0][1]).toMatchObject({ page: 2 });
  });

  it('shows the GTA 6 legal buy path for GTA 6 queries', async () => {
    search.mockResolvedValue({
      results: [
        { id: 'ps-grand-theft-auto-v', title: 'Grand Theft Auto V' },
        { id: 'ps-gta-vi', title: 'GTA VI' },
      ],
      count: 2,
    });
    getGame.mockResolvedValue({
      id: 'ps-gta6',
      title: 'Grand Theft Auto VI',
    });
    renderSearch('/search?q=gta%206');
    expect(await screen.findByTestId('search-gta6-path')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /راهنمای جی‌تی‌ای ۶/ })).toHaveAttribute(
      'href',
      '/landing/gta6',
    );
    expect(screen.getByRole('link', { name: /ps-gta6/ })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(await screen.findByTestId('game-ps-gta6')).toBeInTheDocument();
    const cards = screen.getAllByTestId(/game-/);
    expect(cards[0]).toHaveAttribute('data-testid', 'game-ps-gta6');
    expect(getGame).toHaveBeenCalledWith('ps-gta6', null, { storeKind: 'online' });
    expect(screen.queryByTestId('game-ps-gta-vi')).toBeNull();
  });

  it('routes Lucia and Persian GTA 6 SEO queries to the buy-path hub', async () => {
    search.mockResolvedValue({ results: [], count: 0 });
    getGame.mockResolvedValue({
      id: 'ps-gta6',
      title: 'Grand Theft Auto VI',
    });
    renderSearch('/search?q=%D9%84%D9%88%D8%B3%DB%8C%D8%A7');
    expect(await screen.findByTestId('search-gta6-path')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /راهنمای جی‌تی‌ای ۶/ })).toHaveAttribute(
      'href',
      '/landing/gta6',
    );
  });

  it('does not refetch GTA 6 when search already returned the hub', async () => {
    search.mockResolvedValue({
      results: [{ id: 'ps-gta6', title: 'GTA 6' }],
      count: 1,
    });
    renderSearch('/search?q=gta%206');
    expect(await screen.findByTestId('game-ps-gta6')).toBeInTheDocument();
    expect(getGame).not.toHaveBeenCalled();
  });

  it('clears the query chip and returns to empty guidance', async () => {
    const user = userEvent.setup();
    renderSearch();
    await waitFor(() => {
      expect(search).toHaveBeenCalled();
    });
    expect(document.querySelector('.cm-field__search-chip-text')).toHaveTextContent(
      'FC 25',
    );
    await user.click(screen.getByRole('button', { name: 'حذف کلیدواژه' }));
    expect(screen.getByText(/چی می‌خوای پیدا کنی/)).toBeInTheDocument();
    expect(document.querySelector('.cm-field__search-chip')).toBeNull();
  });
});
