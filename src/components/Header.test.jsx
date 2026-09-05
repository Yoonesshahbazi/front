import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

vi.mock('../context/CartContext', () => ({
  useCart: () => ({ count: 0 }),
}));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    isAuthenticated: false,
    loading: false,
  }),
}));

vi.mock('./SolarIcon', () => ({ default: () => null }));

describe('Header', () => {
  it('links to the all-games page', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'بازی‌ها' })).toHaveAttribute(
      'href',
      '/games',
    );
  });

  it('shows the header search on the home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'جستجو' })).toHaveClass(
      'btn-search-icon',
    );
  });

  it('hides the header search while search results are showing', () => {
    render(
      <MemoryRouter initialEntries={['/search?q=fc 27']}>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('search')).toBeNull();
    expect(screen.queryByRole('searchbox')).toBeNull();
    expect(screen.queryByRole('button', { name: 'جستجو' })).toBeNull();
  });
});
