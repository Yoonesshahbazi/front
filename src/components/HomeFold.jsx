import { useEffect, useState } from 'react';

/** Trimmed at the city shot. One file, native loop — not two full downloads. */
export const HOME_FOLD_VIDEO = '/hero/gta-teaser.mp4?v=4';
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

export default function HomeFold({ children }) {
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

  return (
    <section className="home-fold" aria-labelledby="brand-strip-title">
      {reduce ? (
        <img
          className="home-fold-media home-fold-poster"
          src={HOME_FOLD_POSTER}
          alt=""
          width={1600}
          height={900}
        />
      ) : (
        <video
          className="home-fold-media home-fold-video is-front"
          src={HOME_FOLD_VIDEO}
          muted
          playsInline
          autoPlay
          loop
          preload="auto"
          width={1280}
          height={720}
        />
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
