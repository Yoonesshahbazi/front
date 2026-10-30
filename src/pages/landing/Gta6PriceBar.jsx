import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { api } from '../../services/api';
import StorePriceList from '../../components/StorePriceList';
import StoreFavicon from '../../components/StoreFavicon';
import AffiliateCodeChip from '../../components/AffiliateCodeChip';
import { formatPrice } from '../../utils/format';
import { deliveryLabel } from '../../utils/delivery';
import { affiliateCodeVisible, shortCapacityLabel } from '../../utils/affiliateDisplay';

const GAME_ID = 'ps-gta6';

function sameCapacityOffers(game) {
  const best = game?.bestOffer;
  if (!best) return [];
  return (game.offers || [])
    .filter((offer) => offer.capacity === best.capacity)
    .slice()
    .sort((a, b) => Number(a.price) - Number(b.price));
}

export default function Gta6PriceBar() {
  const [game, setGame] = useState(null);
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let alive = true;
    api
      .getGame(GAME_ID)
      .then((data) => {
        if (alive) setGame(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const best = game?.bestOffer;
  const offers = sameCapacityOffers(game);

  useEffect(() => {
    const root = document.querySelector('.gta6-landing');
    if (!root) return undefined;
    root.classList.toggle('has-price-bar', Boolean(best));
    return () => root.classList.remove('has-price-bar');
  }, [best]);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return undefined;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true));
    });
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!best || typeof document === 'undefined') return null;

  const capacityLabel = shortCapacityLabel(
    (game.capacities || []).find((cap) => cap.id === best.capacity)?.label,
    best.capacity,
  );
  const delivery = deliveryLabel(best.store);

  return createPortal(
    <>
      {open ? null : (
        <div className="detail-sticky-cta gta6-price-bar" role="region" aria-label="بهترین قیمت">
          <div className="detail-sticky-cta__pattern" aria-hidden="true" />
          <div className="detail-sticky-cta__inner">
            <div className="detail-sticky-cta__price-row">
              <strong className="detail-sticky-cta__price">{formatPrice(best.price)}</strong>
              {capacityLabel ? (
                <span className="detail-sticky-cta__cap muted">{capacityLabel}</span>
              ) : null}
            </div>
            <div className="detail-sticky-cta__bottom">
              <div className="detail-sticky-cta__meta">
                <div className="detail-sticky-cta__store">
                  {best.store?.logo ? (
                    <StoreFavicon src={best.store.logo} width={18} height={18} />
                  ) : null}
                  <span className="detail-sticky-cta__store-name">{best.store?.nameFa}</span>
                  {delivery ? (
                    <span className="detail-sticky-cta__delivery muted">{delivery}</span>
                  ) : null}
                </div>
                {affiliateCodeVisible(best.store) ? (
                  <AffiliateCodeChip store={best.store} hideCode />
                ) : (
                  <span className="gta6-price-bar__best">بهترین قیمت</span>
                )}
              </div>
              <button
                type="button"
                className="btn-glass-accent detail-sticky-cta__btn"
                onClick={() => setOpen(true)}
              >
                لیست قیمت‌ها
              </button>
            </div>
          </div>
        </div>
      )}
      {open ? (
        <div
          className={`gta6-price-sheet-backdrop${entered ? ' is-open' : ''}`}
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            className={`gta6-price-sheet${entered ? ' is-open' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="لیست قیمت‌ها"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gta6-price-sheet__handle" aria-hidden="true" />
            <StorePriceList offers={offers} gameId={GAME_ID} hideAffiliate />
          </div>
        </div>
      ) : null}
    </>,
    document.body,
  );
}
