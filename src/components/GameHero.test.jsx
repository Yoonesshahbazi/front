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
};

describe('GameHero', () => {
  it('keeps a single h1 with the price headline', () => {
    render(<GameHero game={baseGame} bestOffer={null} />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('قیمت اکانت Painkiller');
  });

  it('shows the console logo png and compact meta chips', () => {
    const { container } = render(<GameHero game={baseGame} bestOffer={null} />);
    const logo = container.querySelector('.game-hero-console');
    expect(logo).toHaveAttribute('src', '/icons/playstation.png');
    expect(logo).toHaveAttribute('alt', 'PlayStation');
    expect(container.querySelector('.game-hero-eyebrow')?.textContent).toBe(
      'پین‌کیلر · 2025 · PlayStation',
    );
    expect(screen.getByText('اکانت قانونی')).toBeInTheDocument();
    expect(screen.getByText('PS5')).toBeInTheDocument();
  });

  it('renders the best price or an unavailable note', () => {
    const { container, rerender } = render(
      <GameHero
        game={baseGame}
        bestOffer={{ price: 1180000, store: { nameFa: 'نخل مارکت' } }}
      />,
    );
    expect(container.querySelector('.price')?.textContent).toMatch(/تومان/);
    expect(screen.getByText('نخل مارکت')).toBeInTheDocument();

    rerender(<GameHero game={baseGame} bestOffer={null} />);
    expect(screen.getByText('فعلاً ناموجود')).toBeInTheDocument();
  });

  it('does not duplicate the title over the cover art', () => {
    const { container } = render(<GameHero game={baseGame} bestOffer={null} />);
    expect(container.querySelector('.cover-title')).toBeNull();
    expect(screen.getByTestId('cover')).toHaveAttribute('alt', '');
  });
});
