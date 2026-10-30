import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Gta6PriceBar from './Gta6PriceBar';
import { api } from '../../services/api';

vi.mock('../../services/api', () => ({
  api: {
    getGame: vi.fn(),
  },
}));

vi.mock('../../context/UserAuthContext', () => ({
  useUserAuth: () => ({ isAuthenticated: true, flash: vi.fn() }),
}));

const game = {
  id: 'ps-gta6',
  capacities: [{ id: 3, label: 'ظرفیت ۳ · فقط آنلاین' }],
  bestOffer: {
    price: 3499000,
    capacity: 3,
    storeId: 'overlord',
    productUrl: 'https://example.com/a',
    store: { nameFa: 'OVERLORD ZONE', deliveryDays: 1, logo: '/logo.webp' },
  },
  offers: [
    {
      price: 6620000,
      capacity: 3,
      storeId: 'young',
      productUrl: 'https://example.com/b',
      store: { nameFa: 'یانگ سنتر', deliveryDays: 1 },
    },
    {
      price: 3499000,
      capacity: 3,
      storeId: 'overlord',
      productUrl: 'https://example.com/a',
      store: {
        nameFa: 'OVERLORD ZONE',
        deliveryDays: 1,
        showCodeOnSite: true,
        referralCode: 'COREMEGA',
        userDiscountPercent: 5,
      },
    },
  ],
};

describe('Gta6PriceBar', () => {
  it('opens the store list as a bottom sheet and leaves the discount code out', async () => {
    api.getGame.mockResolvedValue(game);
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <div className="gta6-landing" />
        <Gta6PriceBar />
      </MemoryRouter>,
    );

    const open = await screen.findByRole('button', { name: 'لیست قیمت‌ها' });
    expect(open.querySelector('svg')).toBeNull();
    expect(screen.getByText('بهترین قیمت')).toBeInTheDocument();
    expect(screen.queryByText('OVERLORD ZONE')).toBeNull();
    expect(screen.queryByText(/تحویل/)).toBeNull();
    expect(screen.queryByText(/کد تخفیف/)).toBeNull();
    expect(screen.getByText('ظرفیت ۳')).toBeInTheDocument();

    await user.click(open);

    const sheet = await screen.findByRole('dialog', { name: 'لیست قیمت‌ها' });
    expect(sheet).toHaveClass('gta6-price-sheet');
    expect(sheet.querySelectorAll('.store-offer-row')).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: 'مشاهده' })).toHaveLength(2);
    expect(screen.getByText('یانگ سنتر')).toBeInTheDocument();
    expect(screen.queryByText(/کد تخفیف/)).toBeNull();
    expect(screen.queryByRole('button', { name: 'لیست قیمت‌ها' })).toBeNull();
  });

  it('swaps the best-price label for the discount box when the store has a code', async () => {
    api.getGame.mockResolvedValue({
      ...game,
      bestOffer: {
        ...game.bestOffer,
        store: {
          ...game.bestOffer.store,
          showCodeOnSite: true,
          referralCode: 'COREMEGA',
          userDiscountPercent: 5,
        },
      },
    });
    render(
      <MemoryRouter>
        <div className="gta6-landing" />
        <Gta6PriceBar />
      </MemoryRouter>,
    );

    expect(await screen.findByText('کد تخفیف 5٪')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'کپی' })).toBeInTheDocument();
    expect(screen.queryByText('بهترین قیمت')).toBeNull();
    expect(screen.queryByText('OVERLORD ZONE')).toBeNull();
    expect(screen.queryByText(/تحویل/)).toBeNull();
  });
});
