import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Search from './Search';

const search = vi.fn();

vi.mock('../services/api', () => ({
  api: {
    search: (...args) => search(...args),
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
    search.mockResolvedValue({
      results: [{ id: 'ps-fc-25', title: 'EA Sports FC 25', titleFa: 'اف سی' }],
      count: 1,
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
});
