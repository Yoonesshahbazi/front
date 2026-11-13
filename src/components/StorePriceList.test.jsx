import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import StorePriceList from './StorePriceList';

const auth = vi.hoisted(() => ({ isAuthenticated: true, flash: vi.fn() }));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => auth,
}));

const offers = [
  {
    price: 1450000,
    capacity: 3,
    storeId: 'hajigame',
    productUrl: 'https://hajigame.ir/product/mk1/',
    store: {
      nameFa: 'حاجی گیم',
      logo: '/stores/hajigame.webp',
      deliveryDays: 2,
    },
  },
];

describe('StorePriceList', () => {
  it('lays a store row out like a list item with plain delivery text', () => {
    const { container } = render(
      <MemoryRouter>
        <StorePriceList offers={offers} gameId="ps-mk1-definitive" />
      </MemoryRouter>,
    );

    const list = container.querySelector('.store-price-list--flat');
    expect(list).toBeTruthy();
    expect(container.querySelector('.store-offer-row__logo')).toBeTruthy();
    expect(screen.getByText('حاجی گیم')).toBeInTheDocument();
    const delivery = container.querySelector('.store-offer-row__delivery');
    expect(delivery).toHaveTextContent('تحویل ۲ روزه');
    expect(container.querySelector('.delivery-chip')).toBeNull();
    const go = screen.getByRole('button', { name: 'مشاهده' });
    expect(go).toHaveClass('store-offer-row__go');
    const aside = container.querySelector('.store-offer-row__aside');
    expect(aside?.firstElementChild).toContainElement(go);
  });

  it('uses the animated discount box instead of the badge and raw code', () => {
    const { container } = render(
      <MemoryRouter>
        <StorePriceList
          offers={[
            {
              ...offers[0],
              storeId: 'gamaloop',
              store: {
                nameFa: 'گامالوپ',
                deliveryDays: 2,
                showCodeOnSite: true,
                referralCode: 'COREMEGA',
                userDiscountPercent: 5,
              },
            },
          ]}
          gameId="ps-mk1-definitive"
        />
      </MemoryRouter>,
    );

    const aside = container.querySelector('.store-offer-row__aside');
    const box = aside.querySelector('.affiliate-code-chip--box');
    expect(aside.lastElementChild).toBe(box);
    expect(box).not.toHaveClass('affiliate-code-chip--static');
    expect(box.className).toContain('affiliate-code-chip--box');
    expect(box).toHaveTextContent('کد تخفیف 5٪');
    expect(box.querySelector('.affiliate-code-chip__code')).toHaveTextContent('COREMEGA');
    expect(screen.getByText('COREMEGA')).toBeInTheDocument();
    expect(container.querySelector('.affiliate-tag')).toBeNull();
    expect(screen.getByRole('button', { name: 'کپی' })).toBeInTheDocument();
  });

  it('can hide the discount code', () => {
    render(
      <MemoryRouter>
        <StorePriceList
          hideAffiliate
          offers={[
            {
              ...offers[0],
              store: {
                nameFa: 'گامالوپ',
                deliveryDays: 2,
                showCodeOnSite: true,
                referralCode: 'COREMEGA',
                userDiscountPercent: 5,
              },
            },
          ]}
          gameId="ps-mk1-definitive"
        />
      </MemoryRouter>,
    );
    expect(screen.queryByText(/کد تخفیف/)).toBeNull();
    expect(screen.queryByRole('button', { name: 'کپی' })).toBeNull();
    expect(screen.getByRole('button', { name: 'مشاهده' })).toBeInTheDocument();
  });
});
