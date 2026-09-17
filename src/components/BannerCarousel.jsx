import { useEffect, useState, useCallback, useRef } from 'react';
import { deferUntilIdle } from '../utils/deferUntilIdle';
import { Link, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';
import { buildOutboundUrl } from '../utils/outboundUrl';
import { openStoreOutbound } from '../utils/openStoreOutbound';
import MediaImage from './MediaImage';
import { gta6CampaignHref } from '../utils/gta6Catalog';

const SWIPE_THRESHOLD_PX = 48;
const SWIPE_MAX_VERTICAL_RATIO = 1.15;
const SLIDE_MS = 420;

function slideKey(item) {
  return item.id || item.gameId || item.banner;
}

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function isExternalCampaign(item) {
  return item.kind === 'campaign' && /^https?:\/\//i.test(item.linkUrl || '');
}

/** t.me/foo → tg://resolve?domain=foo (better handoff to Telegram app on phones). */
export function telegramDeepLink(url) {
  const m = String(url || '').match(/(?:t\.me|telegram\.me)\/([A-Za-z0-9_]+)/i);
  return m ? `tg://resolve?domain=${m[1]}` : '';
}

export function openExternalCampaign(url) {
  const href = String(url || '').trim();
  if (!href || typeof window === 'undefined') return;
  const deep = telegramDeepLink(href);
  if (deep) {
    const started = Date.now();
    window.location.href = deep;
    window.setTimeout(() => {
      // If the app didn't take over, fall back to https.
      if (Date.now() - started < 1600) {
        window.location.href = href;
      }
    }, 700);
    return;
  }
  window.location.href = href;
}

function SlideLink({ item, className, active, suppressClickRef, style, children }) {
  const { isAuthenticated } = useUserAuth();
  const navigate = useNavigate();
  const campaignTo = gta6CampaignHref(item);
  const isCampaign =
    item.kind === 'campaign' ||
    (typeof campaignTo === 'string' && campaignTo.startsWith('/'));
  const isSponsor =
    !isCampaign && (item.kind === 'sponsor' || Boolean(item.linkUrl && !item.gameId));
  const cls = `carousel-slide${className ? ` ${className}` : ''}`;

  const guardClick = (event) => {
    if (suppressClickRef?.current) {
      event.preventDefault();
      event.stopPropagation();
      return true;
    }
    return false;
  };

  // Off-site campaigns (Telegram): deep link via an inset hit control so the
  // full-slide <button> does not overlap carousel dots (Lighthouse tap targets).
  if (isExternalCampaign(item)) {
    return (
      <div className={cls} style={style} aria-hidden={!active}>
        {children}
        <button
          type="button"
          className="carousel-slide-hit"
          tabIndex={active ? 0 : -1}
          aria-label={item.titleFa || item.title || 'باز کردن لینک'}
          onClick={(event) => {
            if (guardClick(event)) return;
            openExternalCampaign(item.linkUrl);
          }}
        />
      </div>
    );
  }

  if (isCampaign && campaignTo) {
    return (
      <Link
        to={campaignTo}
        className={cls}
        style={style}
        aria-hidden={!active}
        tabIndex={active ? 0 : -1}
        onClick={guardClick}
      >
        {children}
      </Link>
    );
  }

  if (isSponsor) {
    const href = buildOutboundUrl(item.linkUrl, {
      storeId: item.storeId,
    });
    const target = href || item.linkUrl || '';
    return (
      <button
        type="button"
        className={cls}
        style={style}
        aria-hidden={!active}
        tabIndex={active ? 0 : -1}
        onClick={(event) => {
          if (guardClick(event)) return;
          if (!item.storeId || !target) return;
          openStoreOutbound({
            isAuthenticated,
            navigate,
            returnTo: '/',
            storeId: item.storeId,
            url: target,
            source: 'sponsor_home',
            sponsorAdId: item.id,
          });
        }}
      >
        {children}
      </button>
    );
  }

  if (item.gameId) {
    return (
      <Link
        to={`/game/${item.gameId}`}
        className={cls}
        style={style}
        aria-hidden={!active}
        tabIndex={active ? 0 : -1}
        onClick={guardClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <div className={cls} style={style} aria-hidden={!active}>
      {children}
    </div>
  );
}

export default function BannerCarousel({ slides = [], intervalMs = 5000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [anim, setAnim] = useState(null); // { from, to, dir: 1|-1 }
  // Defer neighbor image downloads until after LCP / first paint.
  const [warmNeighbors, setWarmNeighbors] = useState(false);
  const count = slides.length;
  const pointerRef = useRef(null);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef(0);
  const animTimerRef = useRef(0);
  const animatingRef = useRef(false);
  const indexRef = useRef(0);
  const viewportRef = useRef(null);
  const [autoplayReady, setAutoplayReady] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const heroSrc = slides[0]?.banner;

  useEffect(() => {
    setHeroReady(false);
  }, [heroSrc]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    if (!count) return undefined;
    const id = window.setTimeout(() => setWarmNeighbors(true), 1800);
    return () => window.clearTimeout(id);
  }, [count]);

  const armClickSuppress = () => {
    suppressClickRef.current = true;
    if (suppressTimerRef.current) window.clearTimeout(suppressTimerRef.current);
    suppressTimerRef.current = window.setTimeout(() => {
      suppressClickRef.current = false;
      suppressTimerRef.current = 0;
    }, SLIDE_MS + 80);
  };

  const runSlide = useCallback(
    (to, dir) => {
      if (!count || animatingRef.current) return;
      const from = indexRef.current;
      const next = ((to % count) + count) % count;
      if (next === from) return;

      if (prefersReducedMotion()) {
        setIndex(next);
        setDragX(0);
        setDragging(false);
        return;
      }

      animatingRef.current = true;
      setPaused(true);
      setDragging(false);
      setDragX(0);
      setAnim({ from, to: next, dir });

      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      animTimerRef.current = window.setTimeout(() => {
        setIndex(next);
        setAnim(null);
        animatingRef.current = false;
        setPaused(false);
        animTimerRef.current = 0;
      }, SLIDE_MS);
    },
    [count],
  );

  const go = useCallback(
    (next, dirHint) => {
      if (!count) return;
      setWarmNeighbors(true);
      const from = indexRef.current;
      const target = ((next % count) + count) % count;
      if (target === from) return;
      let dir = dirHint;
      if (!dir) {
        const forward = (target - from + count) % count;
        const backward = (from - target + count) % count;
        dir = forward <= backward ? 1 : -1;
      }
      runSlide(target, dir);
    },
    [count, runSlide],
  );

  useEffect(() => {
    if (count <= 1) return undefined;
    return deferUntilIdle(() => setAutoplayReady(true), 4500);
  }, [count]);

  useEffect(() => {
    if (!autoplayReady || count <= 1 || paused || anim) return undefined;
    const id = setInterval(() => go(indexRef.current + 1, 1), intervalMs);
    return () => clearInterval(id);
  }, [autoplayReady, count, go, index, intervalMs, paused, anim]);

  useEffect(
    () => () => {
      if (suppressTimerRef.current) window.clearTimeout(suppressTimerRef.current);
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    },
    [],
  );

  const widthOf = () => viewportRef.current?.clientWidth || 1;

  const onPointerDown = (event) => {
    if (count <= 1 || animatingRef.current) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest?.('.carousel-nav, .carousel-dots')) return;

    // Do not capture yet — early capture eats tap/click on iOS Safari & in-app browsers.
    pointerRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      tracking: false,
      target: event.currentTarget,
    };
    setWarmNeighbors(true);
    setPaused(true);
  };

  const onPointerMove = (event) => {
    const start = pointerRef.current;
    if (!start || start.id !== event.pointerId || animatingRef.current) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (!start.tracking) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) {
        pointerRef.current = null;
        setPaused(false);
        setDragging(false);
        setDragX(0);
        return;
      }
      start.tracking = true;
      setDragging(true);
      try {
        start.target?.setPointerCapture?.(event.pointerId);
      } catch {
        /* ignore */
      }
    }

    const w = widthOf();
    setDragX(Math.max(-w * 0.95, Math.min(w * 0.95, dx)));
  };

  const finishPointer = (event) => {
    const start = pointerRef.current;
    if (!start || start.id !== event.pointerId) return;
    pointerRef.current = null;

    if (start.tracking) {
      try {
        start.target?.releasePointerCapture?.(event.pointerId);
      } catch {
        /* ignore */
      }
    }

    if (!start.tracking) {
      setDragging(false);
      setDragX(0);
      setPaused(false);
      return;
    }

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    const commit = absX >= SWIPE_THRESHOLD_PX && absX >= absY * SWIPE_MAX_VERTICAL_RATIO;

    setDragging(false);
    setDragX(0);

    if (!commit) {
      setPaused(false);
      return;
    }

    armClickSuppress();
    const dir = dx < 0 ? 1 : -1;
    runSlide(indexRef.current + dir, dir);
  };

  const onPointerCancel = (event) => {
    const start = pointerRef.current;
    if (!start || start.id !== event.pointerId) return;
    pointerRef.current = null;
    if (start.tracking) {
      try {
        start.target?.releasePointerCapture?.(event.pointerId);
      } catch {
        /* ignore */
      }
    }
    setDragging(false);
    setDragX(0);
    setPaused(false);
  };

  if (!count) {
    return (
      <section
        className="banner-carousel banner-carousel--pending banner-carousel--skel"
        aria-hidden="true"
      />
    );
  }

  const slide = slides[index];
  // External campaigns ship their own artwork copy — no chip/caption on top.
  const bare = isExternalCampaign(slide);
  const isCampaign = slide.kind === 'campaign' && !bare;
  const isSponsor = slide.kind === 'sponsor';
  const captionTitle = slide.titleFa || slide.title;
  const w = widthOf();
  const peekDir = dragX < 0 ? 1 : -1;
  const peekIndex = dragging && dragX !== 0 ? (index + peekDir + count) % count : null;

  const dragStyleFor = (i) => {
    if (!dragging || dragX === 0) return undefined;
    if (i === index) {
      return {
        transform: `translate3d(${dragX}px, 0, 0)`,
        transition: 'none',
        zIndex: 3,
      };
    }
    if (i === peekIndex) {
      const offset = dragX < 0 ? w + dragX : -w + dragX;
      return {
        transform: `translate3d(${offset}px, 0, 0)`,
        transition: 'none',
        zIndex: 2,
      };
    }
    return undefined;
  };

  return (
    <section
      className={`banner-carousel${dragging ? ' is-dragging' : ''}${anim ? ' is-animating' : ''}${heroReady ? '' : ' banner-carousel--skel'}`}
      aria-roledescription="carousel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={onPointerCancel}
    >
      <div className="carousel-viewport" ref={viewportRef}>
        {slides.map((item, i) => {
          const isCurrent = i === index && !anim;
          const isFrom = anim?.from === i;
          const isTo = anim?.to === i;
          const isPeek = peekIndex === i;
          const isNeighbor =
            warmNeighbors &&
            (i === (index + 1) % count || i === (index - 1 + count) % count);
          // Only mount slides that can paint — skip neighbors until after LCP window.
          if (!(isCurrent || isFrom || isTo || isPeek || isNeighbor)) {
            return null;
          }
          const dirName = (anim?.dir ?? peekDir) === 1 ? 'next' : 'prev';

          let cls = '';
          if (isCurrent) cls = 'is-active';
          else if (isFrom) cls = `is-leaving is-dir-${dirName}`;
          else if (isTo) cls = `is-entering is-dir-${dirName}`;
          else if (isPeek) cls = 'is-peek';

          return (
            <SlideLink
              key={slideKey(item)}
              item={item}
              className={cls}
              active={isCurrent || isTo || isPeek}
              suppressClickRef={suppressClickRef}
              style={dragStyleFor(i)}
            >
              {item.kind === 'campaign' && !isExternalCampaign(item) ? (
                <span className="carousel-campaign-label is-campaign">
                  {item.label || 'کمپین'}
                </span>
              ) : null}
              <MediaImage
                className="carousel-slide-img"
                src={item.banner}
                alt={item.titleFa || item.title || 'بنر'}
                width={1120}
                height={630}
                sizes="(max-width: 860px) 100vw, 1120px"
                priority={i === 0 || i === index}
                onLoad={() => {
                  if (i === index) setHeroReady(true);
                }}
              />
            </SlideLink>
          );
        })}
      </div>

      <button
        type="button"
        className="carousel-nav prev"
        aria-label="بنر قبلی"
        onClick={() => go(index - 1, -1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="carousel-nav next"
        aria-label="بنر بعدی"
        onClick={() => go(index + 1, 1)}
      >
        ›
      </button>

      <div className="carousel-dots" role="tablist">
        {slides.map((item, i) => (
          <button
            key={slideKey(item)}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? 'dot active' : 'dot'}
            aria-label={`بنر ${item.titleFa || item.title || i + 1}`}
            onClick={() => go(i)}
          />
        ))}
      </div>

      <div
        className={[
          'carousel-caption',
          isCampaign ? 'is-visible is-campaign' : '',
          isSponsor ? 'is-sponsor' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span
          className={
            isCampaign || isSponsor
              ? 'caption-platform caption-sponsor'
              : 'caption-platform'
          }
        >
          {isCampaign
            ? slide.label || 'کمپین'
            : isSponsor
              ? slide.label || 'اسپانسر'
              : slide.platform}
        </span>
        <strong>{captionTitle}</strong>
        <span className="caption-hint">
          {isCampaign
            ? slide.id === 'campaign-gta6-netflix'
              ? 'نقد و بررسی جی‌تی‌ای ۶'
              : slide.id === 'campaign-gta6'
                ? 'مسیر خرید قانونی'
                : 'مشاهده مقاله کمپین'
            : isSponsor
              ? 'فروشگاه ویژه روی Coremega'
              : 'مشاهده قیمت فروشگاه‌ها'}
        </span>
      </div>
    </section>
  );
}
