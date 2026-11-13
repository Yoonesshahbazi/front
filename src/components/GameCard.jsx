import { Link, useNavigate } from 'react-router-dom';
import { formatPrice, consoleLabel, consoleIconSrc } from '../utils/format';
import { deliveryLabel } from '../utils/delivery';
import { affiliateDiscountStarText } from '../utils/affiliateDisplay';
import { useCart } from '../context/CartContext';
import { useUserAuth, savePendingOrder } from '../context/UserAuthContext';
import MediaImage from './MediaImage';
import StoreFavicon from './StoreFavicon';
import { ENABLE_CART_AND_ORDERS } from '../constants/features';
import { gta6CanonicalGameId } from '../utils/pageSeo';
import { GAME_CARD_SIZES } from '../utils/media';

export default function GameCard({
  game,
  showBestPrice = true,
  priority = false,
  storeKind = 'online',
}) {
  const { has, add, remove } = useCart();
  const { isAuthenticated } = useUserAuth();
  const navigate = useNavigate();
  const inCart = ENABLE_CART_AND_ORDERS && has(game.id);
  const catalogId = gta6CanonicalGameId(game.id);
  const detailPath =
    storeKind === 'physical'
      ? `/game/${catalogId}?kind=physical`
      : `/game/${catalogId}`;
  const consoleSrc = consoleIconSrc(game.console);
  const consoleName = consoleLabel(game.console);
  const discountText = affiliateDiscountStarText(game.bestOffer?.store);

  const onOrder = () => {
    if (!ENABLE_CART_AND_ORDERS) return;
    if (inCart) {
      remove(game.id);
      return;
    }
    if (!isAuthenticated) {
      savePendingOrder({ gameId: game.id, capacity: 2 });
      navigate(`/auth?tab=login&next=${encodeURIComponent(detailPath)}`);
      return;
    }
    add(game.id, 2);
  };

  return (
    <article className="game-card">
      <Link to={detailPath} className="game-card-media">
        <div
          className={`cover-fallback cover-${game.console}`}
          aria-hidden={Boolean(game.cover)}
        >
          {game.cover ? (
            <MediaImage
              src={game.cover}
              alt={game.title || game.titleFa || ''}
              width={600}
              height={900}
              sizes={GAME_CARD_SIZES}
              priority={priority}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <span className="cover-title">{game.title || game.titleFa}</span>
          )}
        </div>

        {consoleSrc ? (
          <span className="console-pill" title={consoleName}>
            <img
              className="console-pill-logo"
              src={consoleSrc}
              alt={consoleName}
              width={22}
              height={22}
              decoding="async"
            />
          </span>
        ) : (
          <span className="console-pill console-pill--text">{consoleName}</span>
        )}

        <div className="game-card-glass">
          <div className="game-card-glass__titles">
            <h3 lang="en" dir="ltr">
              {game.title || game.titleFa}
            </h3>
            {discountText ? (
              <div
                className="game-card-discount-star"
                aria-label={`تخفیف ${discountText} درصد`}
                data-testid="game-card-discount-star"
              >
                <img
                  src="/patterns/discount-badge.png?v=group626483"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                />
                <span className="game-card-discount-star__copy">
                  <span className="game-card-discount-star__pct">
                    {discountText}٪
                  </span>
                  <span className="game-card-discount-star__word">تخفیف</span>
                </span>
              </div>
            ) : null}
            {game.titleFa && game.titleFa !== game.title ? (
              <p className="muted">{game.titleFa}</p>
            ) : null}
          </div>

          {showBestPrice &&
            (game.bestOffer ? (
              <div className="best-price-block">
                <div className="best-price-row">
                  <span className="price">{formatPrice(game.bestOffer.price)}</span>
                  <span className="store-mini">
                    {game.bestOffer.store?.logo ? (
                      <StoreFavicon
                        src={game.bestOffer.store.logo}
                        width={16}
                        height={16}
                      />
                    ) : null}
                    {game.bestOffer.store?.nameFa ?? 'بهترین قیمت'}
                  </span>
                </div>
                {deliveryLabel(game.bestOffer.store) ? (
                  <span className="delivery-chip">
                    {deliveryLabel(game.bestOffer.store)}
                  </span>
                ) : null}
              </div>
            ) : (
              <div className="best-price-row">
                <span className="muted">فعلاً ناموجود</span>
              </div>
            ))}
        </div>
      </Link>

      {ENABLE_CART_AND_ORDERS ? (
        <button
          type="button"
          className={`game-card-order ${inCart ? 'btn-accent' : 'btn-outline'}`}
          onClick={onOrder}
        >
          {inCart ? 'در سبد' : 'سفارش'}
        </button>
      ) : null}
    </article>
  );
}
