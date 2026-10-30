import { useLocation, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';
import { formatPrice } from '../utils/format';
import { deliveryLabel } from '../utils/delivery';
import { getOfferOutbound } from '../utils/storeEntry';
import { openStoreOutbound } from '../utils/openStoreOutbound';
import {
  affiliateCodeVisible,
  offersHaveAffiliateMix,
} from '../utils/affiliateDisplay';
import AffiliateCodeChip from './AffiliateCodeChip';
import EmptyState from './EmptyState';
import SolarIcon from './SolarIcon';
import StoreFavicon from './StoreFavicon';

export default function StorePriceList({
  offers = [],
  bestStoreId,
  gameId,
  hideAffiliate = false,
}) {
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
  const showAffiliateHint = !hideAffiliate && offersHaveAffiliateMix(offers);

  return (
    <div className="store-price-list-wrap">
      {showAffiliateHint ? (
        <p className="store-affiliate-hint muted" data-testid="store-affiliate-hint">
          فقط ردیف‌های با برچسب «کد تخفیف» کد رفرال دارند.
        </p>
      ) : null}
      <ul className="store-price-list store-price-list--flat">
        {offers.map((offer) => {
          const isBest = bestStoreId != null && offer.storeId === bestStoreId;
          const hasCode = !hideAffiliate && affiliateCodeVisible(offer.store);
          const outbound = getOfferOutbound(offer, gameId);

          const delivery = deliveryLabel(offer.store);

          return (
            <li
              key={`${offer.storeId}-${offer.capacity}-${offer.price}`}
              className={[
                'store-offer-row',
                isBest ? 'is-best' : '',
                hasCode ? 'has-affiliate-code' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              data-affiliate={hasCode ? '1' : '0'}
            >
              <div className="store-offer-row__lead">
                <span className="store-offer-row__logo" aria-hidden="true">
                  {offer.store?.logo ? (
                    <StoreFavicon src={offer.store.logo} width={22} height={22} />
                  ) : (
                    <SolarIcon name="shop" size={18} />
                  )}
                </span>
                <div className="store-offer-row__copy">
                  <strong className="store-offer-row__name">
                    {offer.store?.nameFa ?? offer.storeId}
                  </strong>
                  <div className="store-offer-row__sub">
                    {delivery ? (
                      <span className="store-offer-row__delivery">{delivery}</span>
                    ) : null}
                    {isBest ? <span className="best-tag">بهترین</span> : null}
                  </div>
                </div>
              </div>
              <div className="store-offer-row__aside">
                <div className="store-offer-row__meta">
                  <div className="store-price">{formatPrice(offer.price)}</div>
                  {outbound ? (
                    <button
                      type="button"
                      className="store-offer-row__go"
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
                      مشاهده
                    </button>
                  ) : null}
                </div>
                {hasCode ? (
                  <AffiliateCodeChip store={offer.store} hideCode plain />
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
