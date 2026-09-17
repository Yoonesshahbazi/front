import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import {
  BlogIndexSkeleton,
  BlogPostSkeleton,
  GameDetailSkeleton,
  GameGridSkeleton,
  HomeBlogSkeleton,
  RouteFallback,
} from './PageSkeletons';

describe('page skeletons', () => {
  it('paints home game cards without a loading sentence', () => {
    render(<GameGridSkeleton />);
    expect(screen.getByTestId('game-grid-skeleton')).toHaveAttribute(
      'aria-busy',
      'true',
    );
    expect(document.querySelectorAll('.game-card--skeleton')).toHaveLength(4);
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
  });

  it('paints home blog cards while extras load', () => {
    render(<HomeBlogSkeleton />);
    expect(screen.getByTestId('home-blog-skeleton')).toHaveAttribute(
      'aria-label',
      'در حال بارگذاری بلاگ',
    );
    expect(document.querySelectorAll('.blog-card--skeleton')).toHaveLength(3);
  });

  it('paints the blog index hero and grid', () => {
    render(<BlogIndexSkeleton />);
    expect(screen.getByTestId('blog-index-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.blog-hero--skeleton')).toBeTruthy();
    expect(document.querySelectorAll('.blog-card--skeleton').length).toBeGreaterThan(
      3,
    );
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
  });

  it('paints a blog post layout placeholder', () => {
    render(<BlogPostSkeleton />);
    const skel = screen.getByTestId('blog-post-skeleton');
    expect(skel).toHaveAttribute('aria-busy', 'true');
    expect(skel.querySelector('.blog-detail-cover')).toBeTruthy();
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
  });

  it('keeps a guessed game cover for LCP while the rest is skeleton', () => {
    render(<GameDetailSkeleton coverSrc="/covers/ps-painkiller.webp" />);
    const img = document.querySelector('.game-hero--skeleton img');
    expect(img).toHaveAttribute('src', '/covers/ps-painkiller.webp');
    expect(img).toHaveAttribute('fetchpriority', 'high');
    expect(img).toHaveClass('is-pending');
    expect(document.querySelectorAll('.capacity-card--skeleton')).toHaveLength(3);
    expect(document.querySelectorAll('.skel-chip')).toHaveLength(3);
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
  });

  it('uses the game skeleton as the lazy-route fallback', () => {
    render(
      <MemoryRouter initialEntries={['/game/ps-painkiller']}>
        <Routes>
          <Route path="/game/:id" element={<RouteFallback />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId('game-detail-skeleton')).toBeInTheDocument();
    expect(document.querySelector('.game-hero--skeleton img')).toHaveAttribute(
      'src',
      '/covers/ps-painkiller.webp',
    );
  });

  it('uses the article skeleton as the lazy blog-post fallback', () => {
    render(
      <MemoryRouter initialEntries={['/blog/gheymat-account-fc-27']}>
        <Routes>
          <Route path="/blog/:slug" element={<RouteFallback />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByTestId('blog-post-skeleton')).toBeInTheDocument();
  });
});
