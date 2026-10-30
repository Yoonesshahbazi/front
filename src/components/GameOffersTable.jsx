import { formatPrice } from '../utils/format';
import StoreFavicon from './StoreFavicon';

const CAP_LABEL = {
  1: 'ظرفیت ۱ · آفلاین',
  2: 'ظرفیت ۲ · آنلاین/آفلاین',
  3: 'ظرفیت ۳ · آنلاین',
};

/**
 * Semantic price table — always in DOM for crawlers (not tab-gated).
 */
export default function GameOffersTable({ offers = [], bestStoreId }) {
  if (!offers.length) return null;

  const rows = [...offers].sort((a, b) => {
    const pa = Number(a.price) || Infinity;
    const pb = Number(b.price) || Infinity;
    return pa - pb;
  });

  return (
    <div className="game-offers-table-wrap">
      <h2 className="game-offers-table-title">جدول مقایسه قیمت فروشگاه‌ها</h2>
      <div className="game-offers-table-scroll">
        <table className="game-offers-table">
          <thead>
            <tr>
              <th scope="col">فروشگاه</th>
              <th scope="col">ظرفیت</th>
              <th scope="col">قیمت</th>
              <th scope="col">موجودی</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((offer) => {
              const storeName =
                offer.store?.nameFa || offer.store?.name || offer.storeId;
              const isBest = offer.storeId === bestStoreId;
              return (
                <tr
                  key={`${offer.storeId}-${offer.capacity}-${offer.price}`}
                  className={isBest ? 'is-best' : undefined}
                >
                  <td>
                    <span className="game-offers-store">
                      {offer.store?.logo ? (
                        <StoreFavicon
                          src={offer.store.logo}
                          width={18}
                          height={18}
                        />
                      ) : null}
                      <span className="game-offers-store__name">{storeName}</span>
                    </span>
                  </td>
                  <td>{CAP_LABEL[offer.capacity] || `ظرفیت ${offer.capacity}`}</td>
                  <td>{formatPrice(offer.price)}</td>
                  <td>{offer.inStock === false ? 'ناموجود' : 'موجود'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
