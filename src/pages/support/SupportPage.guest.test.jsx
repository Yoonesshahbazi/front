import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SupportPage from './SupportPage';

vi.mock('../../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    isAuthenticated: false,
    loading: false,
    flash: vi.fn(),
  }),
}));

vi.mock('../../services/userApi', () => ({
  userApi: {
    supportNotices: vi.fn(),
  },
}));

vi.mock('../../components/Seo', () => ({ default: () => null }));
vi.mock('../../components/SolarIcon', () => ({
  default: ({ name }) => <span data-testid={`icon-${name}`} />,
}));

describe('SupportPage for a guest', () => {
  it('shows phone, email, hours, and the ticket desk without a login wall', () => {
    render(
      <MemoryRouter>
        <SupportPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'پشتیبانی' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /0921 085 3895/ })).toHaveAttribute(
      'href',
      'tel:+989210853895',
    );
    expect(screen.getByRole('link', { name: /info@coremega\.ir/ })).toHaveAttribute(
      'href',
      'mailto:info@coremega.ir',
    );
    expect(screen.getByText('هر روز، ۹ تا ۲۱، به وقت تهران')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /@coremega_support/ })).toHaveAttribute(
      'href',
      'https://t.me/coremega_support',
    );
    expect(screen.queryByText('پشتیبانی به تیکت شما پاسخ داد.')).toBeNull();
    expect(screen.getByRole('link', { name: 'جدید' })).toHaveAttribute(
      'href',
      '/auth?next=%2Fsupport%2Fnew',
    );
    expect(screen.getByRole('link', { name: 'مشاهده' })).toHaveAttribute(
      'href',
      '/auth?next=%2Fsupport%2Fconversations',
    );
  });
});