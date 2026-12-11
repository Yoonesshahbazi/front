import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import { userApi } from '../../services/userApi';
import { formatFaDate } from '../../utils/digits';
import { SupportLoading, useSupportGate } from './supportGate';
import './support.css';

function formatWhen(iso) {
  return formatFaDate(iso, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function SupportConversations() {
  const { isAuthenticated, loading } = useSupportGate();
  const [tickets, setTickets] = useState([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let alive = true;
    setBusy(true);
    userApi
      .supportTickets({ page_size: 30 })
      .then((list) => {
        if (alive) setTickets(list?.results || []);
      })
      .catch((err) => {
        if (alive) setError(err.message || 'لیست مکالمات بارگذاری نشد.');
      })
      .finally(() => {
        if (alive) setBusy(false);
      });
    return () => {
      alive = false;
    };
  }, [isAuthenticated]);

  if (loading || !isAuthenticated) return <SupportLoading />;

  return (
    <div className="page support-page">
      <Seo title="مکالمات" description="تیکت‌های پشتیبانی تو." path="/support/conversations" noindex />
      <Link className="support-back" to="/support">
        بازگشت به پشتیبانی
      </Link>
      <section className="support-card" aria-labelledby="support-talks">
        <h1 id="support-talks">مکالمات</h1>
        {error ? <p className="support-empty">{error}</p> : null}
        {busy ? <p className="support-empty">در حال بارگذاری مکالمات…</p> : null}
        {!busy && !error && tickets.length === 0 ? (
          <p className="support-empty">هنوز مکالمه‌ای نداری.</p>
        ) : null}
        <ul className="support-list">
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <Link
                className={ticket.userUnread ? 'support-row is-unread' : 'support-row'}
                to={`/support/${ticket.id}`}
              >
                <span className="support-row__top">
                  <strong>{ticket.subject}</strong>
                  <span className={`support-chip support-chip--${ticket.status}`}>
                    {ticket.statusLabel}
                  </span>
                </span>
                <small>
                  {ticket.numberLabel} · {ticket.category?.title}
                  {ticket.userUnread ? ' · پیام تازه' : ''}
                </small>
                {ticket.preview ? <span className="muted">{ticket.preview}</span> : null}
                <small>{formatWhen(ticket.lastMessageAt)}</small>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
