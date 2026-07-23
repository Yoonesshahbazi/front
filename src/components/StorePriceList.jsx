import { formatPrice } from '../utils/format';
import { buildOutboundUrl } from '../utils/outboundUrl';
import { trackOutboundClick } from '../utils/trackOutbound';

export default function StorePriceList({ offers = [], bestStoreId, gameId }) {
  if (!offers.length) {
    return (
      <p className="empty-hint">
        برای این ظرفیت، فروشگاهی موجودی ندارد.
      </p>
    );
  }

  return (
    <ul className="store-price-list">
      {offers.map((offer) => {
        const isBest =
          offer.storeId === bestStoreId || offer.storeId === offers[0]?.storeId;
        const outbound = offer.productUrl
          ? buildOutboundUrl(offer.productUrl, {
              storeId: offer.storeId,
              gameId: gameId || offer.gameId,
              store: offer.store,
            })
          : '';
        return (
          <li
            key={`${offer.storeId}-${offer.capacity}-${offer.price}`}
            className={isBest ? 'is-best' : undefined}
          >
            <div className="store-meta">
              <strong className="store-mini">
                {offer.store?.logo ? (
                  <img
                    src={offer.store.logo}
                    alt=""
                    width={16}
                    height={16}
                    className="store-favicon"
                    loading="lazy"
                  />
                ) : null}
                {offer.store?.nameFa ?? offer.storeId}
              </strong>
              <span className="store-en">{offer.store?.name}</span>
              {isBest && <span className="best-tag">بهترین قیمت</span>}
              {outbound && (
                <a
                  className="store-product-link"
                  href={outbound}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackOutboundClick({
                      storeId: offer.storeId,
                      gameId: gameId || offer.gameId,
                      capacity: offer.capacity,
                      url: outbound,
                    })
                  }
                >
                  مشاهده در فروشگاه
                </a>
              )}
            </div>
            <div className="store-price">{formatPrice(offer.price)}</div>
          </li>
        );
      })}
    </ul>
  );
}
