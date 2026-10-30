import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomeFold, {
  HOME_FOLD_POSTER,
  HOME_FOLD_START,
  HOME_FOLD_VIDEO,
  scrollToGameList,
  shouldHandOff,
  shouldPrimeStandby,
} from './HomeFold';

function mockMotion(reduce) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: Boolean(reduce) && String(query).includes('reduce'),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

describe('HomeFold', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('plays the teaser from the first frame and keeps a standby copy for the loop', () => {
    mockMotion(false);
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const videos = container.querySelectorAll('video.home-fold-video');
    expect(container.querySelector('.home-fold')).toBeTruthy();
    expect(container.querySelector('.banner-carousel')).toBeNull();
    expect(videos).toHaveLength(2);
    expect(videos[0]).toHaveAttribute('src', HOME_FOLD_VIDEO);
    expect(videos[0]).toHaveAttribute('preload', 'none');
    expect(videos[1]).not.toHaveAttribute('src');
    expect(videos[1]).toHaveAttribute('preload', 'none');
    expect(videos[0]).not.toHaveAttribute('autoplay');
    expect(videos[0].muted).toBe(true);
    expect(videos[0]).not.toHaveAttribute('loop');
    expect(videos[0]).not.toHaveClass('is-front');
    expect(videos[1]).not.toHaveAttribute('autoplay');
    expect(container.querySelector('.home-fold-poster')).toBeNull();
    expect(container.querySelector('.home-fold-matte')).toHaveAttribute(
      'src',
      '/hero/home-fold-matte.png',
    );
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مشاهده بازی‌ها' })).toHaveAttribute(
      'href',
      '#home-games',
    );
  });

  it('primes the standby before the clip ends and hands off only once it is painting', () => {
    const front = { paused: false, duration: 7.1, currentTime: 6.8 };
    const cold = { paused: true, currentTime: 0, readyState: 0 };
    expect(shouldPrimeStandby(front, cold)).toBe(true);
    expect(shouldHandOff(front, cold)).toBe(false);

    const opening = { paused: false, currentTime: 0.05, readyState: 3 };
    expect(shouldPrimeStandby(front, opening)).toBe(false);
    expect(shouldHandOff({ ...front, currentTime: 7.02 }, opening)).toBe(false);

    const warm = { paused: false, currentTime: HOME_FOLD_START + 0.05, readyState: 3 };
    expect(shouldPrimeStandby(front, warm)).toBe(false);
    expect(shouldHandOff({ ...front, currentTime: 7.02 }, warm)).toBe(true);
    expect(shouldHandOff({ ...front, currentTime: 2 }, warm)).toBe(false);
  });

  it('starts on the city and keeps the opening still hidden', () => {
    mockMotion(false);
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const front = container.querySelector('video.home-fold-video');
    Object.defineProperty(front, 'readyState', { configurable: true, get: () => 4 });
    front.dispatchEvent(new Event('loadedmetadata'));
    expect(front.currentTime).toBe(HOME_FOLD_START);
    expect(front).toHaveClass('is-front');
    expect(container.querySelector('.home-fold')).toHaveClass('is-playing');
    expect(front.currentTime).toBeGreaterThan(2);
  });

  it('scrolls to the game list from the hero cue', () => {
    const target = document.createElement('div');
    target.id = 'home-games';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);
    const event = { preventDefault: vi.fn() };
    scrollToGameList(event);
    expect(event.preventDefault).toHaveBeenCalled();
    expect(target.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
    target.remove();
  });

  it('keeps a still poster when motion is reduced', () => {
    mockMotion(true);
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('.home-fold-poster')).toHaveAttribute(
      'src',
      HOME_FOLD_POSTER,
    );
  });
});
