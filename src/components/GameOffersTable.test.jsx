import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import GameOffersTable from './GameOffersTable';

vi.mock('./StoreFavicon', () => ({
  default: () => <span data-testid="favicon" />,
}));

const offers = [
  {
    storeId: 'yungcenter',
    capacity: 1,
    price: 1290000,
    inStock: true,
    store: {
      nameFa: 'یانگ سنتر',
      logo: '/x.png',
      showCodeOnSite: true,
      referralCode: 'COREMEGA',
    },
  },
];

describe('GameOffersTable', () => {
  it('keeps store column to logo + name only, without badge clutter', () => {
    const { container } = render(
      <GameOffersTable offers={offers} bestStoreId="yungcenter" />,
    );
    expect(screen.getByText('یانگ سنتر')).toBeInTheDocument();
    expect(screen.getByTestId('favicon')).toBeInTheDocument();
    expect(screen.queryByText('بهترین')).toBeNull();
    expect(screen.queryByText(/کد تخفیف/)).toBeNull();
    expect(container.querySelector('.game-offers-best')).toBeNull();
    expect(container.querySelector('.affiliate-tag')).toBeNull();
  });
});
