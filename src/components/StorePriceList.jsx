import { formatPrice } from '../utils/format';

export default function StorePriceList({ offers = [], bestStoreId }) {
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
              {offer.productUrl && (
                <a
                  className="store-product-link"
                  href={offer.productUrl}
                  target="_blank"
                  rel="noreferrer"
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
