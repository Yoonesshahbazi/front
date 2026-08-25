import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LegalPsAccounts from './LegalPsAccounts';

vi.mock('../../components/Seo', () => ({ default: () => null }));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));

describe('LegalPsAccounts landing', () => {
  it('targets legal-account intent with clear CTAs', () => {
    render(
      <MemoryRouter>
        <LegalPsAccounts />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'اکانت قانونی چیست؟' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'مقایسه قیمت اکانت قانونی' }),
    ).toHaveAttribute('href', '/games');
    expect(screen.getByRole('link', { name: 'ظرفیت ۱، ۲ و ۳' })).toHaveAttribute(
      'href',
      '/guides/ps-account-capacities',
    );
    expect(screen.getByRole('link', { name: 'خرید اکانت PS5' })).toHaveAttribute(
      'href',
      '/guides/kharid-account-ps5',
    );
    expect(screen.getByRole('link', { name: 'فیفا ۲۷' })).toHaveAttribute(
      'href',
      '/guides/fc-27',
    );
    expect(screen.getByText('Coremega اکانت می‌فروشد؟')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'راهنمای GTA 6' })).toHaveAttribute(
      'href',
      '/guides/gta-6',
    );
    expect(
      screen.getByRole('link', { name: 'جدول قیمت اکانت قانونی' }),
    ).toHaveAttribute('href', '/game/ps-gta6');
  });
});
