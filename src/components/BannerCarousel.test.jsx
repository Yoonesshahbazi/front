import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BannerCarousel, {
  openExternalCampaign,
  telegramDeepLink,
} from './BannerCarousel';

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({ isAuthenticated: false }),
}));

vi.mock('./MediaImage', () => ({
  default: ({ alt }) => <img alt={alt || ''} />,
}));

const telegramSlide = {
  id: 'campaign-cm-channel',
  kind: 'campaign',
  title: 'Coremega on Telegram',
  titleFa: 'کانال تلگرامی کورمگا فعال شد',
  banner: '/banners/campaign-cm-channel.webp',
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

describe('telegramDeepLink', () => {
  it('maps t.me handles to tg:// resolve links', () => {
    expect(telegramDeepLink('https://t.me/coremega_game')).toBe(
      'tg://resolve?domain=coremega_game',
    );
  });
});

describe('BannerCarousel', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders telegram campaigns as a tappable button slide', () => {
    const { container } = renderCarousel([telegramSlide]);
    const btn = container.querySelector('button.carousel-slide');
    expect(btn).not.toBeNull();
    expect(container.querySelector('a.carousel-slide')).toBeNull();
    expect(btn).toHaveAttribute(
      'aria-label',
      'کانال تلگرامی کورمگا فعال شد',
    );
  });

  it('openExternalCampaign prefers tg:// then falls back to https', () => {
    const calls = [];
    const loc = {
      set href(v) {
        calls.push(v);
      },
      get href() {
        return calls[calls.length - 1] || '';
      },
    };
    const original = window.location;
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: loc,
    });
    openExternalCampaign('https://t.me/coremega_game');
    expect(calls[0]).toBe('tg://resolve?domain=coremega_game');
    vi.advanceTimersByTime(700);
    expect(calls).toContain('https://t.me/coremega_game');
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: original,
    });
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

  it('marks on-site campaign caption for mobile scrim styling', () => {
    const { container } = renderCarousel([blogSlide]);
    const caption = container.querySelector('.carousel-caption');
    expect(caption?.className).toContain('is-visible');
    expect(caption?.className).toContain('is-campaign');
  });
});

describe('openExternalCampaign', () => {
  it('no-ops on empty urls', () => {
    expect(() => openExternalCampaign('')).not.toThrow();
  });
});
