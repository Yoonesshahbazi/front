import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Animated GIF, served as GIF so the browser plays the frames. */
export const HOME_FOLD_GIF = '/hero/gta6-fold.gif?v=1';
export const HOME_FOLD_POSTER = '/hero/gta6-fold-still.jpg?v=1';
export const HERO_GIF_ID = 'cm-hero-gif';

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

/** Keep the boot <img> alive across React replacing #root. */
export function parkHeroGif() {
  const img = document.getElementById(HERO_GIF_ID);
  if (!img || !img.closest('#root')) return img;
  heroPark().appendChild(img);
  return img;
}

export function attachHeroGif(host) {
  if (!host) return null;
  let img = document.getElementById(HERO_GIF_ID);
  if (!img) {
    img = document.createElement('img');
    img.id = HERO_GIF_ID;
    img.src = HOME_FOLD_GIF;
    img.alt = '';
    img.width = 637;
    img.height = 358;
    img.decoding = 'async';
    img.setAttribute('fetchpriority', 'high');
  }
  img.className = 'home-fold-media home-fold-gif is-front';
  host.prepend(img);
  return img;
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
      const existing = document.getElementById(HERO_GIF_ID);
      if (existing) heroPark().appendChild(existing);
      return undefined;
    }
    const img = attachHeroGif(sectionRef.current);
    return () => {
      if (!img) return;
      heroPark().appendChild(img);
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
          width={637}
          height={358}
        />
      ) : null}
      {/* Dark veil so the fold copy stays readable on the bright GIF. */}
      <div className="home-fold-matte" aria-hidden="true" />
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
