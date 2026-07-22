import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';

export default function BannerCarousel({ slides = [], intervalMs = 5000 }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const go = useCallback(
    (next) => {
      if (!count) return;
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (count <= 1) return undefined;
    const id = setInterval(() => go(index + 1), intervalMs);
    return () => clearInterval(id);
  }, [count, go, index, intervalMs]);

  if (!count) return null;

  const slide = slides[index];

  return (
    <section className="banner-carousel" aria-roledescription="carousel">
      <div className="carousel-viewport">
        {slides.map((item, i) => (
          <Link
            key={item.gameId}
            to={`/game/${item.gameId}`}
            className={`carousel-slide ${i === index ? 'is-active' : ''}`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <img src={item.banner} alt={item.title} />
          </Link>
        ))}
      </div>

      <button
        type="button"
        className="carousel-nav prev"
        aria-label="بنر قبلی"
        onClick={() => go(index - 1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="carousel-nav next"
        aria-label="بنر بعدی"
        onClick={() => go(index + 1)}
      >
        ›
      </button>

      <div className="carousel-dots" role="tablist">
        {slides.map((item, i) => (
          <button
            key={item.gameId}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? 'dot active' : 'dot'}
            aria-label={`بنر ${item.title}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <div className="carousel-caption">
        <span className="caption-platform">{slide.platform}</span>
        <strong>{slide.title}</strong>
        <span className="caption-hint">مشاهده قیمت فروشگاه‌ها</span>
      </div>
    </section>
  );
}
