import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BannerCarousel from './BannerCarousel';

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({ isAuthenticated: false }),
}));

vi.mock('./MediaImage', () => ({
  default: ({ alt }) => <img alt={alt || ''} />,
}));

const telegramSlide = {
  id: 'campaign-telegram',
  kind: 'campaign',
  title: 'Coremega on Telegram',
  titleFa: 'کانال تلگرامی کورمگا فعال شد',
  banner: '/banners/campaign-telegram.webp',
  label: 'تلگرام',
  linkUrl: 'https://t.me/coremega_game',
  storeId: null,
  gameId: null,
};

const blogSlide = {
  id: 'campaign-gta6',
  kind: 'campaign',
  title: 'Grand Theft Auto VI',
  titleFa: 'جی‌تی‌ای ۶',
  banner: '/banners/gta-6.webp',
  label: 'جی‌تی‌ای',
  linkUrl: '/blog/gheymat-account-gta-6',
};

function renderCarousel(slides) {
  return render(
    <MemoryRouter>
      <BannerCarousel slides={slides} />
    </MemoryRouter>,
  );
}

describe('BannerCarousel', () => {
  it('links an absolute campaign url straight to the external channel', () => {
    const { container } = renderCarousel([telegramSlide]);
    const link = container.querySelector('a.carousel-slide');
    expect(link).toHaveAttribute('href', 'https://t.me/coremega_game');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('keeps the telegram slide bare — artwork already carries the copy', () => {
    const { container } = renderCarousel([telegramSlide]);
    expect(container.querySelector('.carousel-campaign-label')).toBeNull();
    expect(container.querySelector('.carousel-caption.is-visible')).toBeNull();
  });

  it('keeps on-site campaigns on the router', () => {
    const { container } = renderCarousel([blogSlide]);
    const link = container.querySelector('a.carousel-slide');
    expect(link).toHaveAttribute('href', '/blog/gheymat-account-gta-6');
    expect(link).not.toHaveAttribute('target');
    expect(screen.getByText('مشاهده مقاله کمپین')).toBeInTheDocument();
    expect(container.querySelector('.carousel-campaign-label')).not.toBeNull();
  });
});
