import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useUserAuth } from '../context/UserAuthContext';
import SolarIcon from './SolarIconAll';
import EmptyState from './EmptyState';
import Field, { validateRequired } from './Field';

const VISITOR_KEY = 'coremega_review_visitor';

function getVisitorKey() {
  try {
    let key = localStorage.getItem(VISITOR_KEY);
    if (!key || key.length < 8) {
      key = `v_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
      localStorage.setItem(VISITOR_KEY, key);
    }
    return key;
  } catch {
    return `v_tmp_${Date.now()}`;
  }
}

function formatReviewDate(review) {
  if (review.date) return review.date;
  if (review.createdAt) {
    try {
      return new Date(review.createdAt).toLocaleDateString('fa-IR');
    } catch {
      return '';
    }
  }
  return '';
}

function ReviewItem({
  review,
  replies,
  stores,
  gameId,
  isAuthenticated,
  onVoted,
  onReplyPosted,
}) {
  const [busyVote, setBusyVote] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyError, setReplyError] = useState('');
  const [replyBusy, setReplyBusy] = useState(false);
  const myVote = review.myVote ?? null;

  const onVote = async (vote) => {
    if (busyVote) return;
    setBusyVote(true);
    try {
      const updated = await api.voteReview(review.id, {
        vote,
        visitorKey: getVisitorKey(),
      });
      onVoted(updated);
    } catch (err) {
      console.warn('vote failed', err?.message || err);
    } finally {
      setBusyVote(false);
    }
  };

  const submitReply = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    setReplyBusy(true);
    setReplyError('');
    try {
      const created = await api.createReview({
        gameId,
        storeId: review.storeId,
        text: replyText.trim(),
        parentId: review.id,
      });
      setReplyText('');
      setReplyOpen(false);
      onReplyPosted(created);
    } catch (err) {
      setReplyError(err.message || 'ارسال پاسخ ناموفق بود');
    } finally {
      setReplyBusy(false);
    }
  };

  const storeLabel =
    review.storeName ||
    stores.find((s) => s.id === review.storeId)?.nameFa ||
    review.storeId;

  return (
    <li className="review-card">
      <div className="review-card-top">
        <strong>{review.author}</strong>
        <span className="review-store-tag muted">{storeLabel}</span>
      </div>
      <p>{review.text}</p>
      <div className="review-card-actions">
        <span className="review-date muted">{formatReviewDate(review)}</span>
        <div className="review-votes">
          <button
            type="button"
            className={`review-vote-btn ${myVote === 1 ? 'is-active' : ''}`}
            disabled={busyVote}
            onClick={() => onVote('like')}
            aria-label="پسندیدن"
          >
            <SolarIcon name="like" active={myVote === 1} size={16} />
            <span>{review.likesCount ?? 0}</span>
          </button>
          <button
            type="button"
            className={`review-vote-btn ${myVote === -1 ? 'is-active dislike' : ''}`}
            disabled={busyVote}
            onClick={() => onVote('dislike')}
            aria-label="نپسندیدن"
          >
            <SolarIcon name="dislike" active={myVote === -1} size={16} />
            <span>{review.dislikesCount ?? 0}</span>
          </button>
          {isAuthenticated ? (
            <button
              type="button"
              className="review-reply-toggle"
              onClick={() => setReplyOpen((v) => !v)}
            >
              {replyOpen ? 'بستن' : 'پاسخ'}
            </button>
          ) : (
            <Link
              to={`/auth?tab=login&next=${encodeURIComponent(`/game/${gameId}`)}`}
              className="review-reply-toggle"
            >
              ورود برای پاسخ
            </Link>
          )}
        </div>
      </div>

      {replyOpen && isAuthenticated ? (
        <form className="review-reply-form" onSubmit={submitReply}>
          <Field
            as="textarea"
            label="پاسخ"
            rows={2}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="پاسخ شما..."
            validate={(v) =>
              String(v || '').trim().length < 3
                ? 'پاسخ باید حداقل ۳ کاراکتر باشد.'
                : ''
            }
            error={replyError}
            required
            minLength={3}
          />
          <button type="submit" className="btn-accent" disabled={replyBusy}>
            {replyBusy ? '...' : 'ارسال پاسخ'}
          </button>
        </form>
      ) : null}

      {replies?.length ? (
        <ul className="review-replies">
          {replies.map((r) => (
            <li key={r.id} className="review-card review-card-reply">
              <div className="review-card-top">
                <strong>{r.author}</strong>
                <span className="muted">پاسخ</span>
              </div>
              <p>{r.text}</p>
              <div className="review-card-actions">
                <span className="review-date muted">{formatReviewDate(r)}</span>
                <div className="review-votes">
                  <button
                    type="button"
                    className={`review-vote-btn ${(r.myVote ?? null) === 1 ? 'is-active' : ''}`}
                    onClick={async () => {
                      try {
                        const updated = await api.voteReview(r.id, {
                          vote: 'like',
                          visitorKey: getVisitorKey(),
                        });
                        onVoted(updated);
                      } catch {
                        /* ignore */
                      }
                    }}
                    aria-label="پسندیدن"
                  >
                    <SolarIcon
                      name="like"
                      active={(r.myVote ?? null) === 1}
                      size={16}
                    />
                    <span>{r.likesCount ?? 0}</span>
                  </button>
                  <button
                    type="button"
                    className={`review-vote-btn ${(r.myVote ?? null) === -1 ? 'is-active dislike' : ''}`}
                    onClick={async () => {
                      try {
                        const updated = await api.voteReview(r.id, {
                          vote: 'dislike',
                          visitorKey: getVisitorKey(),
                        });
                        onVoted(updated);
                      } catch {
                        /* ignore */
                      }
                    }}
                    aria-label="نپسندیدن"
                  >
                    <SolarIcon
                      name="dislike"
                      active={(r.myVote ?? null) === -1}
                      size={16}
                    />
                    <span>{r.dislikesCount ?? 0}</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export default function StoreReviews({
  reviews: initialReviews = [],
  gameId,
  hideTitle = false,
}) {
  const { isAuthenticated } = useUserAuth();
  const [reviews, setReviews] = useState(initialReviews);
  const [stores, setStores] = useState([]);

  const [storeId, setStoreId] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Sync from server when the game (or review id set) changes — not on every
  // parent re-render, so local like/dislike updates are not wiped.
  const reviewsSyncKey = useMemo(
    () => `${gameId || ''}:${(initialReviews || []).map((r) => r.id).join(',')}`,
    [gameId, initialReviews]
  );
  useEffect(() => {
    setReviews(initialReviews || []);
  }, [reviewsSyncKey]);

  useEffect(() => {
    let alive = true;
    api
      .getStores()
      .then((data) => {
        if (!alive) return;
        const list = Array.isArray(data) ? data : data?.results || [];
        setStores(list);
        setStoreId((prev) => prev || list[0]?.id || '');
      })
      .catch(() => {
        if (!alive) return;
        setStores([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  const { roots, repliesByParent } = useMemo(() => {
    const rootsList = [];
    const map = {};
    const sorted = [...reviews].sort((a, b) => {
      const ta = new Date(a.createdAt || a.date || 0).getTime();
      const tb = new Date(b.createdAt || b.date || 0).getTime();
      return tb - ta;
    });
    for (const r of sorted) {
      const parentId = r.parentId ?? null;
      if (parentId) {
        if (!map[parentId]) map[parentId] = [];
        map[parentId].push(r);
      } else {
        rootsList.push(r);
      }
    }
    return { roots: rootsList, repliesByParent: map };
  }, [reviews]);

  const upsertReview = (updated) => {
    setReviews((prev) => {
      const idx = prev.findIndex((r) => r.id === updated.id);
      if (idx === -1) return [updated, ...prev];
      const next = [...prev];
      next[idx] = { ...next[idx], ...updated };
      return next;
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated || !gameId) return;
    setBusy(true);
    setError('');
    try {
      const created = await api.createReview({
        gameId,
        storeId,
        text: text.trim(),
      });
      setText('');
      upsertReview(created);
    } catch (err) {
      setError(err.message || 'ثبت نظر ناموفق بود');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="reviews-section">
      {!hideTitle && (
        <>
          <h2>نظرات کاربران</h2>
          <p className="muted reviews-note">
            تجربهٔ خرید و فروشگاه را بنویسید؛ لایک/دیسلایک برای همه باز است.
          </p>
        </>
      )}

      <div className="review-compose">
        {isAuthenticated ? (
          <form className="review-compose-form" onSubmit={onSubmit}>
            <h3>ثبت نظر</h3>
            <Field
              as="select"
              label="فروشگاه"
              value={storeId}
              onChange={(e) => setStoreId(e.target.value)}
              validate={(v) => validateRequired(v, 'فروشگاه را انتخاب کنید.')}
              required
            >
              {!storeId ? <option value="">انتخاب فروشگاه</option> : null}
              {stores.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nameFa || s.name || s.id}
                </option>
              ))}
            </Field>
            <Field
              as="textarea"
              label="متن نظر"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="درباره این بازی و فروشگاه بنویسید..."
              validate={(v) =>
                String(v || '').trim().length < 3
                  ? 'متن نظر باید حداقل ۳ کاراکتر باشد.'
                  : ''
              }
              error={error}
              required
              minLength={3}
            />
            <button type="submit" className="btn-accent" disabled={busy || !storeId}>
              {busy ? 'در حال ارسال...' : 'ارسال نظر'}
            </button>
          </form>
        ) : (
          <p className="review-login-hint muted">
            برای ثبت نظر{' '}
            <Link to={`/auth?tab=login&next=${encodeURIComponent(`/game/${gameId}`)}`}>
              وارد شوید
            </Link>{' '}
            یا ثبت‌نام کنید. لایک و دیسلایک بدون ورود هم فعال است.
          </p>
        )}
      </div>

      {!roots.length ? (
        <EmptyState
          variant="inline"
          icon="star"
          title="هنوز نظری ثبت نشده"
          description="اولین نفری باش که تجربه خرید این بازی را می‌نویسد."
        />
      ) : (
        <ul className="review-list review-list-flat">
          {roots.map((review) => (
            <ReviewItem
              key={review.id}
              review={review}
              replies={repliesByParent[review.id] || []}
              stores={stores}
              gameId={gameId}
              isAuthenticated={isAuthenticated}
              onVoted={upsertReview}
              onReplyPosted={upsertReview}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
