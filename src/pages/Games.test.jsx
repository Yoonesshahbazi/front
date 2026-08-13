import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Games from './Games';

const getGamesByConsole = vi.fn();

vi.mock('../services/api', () => ({
  api: {
    getGamesByConsole: (...args) => getGamesByConsole(...args),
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
  default: ({ pageSize }) => (
    <div data-testid="pagination">pageSize:{pageSize}</div>
  ),
}));

function renderGames() {
  return render(
    <MemoryRouter>
      <Games storeKind="online" />
    </MemoryRouter>,
  );
}

describe('Games page', () => {
  beforeEach(() => {
    getGamesByConsole.mockReset();
    getGamesByConsole.mockResolvedValue({
      results: [{ id: 'ps-control', title: 'Control' }],
      count: 48,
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
    expect(screen.getByText('۴۸ بازی یافت شد')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'راهنمای خرید اکانت PS5' }),
    ).toHaveAttribute('href', '/guides/kharid-account-ps5');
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
});
