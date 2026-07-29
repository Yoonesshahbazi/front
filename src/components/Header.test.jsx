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
});
