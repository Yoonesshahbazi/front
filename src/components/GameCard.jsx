import { Link, useNavigate } from 'react-router-dom';
import { formatPrice, consoleLabel } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useUserAuth, savePendingOrder } from '../context/UserAuthContext';

export default function GameCard({ game, showBestPrice = true }) {
  const { has, add, remove } = useCart();
  const { isAuthenticated } = useUserAuth();
  const navigate = useNavigate();
  const inCart = has(game.id);

  const onOrder = () => {
    if (inCart) {
      remove(game.id);
      return;
    }
    if (!isAuthenticated) {
      savePendingOrder({ gameId: game.id, capacity: 2 });
      navigate(`/auth?tab=login&next=${encodeURIComponent(`/game/${game.id}`)}`);
      return;
    }
    add(game.id, 2);
  };

  return (
    <article className="game-card">
      <Link to={`/game/${game.id}`} className="game-card-media">
        <div
          className={`cover-fallback cover-${game.console}`}
          aria-hidden={!game.cover}
        >
          {game.cover ? (
            <img
              src={game.cover}
              alt=""
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : null}
          <span className="cover-title">{game.title}</span>
        </div>
        <span className="console-pill">{consoleLabel(game.console)}</span>
      </Link>

      <div className="game-card-body">
        <Link to={`/game/${game.id}`}>
          <h3>{game.titleFa}</h3>
          <p className="muted">{game.title}</p>
        </Link>

        {showBestPrice &&
          (game.bestOffer ? (
            <div className="best-price-row">
              <span className="price">{formatPrice(game.bestOffer.price)}</span>
              <span className="store-mini">
                {game.bestOffer.store?.logo ? (
                  <img
                    src={game.bestOffer.store.logo}
                    alt=""
                    width={16}
                    height={16}
                    className="store-favicon"
                    loading="lazy"
                  />
                ) : null}
                {game.bestOffer.store?.nameFa ?? 'بهترین قیمت'}
              </span>
            </div>
          ) : (
            <div className="best-price-row">
              <span className="muted">فعلاً ناموجود</span>
            </div>
          ))}

        <div className="game-card-actions">
          <Link to={`/game/${game.id}`} className="btn-ghost">
            مقایسه قیمت
          </Link>
          <button
            type="button"
            className={inCart ? 'btn-accent' : 'btn-outline'}
            onClick={onOrder}
          >
            {inCart ? 'در سبد' : 'سفارش'}
          </button>
        </div>
      </div>
    </article>
  );
}
