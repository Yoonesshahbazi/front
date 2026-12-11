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
    expect(screen.getByRole('link', { name: 'پشتیبانی' })).toHaveAttribute(
      'href',
      '/auth?next=%2Fsupport',
    );
  });

  it('selects only support when login was opened from the headset', () => {
    render(
      <MemoryRouter initialEntries={['/auth?next=%2Fsupport']}>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'پشتیبانی' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'ورود / ثبت‌نام' })).not.toHaveClass('active');
  });

  it('selects only the user link on the login page', () => {
    render(
      <MemoryRouter initialEntries={['/auth']}>
        <Header />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'ورود / ثبت‌نام' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'پشتیبانی' })).not.toHaveClass('active');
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
