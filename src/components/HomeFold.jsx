import { useEffect, useRef, useState } from 'react';

export const HOME_FOLD_VIDEO = '/hero/gta-teaser.mp4?v=3';
export const HOME_FOLD_POSTER = '/hero/gta-teaser-poster.webp?v=3';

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
  if (!back.paused && back.currentTime < 0.8) return false;
  return true;
}

/** Swap once the standby is actually painting, a few frames before the front clip ends. */
export function shouldHandOff(front, back) {
  if (!front || !back) return false;
  if (!Number.isFinite(front.duration) || front.duration <= 0) return false;
  const remaining = front.duration - front.currentTime;
  if (remaining > 0.12) return false;
  if (back.paused || back.readyState < 2 || back.currentTime < 0.02) return false;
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

    let front = primary;
    let back = standby;
    let raf = 0;
    let stopped = false;
    let armed = false;

    const play = (video) => {
      video.muted = true;
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    const markPlaying = () => sectionRef.current?.classList.add('is-playing');

    primary.addEventListener('playing', markPlaying);
    standby.addEventListener('playing', markPlaying);

    front.classList.add('is-front');
    play(front);

    const tick = () => {
      if (stopped) return;
      if (shouldPrimeStandby(front, back)) {
        if (!armed) {
          armed = true;
          try {
            back.currentTime = 0;
          } catch {
            /* metadata not ready yet */
          }
          play(back);
        } else if (back.paused) {
          play(back);
        }
      }
      if (shouldHandOff(front, back)) {
        back.classList.add('is-front');
        front.classList.remove('is-front');
        front.pause();
        const previous = front;
        front = back;
        back = previous;
        armed = false;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      primary.removeEventListener('playing', markPlaying);
      standby.removeEventListener('playing', markPlaying);
    };
  }, [reduce]);

  const videoProps = {
    className: 'home-fold-media home-fold-video',
    src: HOME_FOLD_VIDEO,
    muted: true,
    playsInline: true,
    preload: 'auto',
  };

  return (
    <section ref={sectionRef} className="home-fold" aria-labelledby="brand-strip-title">
      <img
        className="home-fold-media home-fold-poster"
        src={HOME_FOLD_POSTER}
        alt=""
        width={1600}
        height={900}
        decoding="async"
        fetchPriority="high"
      />
      {reduce ? null : (
        <>
          <video ref={primaryRef} autoPlay {...videoProps} className="home-fold-media home-fold-video is-front" />
          <video ref={standbyRef} {...videoProps} />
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
