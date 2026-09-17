import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { userApi } from '../services/userApi';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import StoreSuggestion from '../components/StoreSuggestion';
import EmptyState from '../components/EmptyState';
import { formatPrice } from '../utils/format';

export default function Cart() {
  const { items, remove, clear } = useCart();
  const { isAuthenticated, flash } = useUserAuth();
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [capacityMap, setCapacityMap] = useState({});
  const [ordering, setOrdering] = useState(false);
  const [orderError, setOrderError] = useState('');

  useEffect(() => {
    let alive = true;
    api.getCapacities().then((caps) => {
      if (alive) {
        setCapacityMap(Object.fromEntries((caps || []).map((c) => [c.id, c])));
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (items.length === 0) {
        setRows([]);
        setSuggestion(null);
        return;
      }
      setLoading(true);
      const loaded = await Promise.all(
        items.map(async (item) => {
          const game = await api.getGame(item.gameId, item.capacity);
          return {
            ...item,
            game,
            capacityMeta: capacityMap[item.capacity],
          };
        })
      );
      const plan = await api.optimizeCart(items);
      if (alive) {
        setRows(loaded.filter((r) => r.game));
        setSuggestion(plan);
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [items, capacityMap]);

  const placeOrder = async () => {
    if (!isAuthenticated) {
      navigate('/auth?tab=login&next=/cart');
      return;
    }
    setOrdering(true);
    setOrderError('');
    try {
      const order = await userApi.createOrder(
        items.map((i) => ({ gameId: i.gameId, capacity: i.capacity }))
      );
      clear();
      flash(`سفارش #${order.id} با موفقیت ثبت شد.`, 'success');
      navigate('/dashboard/orders');
    } catch (e) {
      setOrderError(e.message || 'ثبت سفارش ناموفق بود');
    } finally {
      setOrdering(false);
    }
  };

  return (
    <div className="page cart-page">
      <div className="section-head">
        <h1>سبد بازی‌ها</h1>
        {items.length > 0 && (
          <button type="button" className="btn-ghost" onClick={clear}>
            پاک کردن همه
          </button>
        )}
      </div>

      <p className="cart-hint muted">
        می‌تونی چند بازی همزمان اضافه کنی. اگر یک فروشگاه همه را نداشته باشد،
        سیستم پیشنهاد تقسیم بین چند فروشگاه می‌دهد.
      </p>

      {items.length === 0 && (
        <EmptyState
          icon="cart"
          title="سبد خرید خالی است"
          description="بازی مورد نظرت را پیدا کن و برای مقایسه یا سفارش اضافه کن."
          actionLabel="رفتن به لیست بازی‌ها"
          actionTo="/games"
        />
      )}

      {items.length > 0 && (
        <>
          <ul className="cart-list">
            {rows.map((row) => (
              <li key={`${row.gameId}-${row.capacity}`} className="cart-item">
                <Link to={`/game/${row.gameId}`} className="cart-item-info">
                  <strong lang="en" dir="ltr">
                    {row.game.title || row.game.titleFa}
                  </strong>
                  {row.game.titleFa && row.game.titleFa !== row.game.title ? (
                    <span className="muted">{row.game.titleFa}</span>
                  ) : null}
                  <span className="capacity-chip">
                    {row.capacityMeta?.label ?? `ظرفیت ${row.capacity}`}
                    {row.capacityMeta?.short ? ` · ${row.capacityMeta.short}` : ''}
                  </span>
                  {row.game.bestOffer && (
                    <span className="price">
                      از {formatPrice(row.game.bestOffer.price)}
                    </span>
                  )}
                </Link>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => remove(row.gameId)}
                >
                  حذف
                </button>
              </li>
            ))}
          </ul>

          {loading ? (
            <div aria-busy="true" aria-label="در حال محاسبه پیشنهاد فروشگاه">
              <span className="skel-line skel-line--title" />
              <span className="skel-line" />
              <span className="skel-line skel-line--sub" />
            </div>
          ) : (
            <StoreSuggestion result={suggestion} />
          )}

          {orderError && <div className="auth-alert">{orderError}</div>}

          <div className="cart-checkout">
            <button
              type="button"
              className="btn-accent"
              onClick={placeOrder}
              disabled={ordering || loading}
            >
              {ordering ? 'در حال ثبت...' : 'ثبت سفارش'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
