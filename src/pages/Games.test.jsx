import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, RouterProvider, createMemoryRouter, useSearchParams } from 'react-router-dom';
import Games from './Games';

const getGamesByConsole = vi.fn();
const getGame = vi.fn();

vi.mock('../services/api', () => ({
  api: {
    getGamesByConsole: (...args) => getGamesByConsole(...args),
    getGame: (...args) => getGame(...args),
  },
}));

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/ChannelTabs', () => ({
  default: () => <div data-testid="channel-tabs" />,
}));
vi.mock('../components/GameCard', () => ({
  default: ({ game }) => <div data-testid={`game-${game.id}`}>{game.title}</div>,
}));
vi.mock('../components/EmptyState', () => ({
  default: ({ title }) => <div>{title}</div>,
}));
vi.mock('../components/Pagination', () => ({
  default: ({ page, pageSize, onChange }) => (
    <div data-testid="pagination">
      <span>
        page:{page} pageSize:{pageSize}
      </span>
      <button type="button" onClick={() => onChange(page + 1)}>
        بعدی
      </button>
    </div>
  ),
}));

function QueryProbe() {
  const [params] = useSearchParams();
  return <div data-testid="qs">{params.toString()}</div>;
}

function renderGames(path = '/games') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <QueryProbe />
      <Games storeKind="online" />
    </MemoryRouter>,
  );
}

describe('Games page', () => {
  beforeEach(() => {
    getGamesByConsole.mockReset();
    getGame.mockReset();
    getGame.mockResolvedValue(null);
    getGamesByConsole.mockResolvedValue({
      results: [{ id: 'ps-control', title: 'Control' }],
      count: 48,
    });
  });

  it('shows a game-grid shimmer while the catalog loads', async () => {
    let resolveGames;
    getGamesByConsole.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveGames = resolve;
        }),
    );
    renderGames();
    expect(screen.getByTestId('game-grid-skeleton')).toBeInTheDocument();
    resolveGames({
      results: [{ id: 'ps-control', title: 'Control' }],
      count: 48,
    });
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-control')).toBeInTheDocument();
    });
  });

  it('requests 24 games per page and announces the result count', async () => {
    renderGames();
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-control')).toBeInTheDocument();
    });
    expect(getGamesByConsole.mock.calls[0][1]).toMatchObject({
      page: 1,
      pageSize: 24,
      storeKind: 'online',
    });
    expect(screen.getByTestId('pagination')).toHaveTextContent('pageSize:24');
    expect(screen.getByTestId('pagination')).toHaveTextContent('page:1');
    expect(screen.getByText('۴۸ بازی یافت شد')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'راهنمای خرید اکانت PS5' }),
    ).toHaveAttribute('href', '/guides/kharid-account-ps5');
    expect(screen.getByRole('link', { name: 'مسیر خرید GTA 6' })).toHaveAttribute(
      'href',
      '/landing/gta6',
    );
    expect(screen.getByRole('link', { name: 'جدول قیمت جی‌تی‌ای ۶' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
  });

  it('refilters by console and keeps the live status region', async () => {
    const user = userEvent.setup();
    renderGames();
    await waitFor(() => expect(getGamesByConsole).toHaveBeenCalled());
    await user.click(screen.getByRole('button', { name: 'PlayStation' }));
    await waitFor(() => {
      expect(getGamesByConsole.mock.calls.at(-1)[0]).toBe('playstation');
    });
    expect(screen.getByRole('button', { name: 'PlayStation' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('reads page from the query string so refresh keeps the list page', async () => {
    renderGames('/games?page=2');
    await waitFor(() => {
      expect(getGamesByConsole.mock.calls[0][1]).toMatchObject({ page: 2 });
    });
    expect(screen.getByTestId('pagination')).toHaveTextContent('page:2');
  });

  it('writes page into the URL so Back steps one pagination page', async () => {
    const user = userEvent.setup();
    renderGames('/games');
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-control')).toBeInTheDocument();
    });
    await user.click(screen.getByRole('button', { name: 'بعدی' }));
    await waitFor(() => {
      expect(screen.getByTestId('qs').textContent).toContain('page=2');
    });
    await waitFor(() => {
      expect(getGamesByConsole.mock.calls.at(-1)[1]).toMatchObject({ page: 2 });
    });
  });

  it('drops page from the URL when the console filter changes', async () => {
    const user = userEvent.setup();
    renderGames('/games?page=3');
    await waitFor(() => expect(getGamesByConsole).toHaveBeenCalled());
    await user.click(screen.getByRole('button', { name: 'PlayStation' }));
    await waitFor(() => {
      expect(screen.getByTestId('qs').textContent).not.toContain('page=');
      expect(screen.getByTestId('qs').textContent).toContain('console=playstation');
    });
  });

  it('browser back restores the previous pagination page', async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(
      [
        {
          path: '/games',
          element: (
            <>
              <QueryProbe />
              <Games storeKind="online" />
            </>
          ),
        },
      ],
      { initialEntries: ['/games'] },
    );
    render(<RouterProvider router={router} />);
    await waitFor(() => {
      expect(screen.getByTestId('game-ps-control')).toBeInTheDocument();
    });
    await user.click(screen.getByRole('button', { name: 'بعدی' }));
    await waitFor(() => {
      expect(router.state.location.search).toBe('?page=2');
    });
    await router.navigate(-1);
    await waitFor(() => {
      expect(router.state.location.search).toBe('');
      expect(getGamesByConsole.mock.calls.at(-1)[1]).toMatchObject({ page: 1 });
    });
  });

  it('pins the GTA 6 legal table on the first online page', async () => {
    getGame.mockResolvedValue({ id: 'ps-gta6', title: 'Grand Theft Auto VI' });
    renderGames();
    expect(await screen.findByTestId('game-ps-gta6')).toBeInTheDocument();
    const cards = screen.getAllByTestId(/game-/);
    expect(cards[0]).toHaveAttribute('data-testid', 'game-ps-gta6');
  });
});
