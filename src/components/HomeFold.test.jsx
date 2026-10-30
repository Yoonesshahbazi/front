import { describe, expect, it, vi, afterEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import HomeFold, { HOME_FOLD_POSTER, HOME_FOLD_VIDEO, scrollToGameList } from './HomeFold';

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

  it('plays the teaser video full-bleed, including the ending logo', () => {
    mockMotion(false);
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const video = container.querySelector('video.home-fold-video');
    expect(container.querySelector('.home-fold')).toBeTruthy();
    expect(container.querySelector('.banner-carousel')).toBeNull();
    expect(video).toHaveAttribute('src', HOME_FOLD_VIDEO);
    expect(video).toHaveAttribute('autoplay');
    expect(video.muted).toBe(true);
    expect(video).toHaveAttribute('loop');
    expect(container.querySelector('.home-fold-poster')).toHaveAttribute(
      'src',
      HOME_FOLD_POSTER,
    );
    expect(container.querySelector('.home-fold-matte')).toHaveAttribute(
      'src',
      '/hero/home-fold-matte.png',
    );
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مشاهده بازی‌ها' })).toHaveAttribute(
      'href',
      '#home-games',
    );
    expect(video).not.toHaveClass('is-city');
    fireEvent.timeUpdate(video, { target: { currentTime: 0.2 } });
    expect(video).not.toHaveClass('is-city');
    Object.defineProperty(video, 'currentTime', { configurable: true, value: 1.4 });
    fireEvent.timeUpdate(video);
    expect(video).toHaveClass('is-city');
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
