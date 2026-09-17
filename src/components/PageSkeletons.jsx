import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { guessGameCoverPath } from '../utils/media';

function times(n, render) {
  return Array.from({ length: n }, (_, i) => render(i));
}

export function GameGridSkeleton({ count = 4, reels = true }) {
  return (
    <div
      className={`game-grid${reels ? ' game-grid--reels' : ''} game-grid--skeleton`}
      data-testid="game-grid-skeleton"
      aria-busy="true"
      aria-label="در حال بارگذاری بازی‌ها"
    >
      {times(count, (i) => (
        <div key={i} className="game-card game-card--skeleton" aria-hidden="true">
          <div className="game-card-media">
            <div className="cover-fallback" />
            <div className="game-card-glass">
              <span className="skel-line skel-line--title" />
              <span className="skel-line skel-line--sub" />
              <span className="skel-line skel-line--price" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function BlogCardsSkeleton({ count = 4, className = 'blog-grid' }) {
  return (
    <div
      className={`${className} blog-grid--skeleton`}
      aria-busy="true"
      aria-hidden="true"
    >
      {times(count, (i) => (
        <div key={i} className="blog-card blog-card--skeleton">
          <div className="blog-card-cover skel-shimmer" />
          <div className="blog-card-body">
            <span className="skel-line skel-line--sub" />
            <span className="skel-line skel-line--title" />
            <span className="skel-line" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeBlogSkeleton() {
  return (
    <section
      className="section home-blog home-blog--skeleton"
      data-testid="home-blog-skeleton"
      aria-busy="true"
      aria-label="در حال بارگذاری بلاگ"
    >
      <div className="section-head">
        <span className="skel-line skel-line--title" />
        <span className="skel-line skel-line--sub" />
      </div>
      <BlogCardsSkeleton count={3} className="blog-grid blog-grid-home" />
    </section>
  );
}

export function BlogIndexSkeleton() {
  return (
    <div
      className="blog-index-skeleton"
      data-testid="blog-index-skeleton"
      aria-busy="true"
      aria-label="در حال بارگذاری اخبار"
    >
      <div className="blog-hero blog-hero--skeleton" aria-hidden="true">
        <div className="blog-hero-cover skel-shimmer" />
        <div className="blog-hero-body">
          <span className="skel-line skel-line--sub" />
          <span className="skel-line skel-line--title" />
          <span className="skel-line" />
          <span className="skel-line skel-line--sub" />
        </div>
      </div>
      <BlogCardsSkeleton count={8} />
    </div>
  );
}

export function BlogPostSkeleton() {
  return (
    <div
      className="page blog-detail-page blog-detail-page--skeleton"
      data-testid="blog-post-skeleton"
      aria-busy="true"
      aria-label="در حال بارگذاری مطلب"
    >
      <span className="skel-line skel-line--sub blog-back-skel" aria-hidden="true" />
      <header className="blog-detail-head" aria-hidden="true">
        <span className="skel-line skel-line--h1" />
        <span className="skel-line skel-line--title" />
        <div className="blog-detail-meta">
          <span className="skel-line skel-line--chip" />
          <span className="skel-line skel-line--chip" />
          <span className="skel-line skel-line--chip" />
        </div>
      </header>
      <div className="blog-detail-cover skel-shimmer" aria-hidden="true" />
      <div className="blog-detail-body-skel" aria-hidden="true">
        <span className="skel-line" />
        <span className="skel-line" />
        <span className="skel-line skel-line--title" />
        <span className="skel-line" />
        <span className="skel-line skel-line--sub" />
        <span className="skel-line" />
        <span className="skel-line skel-line--title" />
        <span className="skel-line" />
        <span className="skel-line skel-line--sub" />
      </div>
    </div>
  );
}

export function GameDetailSkeleton({ coverSrc = '', onCoverReady }) {
  const imgRef = useRef(null);
  const readyRef = useRef(onCoverReady);
  readyRef.current = onCoverReady;
  const markReady = () => readyRef.current?.();

  useEffect(() => {
    const img = imgRef.current;
    if (coverSrc && img?.complete && img.naturalWidth > 0) {
      markReady();
    }
  }, [coverSrc]);

  return (
    <div
      className="page detail-page detail-page--loading"
      data-testid="game-detail-skeleton"
      aria-busy="true"
      aria-label="در حال بارگذاری بازی"
    >
      <div className="detail-nav" aria-hidden="true">
        <span className="icon-btn skel-shimmer" />
        <span className="skel-line skel-line--sub detail-crumb-skel" />
      </div>
      <header className="game-hero game-hero--skeleton" aria-hidden="true">
        <div className="cover-fallback game-hero-cover skel-shimmer">
          {coverSrc ? (
            <img
              ref={imgRef}
              src={coverSrc}
              alt=""
              width={1200}
              height={825}
              sizes="(max-width: 560px) 100vw, 560px"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="is-pending"
              onLoad={markReady}
              onError={markReady}
            />
          ) : (
            <span className="skel-cover-fill" />
          )}
        </div>
        <div className="game-hero-glass">
          <span className="skel-line skel-line--sub" />
          <span className="skel-line skel-line--title" />
          <span className="skel-line skel-line--price" />
        </div>
      </header>
      <div className="detail-info" aria-hidden="true">
        <div className="skel-tabs">
          <span className="skel-chip" />
          <span className="skel-chip" />
          <span className="skel-chip" />
        </div>
        <div className="capacity-list">
          {times(3, (i) => (
            <div key={i} className="capacity-card capacity-card--skeleton">
              <span className="skel-line skel-line--title" />
              <span className="skel-line skel-line--sub" />
            </div>
          ))}
        </div>
        <div className="best-deal-card">
          <div className="best-deal-card__body">
            <span className="skel-line skel-line--sub" />
            <span className="skel-line skel-line--price" />
            <span className="skel-block skel-block--cta skel-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function GenericPageSkeleton() {
  return (
    <div
      className="page page-skel"
      data-testid="route-fallback"
      aria-busy="true"
      aria-label="در حال بارگذاری"
    >
      <span className="skel-block skel-block--hero skel-shimmer" />
      <span className="skel-line skel-line--h1" />
      <span className="skel-line" />
      <span className="skel-line skel-line--title" />
      <span className="skel-line skel-line--sub" />
    </div>
  );
}

export function RouteFallback() {
  const { pathname } = useLocation();
  const gameId = pathname.match(/^\/game\/([^/]+)/)?.[1];
  if (gameId) {
    return <GameDetailSkeleton coverSrc={guessGameCoverPath(gameId)} />;
  }
  if (/^\/blog\/.+/.test(pathname)) {
    return <BlogPostSkeleton />;
  }
  return <GenericPageSkeleton />;
}
