import { useEffect, useRef, useState } from 'react';

export const HOME_FOLD_VIDEO = '/hero/gta-teaser.mp4?v=2';
export const HOME_FOLD_POSTER = '/hero/gta-teaser-poster.webp?v=3';

export function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export default function HomeFold({ children }) {
  const videoRef = useRef(null);
  const [reduce, setReduce] = useState(prefersReducedMotion);
  const [ready, setReady] = useState(false);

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
    const video = videoRef.current;
    if (!video || reduce) return undefined;
    video.muted = true;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    return undefined;
  }, [reduce]);

  useEffect(() => {
    if (ready) return undefined;
    const id = window.setTimeout(() => setReady(true), 900);
    return () => window.clearTimeout(id);
  }, [ready]);

  return (
    <section
      className={ready ? 'home-fold is-ready' : 'home-fold'}
      aria-labelledby="brand-strip-title"
    >
      <img
        className="home-fold-media home-fold-poster"
        onLoad={() => setReady(true)}
        src={HOME_FOLD_POSTER}
        alt=""
        width={1600}
        height={900}
        decoding="async"
        fetchPriority="high"
      />
      {reduce ? null : (
        <video
          ref={videoRef}
          className="home-fold-media home-fold-video"
          src={HOME_FOLD_VIDEO}
          poster={HOME_FOLD_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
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
    </section>
  );
}
