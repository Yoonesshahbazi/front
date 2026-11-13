import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import GameHero from './GameHero';

vi.mock('./MediaImage', () => ({
  default: ({ alt }) => <img alt={alt || ''} data-testid="cover" />,
}));

const baseGame = {
  id: 'ps-painkiller',
  title: 'Painkiller',
  titleFa: 'پین‌کیلر',
  console: 'playstation',
  cover: '/media/covers/painkiller.webp',
  releaseYear: 2025,
  legalAccount: true,
  platforms: ['ps5'],
  score: 8.1,
};

describe('GameHero', () => {
  it('keeps a single h1 with the game title only', () => {
    render(<GameHero game={baseGame} bestOffer={null} />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Painkiller');
    expect(headings[0]).not.toHaveTextContent('قیمت اکانت');
  });

  it('shows full-cover backdrop without inset poster and Zarfilm-like facts', () => {
    const { container } = render(<GameHero game={baseGame} bestOffer={null} />);
    expect(container.querySelector('.game-hero--cinema')).toBeTruthy();
    expect(container.querySelector('.game-hero-poster')).toBeNull();
    expect(container.querySelector('.game-hero-stage--solo')).toBeTruthy();
    expect(container.querySelector('.game-hero-backdrop')).toBeTruthy();
    expect(container.querySelectorAll('[data-testid="cover"]')).toHaveLength(1);
    expect(screen.getByText('پین‌کیلر')).toBeInTheDocument();
    const logo = container.querySelector('.game-hero-console');
    expect(logo).toHaveAttribute('src', '/icons/playstation.png');

    const facts = screen.getByLabelText('مشخصات بازی');
    expect(facts).toHaveTextContent('اکانت قانونی');
    expect(facts).toHaveTextContent('PS5');
    expect(facts).toHaveTextContent('2025');
    expect(facts).toHaveTextContent('PlayStation');
    expect(facts).toHaveTextContent(/8\.1\/10/);
    expect(container.querySelector('.game-hero-meta')).toBeNull();
  });

  it('does not show best price under the title', () => {
    render(
      <GameHero
        game={baseGame}
        bestOffer={{ price: 1180000, store: { nameFa: 'نخل مارکت' } }}
      />,
    );
    expect(screen.queryByText('نخل مارکت')).toBeNull();
    expect(screen.queryByText(/تومان/)).toBeNull();
  });

  it('notes unavailable stock when there is no offer', () => {
    render(<GameHero game={baseGame} bestOffer={null} />);
    expect(screen.getByText('فعلاً ناموجود')).toBeInTheDocument();
  });

  it('pins the discount star on the hero frame with the given percent', () => {
    const { container } = render(
      <GameHero game={baseGame} bestOffer={{ price: 1 }} discountPercent="5" />,
    );
    const star = screen.getByTestId('game-cover-discount-star');
    expect(star).toHaveTextContent('5٪');
    expect(star).toHaveTextContent('تخفیف');
    expect(star.querySelector('.game-cover-discount-star__pct')?.textContent).toBe(
      '5٪',
    );
    expect(star.querySelector('img')?.getAttribute('src')).toContain(
      '/patterns/discount-badge.png',
    );
    expect(container.querySelector('.game-hero')).toContainElement(star);
    expect(container.querySelector('.game-hero-backdrop')).not.toContainElement(
      star,
    );
  });

  it('hides the cover discount star when percent is zero', () => {
    render(<GameHero game={baseGame} bestOffer={{ price: 1 }} discountPercent={0} />);
    expect(screen.queryByTestId('game-cover-discount-star')).toBeNull();
  });
});
