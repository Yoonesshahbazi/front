import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Terms from './Terms';

vi.mock('../components/Seo', () => ({ default: () => null }));

describe('Terms page', () => {
  it('explains store discount codes without a contact block', () => {
    render(
      <MemoryRouter>
        <Terms />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'قوانین و مقررات' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'کد تخفیف' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'درآمد کورمگا' })).toBeInTheDocument();
    expect(screen.getByText(/خرید از کورمگا حساب نمی‌شود/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'درباره ما' })).toHaveAttribute('href', '/about');
    expect(screen.queryByRole('heading', { name: 'تماس' })).toBeNull();
    expect(screen.queryByRole('link', { name: /0921|۰۹۲۱/ })).toBeNull();
    expect(screen.queryByRole('link', { name: '@coremega_game' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'تماس با ما' })).toBeNull();
    expect(screen.getByRole('heading', { name: 'پیگیری و مرجوعی' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'پشتیبانی' })).toHaveAttribute('href', '/support');
    expect(screen.getByText(/وجه خرید را برنمی‌گرداند/)).toBeInTheDocument();
  });
});

