import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import StorePriceList from '../components/StorePriceList';
import StoreReviews from '../components/StoreReviews';
import { formatPrice, consoleLabel } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useUserAuth, savePendingOrder } from '../context/UserAuthContext';

export default function GameDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { has, add, remove, getCapacity } = useCart();
  const { isAuthenticated } = useUserAuth();
  const [capacity, setCapacity] = useState(getCapacity(id) || null);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const saved = getCapacity(id);
    if (saved) setCapacity(saved);
    else setCapacity(null);
  }, [id, getCapacity]);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const data = await api.getGame(id, capacity);
      if (!alive) return;
      setGame(data);
      if (data?.selectedCapacity && data.selectedCapacity !== capacity) {
        setCapacity(data.selectedCapacity);
      }
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [id, capacity]);

  if (loading && !game) {
    return <div className="page loading">در حال بارگذاری...</div>;
  }
  if (!game) {
    return (
      <div className="page">
        <p className="empty-hint">بازی پیدا نشد.</p>
        <Link to="/games" className="link-accent">
          بازگشت به لیست
        </Link>
      </div>
    );
  }

  const inCart = has(game.id);
  const desc = game.description || '';
  const short = desc.length > 140 ? desc.slice(0, 140) + '...' : desc;
  const media = game.cover || game.banner;
  const selected = capacity ?? game.selectedCapacity;

  return (
    <div className="page detail-page">
      <div className="detail-nav">
        <Link to="/" className="icon-btn" aria-label="خانه">
          ☰
        </Link>
        <span className="detail-crumb">
          {game.title} <span className="chev">‹</span>
        </span>
      </div>

      <div className="detail-hero-card">
        <div className={`cover-fallback cover-${game.console} detail-cover`}>
          {media && (
            <img
              src={media}
              alt={game.title}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
          {!media && <span className="cover-title">{game.title}</span>}
        </div>
      </div>

      <div className="detail-info">
        <div className="platform-row">
          {game.platforms?.map((p) => (
            <span key={p} className="platform-badge">
              {p.toUpperCase()}
            </span>
          ))}
          {game.legalAccount && (
            <span className="legal-badge">اکانت قانونی</span>
          )}
          {game.score != null && (
            <span className="score-badge">امتیاز: {game.score}</span>
          )}
        </div>

        <h1>{game.titleFa}</h1>
        <p className="release">
          {game.title}
          {game.releaseYear ? ` · ${game.releaseYear}` : ''} ·{' '}
          {consoleLabel(game.console)}
        </p>

        <p className="desc">
          <strong className="story-label">داستان بازی: </strong>
          {expanded ? desc : short}
          {desc.length > 140 && (
            <button
              type="button"
              className="more-btn"
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? ' کمتر' : ' بیشتر'}
            </button>
          )}
        </p>

        <section className="capacity-section">
          <h2>انتخاب ظرفیت</h2>
          <p className="muted capacity-note">
            فقط ظرفیت‌هایی که الان در فروشگاه‌ها موجود هستند قابل انتخاب‌اند.
          </p>
          <div className="capacity-list">
            {(game.capacities || []).map((cap) => (
              <button
                key={cap.id}
                type="button"
                disabled={!cap.available}
                className={
                  selected === cap.id
                    ? 'capacity-card active'
                    : cap.available
                      ? 'capacity-card'
                      : 'capacity-card disabled'
                }
                onClick={() => cap.available && setCapacity(cap.id)}
              >
                <div className="capacity-card-top">
                  <span className="capacity-label">{cap.label}</span>
                  <span className="capacity-short">
                    {cap.available
                      ? cap.bestPrice
                        ? `از ${formatPrice(cap.bestPrice)}`
                        : cap.short
                      : 'ناموجود'}
                  </span>
                </div>
                <p>{cap.description}</p>
              </button>
            ))}
          </div>
        </section>

        {game.bestOffer ? (
          <div className="best-banner">
            <span>
              بهترین قیمت ·{' '}
              {(game.capacities || []).find((c) => c.id === selected)?.label ||
                `ظرفیت ${selected}`}
            </span>
            <strong>{formatPrice(game.bestOffer.price)}</strong>
            <span className="muted store-mini">
              در{' '}
              {game.bestOffer.store?.logo ? (
                <img
                  src={game.bestOffer.store.logo}
                  alt=""
                  width={16}
                  height={16}
                  className="store-favicon"
                />
              ) : null}
              {game.bestOffer.store?.nameFa}
            </span>
          </div>
        ) : (
          <div className="best-banner empty">
            <span>موجودی لحظه‌ای برای این بازی/ظرفیت یافت نشد</span>
          </div>
        )}

        <h2 className="accounts-title">فروشگاه‌های دارای موجودی</h2>
        <StorePriceList
          offers={game.offers}
          bestStoreId={game.bestOffer?.storeId}
          gameId={game.id}
        />

        <StoreReviews reviews={game.reviews || []} />

        {game.syncedAt && (
          <p className="sync-meta muted">
            آخرین همگام‌سازی موجودی:{' '}
            {new Date(game.syncedAt).toLocaleString('fa-IR')}
          </p>
        )}
      </div>

      <div className="detail-cta">
        <button
          type="button"
          className="cta-pill"
          disabled={!selected || !game.offers?.length}
          onClick={() => {
            if (inCart) {
              remove(game.id);
              return;
            }
            if (!isAuthenticated) {
              savePendingOrder({ gameId: game.id, capacity: selected });
              navigate(`/auth?tab=login&next=${encodeURIComponent(`/game/${game.id}`)}`);
              return;
            }
            add(game.id, selected);
          }}
        >
          {inCart ? 'حذف از سبد' : 'سفارش'}
          <span className="chev">‹</span>
        </button>
        {inCart && selected && (
          <button
            type="button"
            className="cta-secondary"
            onClick={() => {
              if (!isAuthenticated) {
                savePendingOrder({ gameId: game.id, capacity: selected });
                navigate(`/auth?tab=login&next=${encodeURIComponent(`/game/${game.id}`)}`);
                return;
              }
              add(game.id, selected);
            }}
          >
            به‌روزرسانی ظرفیت در سبد
          </button>
        )}
      </div>
    </div>
  );
}
