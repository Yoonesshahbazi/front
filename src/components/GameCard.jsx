import { Link, useNavigate } from 'react-router-dom';
import { formatPrice, consoleLabel } from '../utils/format';
import { deliveryLabel } from '../utils/delivery';
import { useCart } from '../context/CartContext';
import { useUserAuth, savePendingOrder } from '../context/UserAuthContext';
import MediaImage from './MediaImage';
import { ENABLE_CART_AND_ORDERS } from '../constants/features';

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
  const detailPath =
    storeKind === 'physical'
      ? `/game/${game.id}?kind=physical`
      : `/game/${game.id}`;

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
              sizes="(max-width: 520px) 100vw, (max-width: 960px) 33vw, 240px"
              priority={priority}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <span className="cover-title">{game.title || game.titleFa}</span>
          )}
        </div>
        <span className="console-pill">{consoleLabel(game.console)}</span>
      </Link>

      <div className="game-card-body">
        <Link to={detailPath}>
          <h3 lang="en" dir="ltr">
            {game.title || game.titleFa}
          </h3>
          {game.titleFa && game.titleFa !== game.title ? (
            <p className="muted">{game.titleFa}</p>
          ) : null}
        </Link>

        {showBestPrice &&
          (game.bestOffer ? (
            <div className="best-price-block">
              <div className="best-price-row">
                <span className="price">{formatPrice(game.bestOffer.price)}</span>
                <span className="store-mini">
                  {game.bestOffer.store?.logo ? (
                    <MediaImage
                      src={game.bestOffer.store.logo}
                      alt=""
                      width={16}
                      height={16}
                      className="store-favicon"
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

        <div className="game-card-actions">
          <Link to={detailPath} className="btn-ghost">
            مقایسه قیمت
          </Link>
          {ENABLE_CART_AND_ORDERS ? (
            <button
              type="button"
              className={inCart ? 'btn-accent' : 'btn-outline'}
              onClick={onOrder}
            >
              {inCart ? 'در سبد' : 'سفارش'}
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
