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

  it('keeps the title in the glass panel when there is no cover image', () => {
    const { container } = render(
      <MemoryRouter>
        <GameCard game={{ ...baseGame, cover: '' }} />
      </MemoryRouter>,
    );
    expect(container.querySelector('.cover-title')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Control' })).toBeInTheDocument();
  });

  it('keeps console pill with logo and white compare CTA', () => {
    const { container } = render(
      <MemoryRouter>
        <GameCard game={baseGame} />
      </MemoryRouter>,
    );
    const pill = container.querySelector('.console-pill');
    expect(pill?.textContent).toContain('PlayStation');
    expect(pill?.querySelector('.console-pill-logo')).toHaveAttribute(
      'src',
      '/icons/playstation.png',
    );
    expect(container.querySelector('.game-card-cta')?.textContent).toBe('مقایسه قیمت');
    expect(container.querySelector('.game-card-glass')).toBeTruthy();
  });

  it('shows Xbox logo for xbox games', () => {
    const { container } = render(
      <MemoryRouter>
        <GameCard game={{ ...baseGame, console: 'xbox' }} />
      </MemoryRouter>,
    );
    expect(container.querySelector('.console-pill-logo')).toHaveAttribute(
      'src',
      '/icons/xbox.png',
    );
    expect(container.querySelector('.console-pill')?.textContent).toContain('Xbox');
  });
});
