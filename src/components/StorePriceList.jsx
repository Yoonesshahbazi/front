import { useLocation, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';
import { formatPrice } from '../utils/format';
import { deliveryLabel } from '../utils/delivery';
import { getOfferOutbound } from '../utils/storeEntry';
import { openStoreOutbound } from '../utils/openStoreOutbound';
import EmptyState from './EmptyState';
import SolarIcon from './SolarIcon';

export default function StorePriceList({ offers = [], bestStoreId, gameId }) {
  const { isAuthenticated } = useUserAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!offers.length) {
    return (
      <EmptyState
        variant="inline"
        icon="shop"
        title="موجودی برای این ظرفیت نیست"
        description="ظرفیت دیگری را انتخاب کن یا کمی بعد دوباره سر بزن — قیمت‌ها به‌روز می‌شوند."
      />
    );
  }

  const returnTo = `${location.pathname}${location.search}`;

  return (
    <ul className="store-price-list">
      {offers.map((offer) => {
        const isBest =
          offer.storeId === bestStoreId || offer.storeId === offers[0]?.storeId;
        const outbound = getOfferOutbound(offer, gameId);
        const ctaLabel = isAuthenticated
          ? 'مشاهده در فروشگاه'
          : 'ورود و مشاهده در فروشگاه';

        return (
          <li
            key={`${offer.storeId}-${offer.capacity}-${offer.price}`}
            className={`store-offer-card${isBest ? ' is-best' : ''}`}
          >
            <div className="store-offer-card__top">
              <div className="store-offer-card__identity">
                <strong className="store-mini">
                  {offer.store?.logo ? (
                    <img
                      src={offer.store.logo}
                      alt=""
                      width={22}
                      height={22}
                      className="store-favicon"
                      loading="lazy"
                    />
                  ) : null}
                  {offer.store?.nameFa ?? offer.storeId}
                </strong>
                <div className="store-offer-card__tags">
                  {isBest ? <span className="best-tag">بهترین قیمت</span> : null}
                  {deliveryLabel(offer.store) ? (
                    <span className="delivery-chip">{deliveryLabel(offer.store)}</span>
                  ) : null}
                </div>
              </div>
              <div className="store-price">{formatPrice(offer.price)}</div>
            </div>

            {outbound ? (
              <button
                type="button"
                className={isBest ? 'btn-accent store-offer-cta' : 'btn-outline store-offer-cta'}
                onClick={() =>
                  openStoreOutbound({
                    isAuthenticated,
                    navigate,
                    returnTo,
                    storeId: offer.storeId,
                    gameId: gameId || offer.gameId,
                    capacity: offer.capacity,
                    url: outbound,
                  })
                }
              >
                <SolarIcon name="shop" size={18} active={isBest} />
                <span>{ctaLabel}</span>
              </button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
