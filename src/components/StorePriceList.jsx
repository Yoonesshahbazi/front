import { useLocation, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';
import { formatPrice } from '../utils/format';
import { deliveryLabel } from '../utils/delivery';
import { getOfferOutbound } from '../utils/storeEntry';
import { openStoreOutbound } from '../utils/openStoreOutbound';
import {
  affiliateCodeVisible,
  affiliateOfferBadge,
  offersHaveAffiliateMix,
} from '../utils/affiliateDisplay';
import AffiliateCodeChip from './AffiliateCodeChip';
import EmptyState from './EmptyState';
import SolarIcon from './SolarIcon';
import StoreFavicon from './StoreFavicon';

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
  const showAffiliateHint = offersHaveAffiliateMix(offers);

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
          const hasCode = affiliateCodeVisible(offer.store);
          const badge = affiliateOfferBadge(offer.store);
          const outbound = getOfferOutbound(offer, gameId);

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
              <div className="store-offer-row__main">
                <div className="store-offer-row__identity">
                  <strong className="store-mini">
                    {offer.store?.logo ? (
                      <StoreFavicon src={offer.store.logo} width={20} height={20} />
                    ) : null}
                    {offer.store?.nameFa ?? offer.storeId}
                  </strong>
                  <div className="store-offer-row__tags">
                    {isBest ? <span className="best-tag">بهترین</span> : null}
                    {badge ? <span className="affiliate-tag">{badge}</span> : null}
                    {deliveryLabel(offer.store) ? (
                      <span className="delivery-chip">{deliveryLabel(offer.store)}</span>
                    ) : null}
                  </div>
                </div>
                <div className="store-price">{formatPrice(offer.price)}</div>
              </div>

              <div className="store-offer-row__foot">
                {hasCode ? <AffiliateCodeChip store={offer.store} compact /> : null}
                {outbound ? (
                  <button
                    type="button"
                    className="btn-plain store-offer-row__go"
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
                    <SolarIcon name="shop" size={16} />
                    <span>مشاهده</span>
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
