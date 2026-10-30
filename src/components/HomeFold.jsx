import { useEffect, useRef, useState } from 'react';

export const HOME_FOLD_VIDEO = '/hero/gta-teaser.mp4?v=3';
export const HOME_FOLD_POSTER = '/hero/gta-teaser-poster.webp?v=3';
/** Opening still (the paused couple) ends just before the city shot. */
export const HOME_FOLD_START = 2.45;

export function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function scrollToGameList(event) {
  const target = document.getElementById('home-games');
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

/** Start the hidden copy just before the visible one ends, so the loop has no still gap. */
export function shouldPrimeStandby(front, back) {
  if (!front || !back || front.paused) return false;
  if (!Number.isFinite(front.duration) || front.duration <= 0) return false;
  const remaining = front.duration - front.currentTime;
  if (remaining > 0.4 || remaining < 0) return false;
  if (!back.paused && back.currentTime < HOME_FOLD_START + 0.5) return false;
  return true;
}

/** Swap once the standby is actually painting, a few frames before the front clip ends. */
export function shouldHandOff(front, back) {
  if (!front || !back) return false;
  if (!Number.isFinite(front.duration) || front.duration <= 0) return false;
  const remaining = front.duration - front.currentTime;
  if (remaining > 0.12) return false;
  if (back.paused || back.readyState < 2 || back.currentTime < HOME_FOLD_START) return false;
  return true;
}

export default function HomeFold({ children }) {
  const sectionRef = useRef(null);
  const primaryRef = useRef(null);
  const standbyRef = useRef(null);
  const [reduce, setReduce] = useState(prefersReducedMotion);

  useEffect(() => {
    let mq;
    try {
      mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch {
      return undefined;
    }
    const apply = () => setReduce(mq.matches);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  useEffect(() => {
    if (reduce) return undefined;
    const primary = primaryRef.current;
    const standby = standbyRef.current;
    if (!primary || !standby) return undefined;

    const state = { front: primary, back: standby };
    let raf = 0;
    let stopped = false;
    let armed = false;

    const play = (video) => {
      video.muted = true;
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    const reveal = (video) => {
      if (video !== state.front) return;
      if (video.readyState < 2 || video.currentTime < HOME_FOLD_START - 0.05) return;
      video.classList.add('is-front');
      sectionRef.current?.classList.add('is-playing');
      if (!state.back.getAttribute('src')) {
        state.back.setAttribute('src', HOME_FOLD_VIDEO);
        if (typeof state.back.load === 'function') state.back.load();
      }
    };

    const onReadyFrame = (event) => reveal(event.currentTarget);

    const cue = (video) => {
      const go = () => {
        if (stopped) return;
        try {
          if (video.currentTime < HOME_FOLD_START) video.currentTime = HOME_FOLD_START;
        } catch {
          /* metadata not ready yet */
        }
        play(video);
        reveal(video);
      };
      if (video.readyState >= 1) go();
      else {
        video.addEventListener('loadedmetadata', go, { once: true });
        // preload=none will not fetch until load(); without this the city seek never starts.
        if (typeof video.load === 'function') video.load();
      }
    };

    primary.addEventListener('seeked', onReadyFrame);
    standby.addEventListener('seeked', onReadyFrame);
    primary.addEventListener('playing', onReadyFrame);
    standby.addEventListener('playing', onReadyFrame);

    cue(state.front);

    const tick = () => {
      if (stopped) return;
      if (shouldPrimeStandby(state.front, state.back)) {
        if (!armed) {
          armed = true;
          if (!state.back.getAttribute('src')) {
            state.back.setAttribute('src', HOME_FOLD_VIDEO);
          }
          try {
            state.back.currentTime = HOME_FOLD_START;
          } catch {
            /* metadata not ready yet */
          }
          play(state.back);
        } else if (state.back.paused) {
          play(state.back);
        }
      }
      if (shouldHandOff(state.front, state.back)) {
        state.back.classList.add('is-front');
        state.front.classList.remove('is-front');
        state.front.pause();
        const previous = state.front;
        state.front = state.back;
        state.back = previous;
        armed = false;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      primary.removeEventListener('seeked', onReadyFrame);
      standby.removeEventListener('seeked', onReadyFrame);
      primary.removeEventListener('playing', onReadyFrame);
      standby.removeEventListener('playing', onReadyFrame);
    };
  }, [reduce]);

  return (
    <section ref={sectionRef} className="home-fold" aria-labelledby="brand-strip-title">
      {reduce ? (
        <img
          className="home-fold-media home-fold-poster"
          src={HOME_FOLD_POSTER}
          alt=""
          width={1600}
          height={900}
        />
      ) : null}
      {reduce ? null : (
        <>
          <video
            ref={primaryRef}
            className="home-fold-media home-fold-video"
            src={HOME_FOLD_VIDEO}
            muted
            playsInline
            preload="none"
          />
          <video
            ref={standbyRef}
            className="home-fold-media home-fold-video"
            muted
            playsInline
            preload="none"
          />
        </>
      )}
      <img
        className="home-fold-matte"
        src="/hero/home-fold-matte.png"
        alt=""
        width={1024}
        height={665}
        decoding="async"
      />
      <div className="home-fold-copy">{children}</div>
      <a className="home-fold-scroll" href="#home-games" onClick={scrollToGameList}>
        <svg viewBox="0 0 24 36" width="22" height="32" aria-hidden="true">
          <rect
            x="1.6"
            y="1.6"
            width="20.8"
            height="32.8"
            rx="10.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 8.2v6.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span>مشاهده بازی‌ها</span>
      </a>
    </section>
  );
}
