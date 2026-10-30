import { consoleIconSrc, consoleLabel } from '../utils/format';
import MediaImage from './MediaImage';

/** Cinematic detail hero (Zarfilm-like): blurred backdrop + poster + info table. */
export default function GameHero({ game, bestOffer, discountPercent = 0 }) {
  const media = game.cover || game.banner;
  const title = game.title || game.titleFa || 'بازی';
  const titleFa =
    game.titleFa && game.titleFa !== game.title ? game.titleFa : null;
  const consoleSrc = consoleIconSrc(game.console);
  const consoleName = consoleLabel(game.console);
  const discountText = String(discountPercent || '')
    .trim()
    .replace(/٪/g, '')
    .replace(/\.0+$/, '');
  const showDiscountStar = Boolean(discountText) && Number(discountText) > 0;

  const rows = [
    game.legalAccount
      ? { key: 'legal', label: 'نوع', value: 'اکانت قانونی' }
      : null,
    ...(game.platforms || []).map((p) => ({
      key: `plat-${p}`,
      label: 'پلتفرم',
      value: String(p).toUpperCase(),
    })),
    game.releaseYear
      ? { key: 'year', label: 'سال', value: String(game.releaseYear) }
      : null,
    consoleName
      ? { key: 'console', label: 'کنسول', value: consoleName }
      : null,
    game.score != null
      ? { key: 'score', label: 'امتیاز', value: `★ ${game.score}/10` }
      : null,
  ].filter(Boolean);

  return (
    <header className="game-hero game-hero--cinema">
      <div className="game-hero-backdrop" aria-hidden="true">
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
        ) : (
          <div className={`cover-fallback cover-${game.console}`} />
        )}
      </div>

      {showDiscountStar ? (
        <div
          className="game-cover-discount-star"
          aria-label={`تخفیف ${discountText} درصد`}
          data-testid="game-cover-discount-star"
        >
          <img
            src="/patterns/discount-star.png?v=group626477-2"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          <span className="game-cover-discount-star__pct">
            {discountText}٪
          </span>
        </div>
      ) : null}

      {consoleSrc ? (
        <img
          className="console-pill-logo game-hero-console"
          src={consoleSrc}
          alt={consoleName}
          width={28}
          height={28}
          decoding="async"
        />
      ) : null}

      <div className="game-hero-stage">
        <div
          className={`cover-fallback cover-${game.console} game-hero-poster`}
        >
          {media ? (
            <MediaImage
              src={media}
              alt=""
              width={400}
              height={560}
              sizes="120px"
              priority
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : null}
        </div>

        <div className="game-hero-copy">
          {titleFa ? <p className="game-hero-fa">{titleFa}</p> : null}
          <h1 className="game-hero-title">{title}</h1>
        </div>
      </div>

      {rows.length ? (
        <dl className="game-hero-facts" aria-label="مشخصات بازی">
          {rows.map((row) => (
            <div key={row.key} className="game-hero-facts__row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {/* Price stays in the buy panel — not duplicated under the title. */}
      {!bestOffer ? (
        <p className="game-hero-stock muted">فعلاً ناموجود</p>
      ) : null}
    </header>
  );
}
