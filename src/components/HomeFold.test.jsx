import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomeFold, {
  HOME_FOLD_POSTER,
  parkHeroPoster,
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
    document.getElementById('cm-hero-poster')?.remove();
    document.getElementById('cm-hero-park')?.remove();
    document.getElementById('root')?.remove();
    vi.restoreAllMocks();
  });

  it('paints the still poster first and does not request the old GIF', () => {
    mockMotion(false);
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const posters = container.querySelectorAll('img.home-fold-poster');
    expect(container.querySelector('.home-fold')).toBeTruthy();
    expect(container.querySelector('.banner-carousel')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
    expect(posters).toHaveLength(1);
    expect(posters[0]).toHaveAttribute('src', HOME_FOLD_POSTER);
    expect(posters[0]).toHaveAttribute('srcset', expect.stringContaining('720w'));
    expect(posters[0]).toHaveClass('is-front');
    expect(container.querySelector('.home-fold-anim')).toBeNull();
    expect(container.innerHTML).not.toContain('gta6-fold.gif');
    expect(container.querySelector('.home-fold-matte')).toBeTruthy();
    expect(container.querySelector('img.home-fold-matte')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مشاهده بازی‌ها' })).toHaveAttribute(
      'href',
      '#home-games',
    );
  });

  it('keeps the boot poster element so React does not start a second download', () => {
    mockMotion(false);
    document.querySelectorAll('#cm-hero-poster, #cm-hero-park, #root').forEach((node) => {
      node.remove();
    });
    const root = document.createElement('div');
    root.id = 'root';
    const boot = document.createElement('img');
    boot.id = 'cm-hero-poster';
    boot.setAttribute('src', HOME_FOLD_POSTER);
    root.appendChild(boot);
    document.body.appendChild(root);
    expect(parkHeroPoster()).toBe(boot);
    expect(boot.closest('#root')).toBeNull();

    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    const posters = container.querySelectorAll('img.home-fold-poster');
    expect(posters).toHaveLength(1);
    expect(posters[0]).toBe(boot);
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

  it('keeps the still campaign photo and does not start a loop', () => {
    mockMotion(false);
    window.requestIdleCallback = (cb) => {
      cb();
      return 1;
    };
    const { container } = render(
      <HomeFold>
        <h1 id="brand-strip-title">مقایسه قیمت</h1>
      </HomeFold>,
    );
    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('.home-fold-anim')).toBeNull();
    expect(container.querySelector('.home-fold-poster')).toHaveAttribute(
      'src',
      HOME_FOLD_POSTER,
    );
    expect(container.innerHTML).not.toContain('gta6-fold.gif');
  });
});
