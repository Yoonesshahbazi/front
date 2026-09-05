import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('shows the previous keyword as a chip with a clear control', () => {
    render(
      <MemoryRouter initialEntries={['/search?q=fc 27']}>
        <Header />
      </MemoryRouter>,
    );
    expect(document.querySelector('.cm-field__search-chip-text')).toHaveTextContent(
      'fc 27',
    );
    expect(screen.getByRole('button', { name: 'حذف کلیدواژه' })).toBeInTheDocument();
  });

  it('clears the keyword chip from the header search field', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/search?q=fc 27']}>
        <Header />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole('button', { name: 'حذف کلیدواژه' }));
    expect(document.querySelector('.cm-field__search-chip')).toBeNull();
    expect(screen.getByLabelText('جستجوی بازی')).toHaveValue('');
  });
});
