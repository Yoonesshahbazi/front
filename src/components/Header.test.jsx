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

  it('uses an icon-only search submit with aria-label', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );
    const btn = screen.getByRole('button', { name: 'جستجو' });
    expect(btn).toHaveClass('btn-search-icon');
    expect(btn.textContent.trim()).toBe('');
  });
});
