import { useLayoutEffect, useRef } from 'react';

/** Static campaign photo. The old fold GIF stays off the homepage. */
export const HOME_FOLD_POSTER = '/hero/gta6-couple-fold.webp?v=2';
export const HOME_FOLD_POSTER_SRCSET =
  '/hero/gta6-couple-fold-640.webp?v=2 720w, /hero/gta6-couple-fold.webp?v=2 935w';
export const HOME_FOLD_POSTER_SIZES = '100vw';
export const HERO_POSTER_ID = 'cm-hero-poster';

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

/** Keep the boot poster alive across React replacing #root. */
export function parkHeroPoster() {
  const img = document.getElementById(HERO_POSTER_ID);
  if (!img || !img.closest('#root')) return img;
  heroPark().appendChild(img);
  return img;
}

export function attachHeroPoster(host) {
  if (!host) return null;
  let img = document.getElementById(HERO_POSTER_ID);
  if (!img) {
    img = document.createElement('img');
    img.id = HERO_POSTER_ID;
    img.src = HOME_FOLD_POSTER;
    img.srcset = HOME_FOLD_POSTER_SRCSET;
    img.sizes = HOME_FOLD_POSTER_SIZES;
    img.alt = '';
    img.width = 935;
    img.height = 1024;
    img.decoding = 'async';
    img.setAttribute('fetchpriority', 'high');
  }
  img.className = 'home-fold-media home-fold-poster is-front';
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
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const img = attachHeroPoster(sectionRef.current);
    return () => {
      if (!img) return;
      heroPark().appendChild(img);
    };
  }, []);

  return (
    <section
      className="home-fold"
      aria-labelledby="brand-strip-title"
      ref={sectionRef}
    >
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
