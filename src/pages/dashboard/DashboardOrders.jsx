import { useEffect, useState } from 'react';
import { userApi } from '../../services/userApi';
import EmptyState from '../../components/EmptyState';
import { GenericPageSkeleton } from '../../components/PageSkeletons';
import { formatPrice } from '../../utils/format';

export default function DashboardOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    userApi
      .listOrders()
      .then((data) => setOrders(Array.isArray(data) ? data : data.results || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <GenericPageSkeleton />;
  if (error) return <div className="auth-alert">{error}</div>;
  if (!orders.length) {
    return (
      <EmptyState
        icon="orders"
        title="هنوز سفارشی ثبت نکرده‌اید"
        description="وقتی خریدی انجام دهی، وضعیت سفارش‌ها اینجا نمایش داده می‌شود."
        actionLabel="مشاهده بازی‌ها"
        actionTo="/games"
      />
    );
  }

  return (
    <div className="orders-list">
      <h2>سفارشات من</h2>
      {orders.map((o) => (
        <article key={o.id} className="order-card">
          <div className="order-card-head">
            <strong>سفارش #{o.id}</strong>
            <span className="muted">
              {o.createdAt ? new Date(o.createdAt).toLocaleString('fa-IR') : ''}
            </span>
          </div>
          <div className="order-meta">
            <span>وضعیت: {statusFa(o.status)}</span>
            <span>جمع: {formatPrice(o.totalPrice)} تومان</span>
          </div>
          <ul className="order-items">
            {(o.items || []).map((it) => (
              <li key={it.id}>
                {it.gameTitleFa || it.gameTitle} · ظرفیت {it.capacity} ·{' '}
                {formatPrice(it.unitPrice)} تومان
                {it.storeName ? ` · ${it.storeName}` : ''}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function statusFa(s) {
  if (s === 'pending') return 'در انتظار';
  if (s === 'confirmed') return 'تأیید شده';
  if (s === 'cancelled') return 'لغو شده';
  return s || '—';
}
