import { consoleIconSrc, consoleLabel, formatPrice } from '../utils/format';
import MediaImage from './MediaImage';

/** Cover-first hero that mirrors the game card language on detail pages. */
export default function GameHero({ game, bestOffer }) {
  const media = game.cover || game.banner;
  const title = game.title || game.titleFa || 'بازی';
  const consoleSrc = consoleIconSrc(game.console);
  const consoleName = consoleLabel(game.console);

  const eyebrow = [
    game.titleFa && game.titleFa !== game.title ? game.titleFa : null,
    game.releaseYear ? String(game.releaseYear) : null,
    consoleName,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <header className="game-hero">
      <div
        className={`cover-fallback cover-${game.console} game-hero-cover`}
        aria-hidden="true"
      >
        {media ? (
          <MediaImage
            src={media}
            alt=""
            width={1200}
            height={825}
            sizes="(max-width: 560px) 100vw, 560px"
            priority
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : null}
      </div>

      {consoleSrc ? (
        <img
          className="console-pill-logo game-hero-console"
          src={consoleSrc}
          alt={consoleName}
          width={30}
          height={30}
          decoding="async"
        />
      ) : null}

      <div className="game-hero-glass">
        {eyebrow ? <p className="game-hero-eyebrow">{eyebrow}</p> : null}
        <h1>قیمت اکانت {title}</h1>

        <div className="game-hero-meta">
          {game.legalAccount ? (
            <span className="hero-chip hero-chip--legal">اکانت قانونی</span>
          ) : null}
          {game.platforms?.map((p) => (
            <span key={p} className="hero-chip">
              {p.toUpperCase()}
            </span>
          ))}
          {game.score != null ? (
            <span className="hero-chip">امتیاز {game.score}</span>
          ) : null}
        </div>

        {bestOffer ? (
          <p className="game-hero-price">
            <span className="price">{formatPrice(bestOffer.price)}</span>
            {bestOffer.store?.nameFa ? (
              <span className="muted">{bestOffer.store.nameFa}</span>
            ) : null}
          </p>
        ) : (
          <p className="game-hero-price muted">فعلاً ناموجود</p>
        )}
      </div>
    </header>
  );
}
