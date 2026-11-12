import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomeFold, {
  HOME_FOLD_GIF,
  HOME_FOLD_POSTER,
  parkHeroGif,
  scrollToGameList,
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
    document.getElementById('cm-hero-gif')?.remove();
    document.getElementById('cm-hero-park')?.remove();
    document.getElementById('root')?.remove();
    vi.restoreAllMocks();
  });

  it('plays the fold GIF from the first frame, with no still and no video', () => {
    mockMotion(false);
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const gifs = container.querySelectorAll('img.home-fold-gif');
    expect(container.querySelector('.home-fold')).toBeTruthy();
    expect(container.querySelector('.banner-carousel')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
    expect(gifs).toHaveLength(1);
    expect(gifs[0]).toHaveAttribute('src', HOME_FOLD_GIF);
    expect(gifs[0].src).toMatch(/\.gif/);
    expect(gifs[0]).toHaveClass('is-front');
    expect(container.querySelector('.home-fold-poster')).toBeNull();
    expect(container.querySelector('.home-fold-matte')).toBeTruthy();
    expect(container.querySelector('img.home-fold-matte')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مشاهده بازی‌ها' })).toHaveAttribute(
      'href',
      '#home-games',
    );
  });

  it('keeps the boot GIF element so React does not start a second download', () => {
    mockMotion(false);
    document.querySelectorAll('#cm-hero-gif, #cm-hero-park, #root').forEach((node) => {
      node.remove();
    });
    const root = document.createElement('div');
    root.id = 'root';
    const boot = document.createElement('img');
    boot.id = 'cm-hero-gif';
    boot.setAttribute('src', HOME_FOLD_GIF);
    root.appendChild(boot);
    document.body.appendChild(root);
    expect(parkHeroGif()).toBe(boot);
    expect(boot.closest('#root')).toBeNull();

    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const gifs = container.querySelectorAll('img.home-fold-gif');
    expect(gifs).toHaveLength(1);
    expect(gifs[0]).toBe(boot);
    root.remove();
    boot.remove();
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
    expect(container.querySelector('.home-fold-gif')).toBeNull();
    expect(container.querySelector('.home-fold-poster')).toHaveAttribute(
      'src',
      HOME_FOLD_POSTER,
    );
  });
});
