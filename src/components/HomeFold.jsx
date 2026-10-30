import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Trimmed at the city shot. One file, native loop — not two full downloads. */
export const HOME_FOLD_VIDEO = '/hero/gta-teaser.mp4?v=4';
export const HOME_FOLD_POSTER = '/hero/gta-teaser-poster.webp?v=3';
export const HERO_VIDEO_ID = 'cm-hero-video';

function heroPark() {
  let park = document.getElementById('cm-hero-park');
  if (!park) {
    park = document.createElement('div');
    park.id = 'cm-hero-park';
    park.hidden = true;
    document.body.appendChild(park);
  }
  return park;
}

/** Keep the boot <video> alive across React replacing #root. */
export function parkHeroVideo() {
  const video = document.getElementById(HERO_VIDEO_ID);
  if (!video || !video.closest('#root')) return video;
  heroPark().appendChild(video);
  return video;
}

export function attachHeroVideo(host) {
  if (!host) return null;
  let video = document.getElementById(HERO_VIDEO_ID);
  if (!video) {
    video = document.createElement('video');
    video.id = HERO_VIDEO_ID;
    video.setAttribute('src', HOME_FOLD_VIDEO);
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('preload', 'auto');
    video.setAttribute('fetchpriority', 'high');
    video.width = 1280;
    video.height = 720;
  }
  video.className = 'home-fold-media home-fold-video is-front';
  video.muted = true;
  host.prepend(video);
  const pending = video.play?.();
  pending?.catch?.(() => {});
  return video;
}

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
  const sectionRef = useRef(null);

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

  useLayoutEffect(() => {
    if (reduce) {
      const existing = document.getElementById(HERO_VIDEO_ID);
      if (existing) {
        existing.pause?.();
        heroPark().appendChild(existing);
      }
      return undefined;
    }
    const video = attachHeroVideo(sectionRef.current);
    return () => {
      if (!video) return;
      video.pause?.();
      heroPark().appendChild(video);
    };
  }, [reduce]);

  return (
    <section
      className="home-fold"
      aria-labelledby="brand-strip-title"
      ref={sectionRef}
    >
      {reduce ? (
        <img
          className="home-fold-media home-fold-poster"
          src={HOME_FOLD_POSTER}
          alt=""
          width={1600}
          height={900}
        />
      ) : null}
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
