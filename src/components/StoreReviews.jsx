import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

function Stars({ rating }) {
  return (
    <span className="review-stars" aria-label={`امتیاز ${rating} از ۵`}>
      {'★'.repeat(rating)}
      <span className="muted">{'★'.repeat(Math.max(0, 5 - rating))}</span>
    </span>
  );
}

export default function StoreReviews({ reviews = [] }) {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    let alive = true;
    api.getStores().then((data) => {
      if (alive) setStores(data || []);
    });
    return () => {
      alive = false;
    };
  }, []);

  const storeMap = useMemo(
    () => Object.fromEntries(stores.map((s) => [s.id, s])),
    [stores]
  );

  if (!reviews.length) {
    return (
      <p className="empty-hint">هنوز نظری برای این فروشگاه‌ها ثبت نشده.</p>
    );
  }

  const grouped = reviews.reduce((acc, review) => {
    if (!acc[review.storeId]) acc[review.storeId] = [];
    acc[review.storeId].push(review);
    return acc;
  }, {});

  return (
    <section className="reviews-section">
      <h2>نظرات کاربران درباره فروشگاه‌ها</h2>
      <p className="muted reviews-note">
        نظرات منتشرشده درباره فروشگاه‌های دارای موجودی.
      </p>

      <div className="reviews-by-store">
        {Object.entries(grouped).map(([storeId, items]) => {
          const store = storeMap[storeId];
          return (
            <div key={storeId} className="review-store-block">
              <div className="review-store-head">
                <strong>{store?.nameFa ?? storeId}</strong>
                <span className="muted">{store?.name}</span>
              </div>
              <ul className="review-list">
                {items.map((review) => (
                  <li key={review.id} className="review-card">
                    <div className="review-card-top">
                      <strong>{review.author}</strong>
                      <Stars rating={review.rating} />
                    </div>
                    <p>{review.text}</p>
                    <span className="review-date muted">{review.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
