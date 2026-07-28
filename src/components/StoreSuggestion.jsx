import { formatPrice } from '../utils/format';

const TYPE_LABEL = {
  single: 'همه از یک فروشگاه',
  'best-price': 'ارزان‌ترین ترکیب قیمت',
  'min-stores': 'کمترین تعداد فروشگاه',
};

export default function StoreSuggestion({ result }) {
  if (!result) return null;

  const { recommended, plans, uncovered, message } = result;

  return (
    <section className="suggestion-panel">
      <header className="suggestion-header">
        <h2>پیشنهاد هوشمند فروشگاه</h2>
        <p className="muted">{message}</p>
      </header>

      {uncovered?.length > 0 && (
        <p className="warn-banner">
          بعضی بازی‌ها در هیچ فروشگاهی موجود نیستند ({uncovered.length} مورد).
        </p>
      )}

      {recommended && (
        <div className="plan-card recommended">
          <div className="plan-card-top">
            <span className="plan-badge">پیشنهاد اصلی</span>
            <span>{TYPE_LABEL[recommended.type] ?? recommended.type}</span>
          </div>
          <p className="plan-total">{formatPrice(recommended.totalPrice)}</p>
          <p className="muted">از {recommended.storeCount} فروشگاه</p>
          <div className="plan-groups">
            {recommended.groups.map((group) => (
              <div key={group.storeId} className="plan-group">
                <h4>{group.store?.nameFa}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={`${item.gameId}-${item.capacity}`}>
                      <span>
                        {item.game?.title || item.game?.titleFa || item.gameId}
                        {item.capacity ? (
                          <em className="cap-inline"> · ظرفیت {item.capacity}</em>
                        ) : null}
                      </span>
                      <span>{formatPrice(item.price)}</span>
                    </li>
                  ))}
                </ul>
                <div className="group-subtotal">
                  جمع: {formatPrice(group.subtotal)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {plans?.length > 1 && (
        <details className="alt-plans">
          <summary>سایر ترکیب‌ها ({plans.length - 1})</summary>
          {plans.slice(1).map((plan, idx) => (
            <div key={idx} className="plan-card">
              <div className="plan-card-top">
                <span>{TYPE_LABEL[plan.type] ?? plan.type}</span>
                <strong>{formatPrice(plan.totalPrice)}</strong>
              </div>
              <p className="muted">{plan.storeCount} فروشگاه</p>
              {plan.groups.map((group) => (
                <p key={group.storeId} className="alt-line">
                  {group.store?.nameFa}:{' '}
                  {group.items.map((i) => i.game?.titleFa).join('، ')}
                </p>
              ))}
            </div>
          ))}
        </details>
      )}
    </section>
  );
}
