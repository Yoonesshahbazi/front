import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GameCard from './GameCard';

vi.mock('../context/CartContext', () => ({
  useCart: () => ({ has: () => false, add: () => {}, remove: () => {} }),
}));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({ isAuthenticated: false }),
  savePendingOrder: () => {},
}));

vi.mock('./MediaImage', () => ({
  default: ({ alt }) => <img alt={alt || ''} data-testid="cover" />,
}));

const baseGame = {
  id: 'ps-control',
  title: 'Control',
  titleFa: 'کنترل',
  console: 'playstation',
  cover: '/media/covers/control.webp',
  bestOffer: null,
};

describe('GameCard', () => {
  it('does not duplicate the title over a real cover image', () => {
    const { container } = render(
      <MemoryRouter>
        <GameCard game={baseGame} />
      </MemoryRouter>,
    );
    expect(container.querySelector('.cover-title')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Control' })).toBeInTheDocument();
    expect(screen.getByTestId('cover')).toHaveAttribute('alt', 'Control');
  });

  it('shows a cover-title fallback when there is no image', () => {
    const { container } = render(
      <MemoryRouter>
        <GameCard game={{ ...baseGame, cover: '' }} />
      </MemoryRouter>,
    );
    expect(container.querySelector('.cover-title')?.textContent).toBe('Control');
  });

  it('shows bare console logo png without chrome or compare CTA', () => {
    const { container } = render(
      <MemoryRouter>
        <GameCard game={baseGame} />
      </MemoryRouter>,
    );
    const logo = container.querySelector('.console-pill-logo');
    expect(logo).toHaveAttribute('src', '/icons/playstation.png');
    expect(logo).toHaveAttribute('alt', 'PlayStation');
    expect(container.querySelector('.console-pill')?.textContent?.trim()).toBe('');
    expect(container.textContent).not.toContain('مقایسه قیمت');
    expect(container.querySelector('.game-card-cta')).toBeNull();
  });

  it('sends GTA 6 alias cards to the canonical legal table', () => {
    render(
      <MemoryRouter>
        <GameCard
          game={{
            ...baseGame,
            id: 'ps-gta-vi',
            title: 'GTA VI',
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /GTA VI/ })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
  });

  it('shows the discount star opposite the title when affiliate code is live', () => {
    render(
      <MemoryRouter>
        <GameCard
          game={{
            ...baseGame,
            bestOffer: {
              price: 1290000,
              store: {
                nameFa: 'یانگ سنتر',
                showCodeOnSite: true,
                referralCode: 'COREMEGA',
                userDiscountPercent: 5,
              },
            },
          }}
        />
      </MemoryRouter>,
    );
    const star = screen.getByTestId('game-card-discount-star');
    expect(star).toHaveTextContent('5٪');
    expect(star).toHaveTextContent('تخفیف');
    expect(star.querySelector('.game-card-discount-star__pct')?.textContent).toBe(
      '5٪',
    );
    expect(star.querySelector('img')?.getAttribute('src')).toContain(
      '/patterns/discount-badge.png',
    );
  });

  it('hides the discount star when the store has no on-site code', () => {
    render(
      <MemoryRouter>
        <GameCard
          game={{
            ...baseGame,
            bestOffer: {
              price: 2490000,
              store: {
                nameFa: 'حاجی گیم',
                showCodeOnSite: false,
                referralCode: '',
                userDiscountPercent: 0,
              },
            },
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.queryByTestId('game-card-discount-star')).toBeNull();
  });

  it('hides the discount star when percent is zero even if a code exists', () => {
    render(
      <MemoryRouter>
        <GameCard
          game={{
            ...baseGame,
            bestOffer: {
              price: 1000000,
              store: {
                nameFa: 'یانگ سنتر',
                showCodeOnSite: true,
                referralCode: 'COREMEGA',
                userDiscountPercent: 0,
              },
            },
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.queryByTestId('game-card-discount-star')).toBeNull();
  });
});
