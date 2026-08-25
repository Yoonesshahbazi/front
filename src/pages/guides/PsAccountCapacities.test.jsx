import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PsAccountCapacities from './PsAccountCapacities';

vi.mock('../../components/Seo', () => ({ default: () => null }));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));

describe('PsAccountCapacities guide', () => {
  it('sends GTA 6 shoppers back to the legal buy path', () => {
    render(
      <MemoryRouter>
        <PsAccountCapacities />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'ظرفیت جی‌تی‌ای ۶' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'جدول قیمت GTA 6' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(
      screen.getByRole('link', { name: 'خرید قانونی جی‌تی‌ای ۶' }),
    ).toHaveAttribute('href', '/guides/gta-6');
  });
});
