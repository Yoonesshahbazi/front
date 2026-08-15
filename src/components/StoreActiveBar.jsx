import { useState } from 'react';
import { api } from '../services/api';
import SolarIcon from './SolarIcon';
import StoreFavicon from './StoreFavicon';
import { getVisitorKey } from '../utils/visitorKey';

function mapsUrl(address) {
  const q = (address || '').trim();
  if (!q) return '';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/**
 * Compact strip for a selected / hub store:
 * site link · heart like+count · navigate/address (if any)
 * Optional onClear → «حذف فیلتر» (home chip filter).
 */
export default function StoreActiveBar({ store, onClear, onStorePatch }) {
  const [busyLike, setBusyLike] = useState(false);
  if (!store) return null;

  const site =
    store.entryUrl ||
    store.entry_url ||
    store.url ||
    store.telegramUrl ||
    store.telegram_url ||
    '';
  const address = (store.address || '').trim();
  const liked = Boolean(store.liked);
  const likes = Number(store.likesCount ?? store.likes_count ?? 0) || 0;
  const mapHref = mapsUrl(address);

  const onLike = async () => {
    if (busyLike || !store.id) return;
    setBusyLike(true);
    try {
      const res = await api.toggleStoreLike(store.id, getVisitorKey());
      onStorePatch?.(store.id, {
        liked: res.liked,
        likesCount: res.likesCount ?? res.likes_count ?? 0,
      });
    } catch {
      /* ignore */
    } finally {
      setBusyLike(false);
    }
  };

  return (
    <div className="home-store-filter-bar">
      <div className="store-active-main">
        {store.logo ? (
          <StoreFavicon src={store.logo} width={20} height={20} loading="eager" />
        ) : null}
        <strong className="store-active-name">
          {store.nameFa || store.name}
        </strong>
        <div className="store-active-actions" role="group" aria-label="عملیات فروشگاه">
          {site ? (
            <a
              href={site}
              target="_blank"
              rel="noreferrer"
              className="store-active-btn"
              title="سایت فروشگاه"
            >
              سایت
            </a>
          ) : null}
          <button
            type="button"
            className={liked ? 'store-active-btn is-liked' : 'store-active-btn'}
            onClick={onLike}
            disabled={busyLike}
            aria-pressed={liked}
            title={liked ? 'برداشتن لایک' : 'لایک فروشگاه'}
          >
            <SolarIcon name="heart" active={liked} size={16} />
            <span>{likes.toLocaleString('fa-IR')}</span>
          </button>
          {address ? (
            mapHref ? (
              <a
                href={mapHref}
                target="_blank"
                rel="noreferrer"
                className="store-active-btn store-active-address"
                title={address}
              >
                <SolarIcon name="navigate" size={16} />
                <span className="store-active-address-text">{address}</span>
              </a>
            ) : (
              <span className="store-active-btn store-active-address" title={address}>
                <SolarIcon name="navigate" size={16} />
                <span className="store-active-address-text">{address}</span>
              </span>
            )
          ) : null}
        </div>
      </div>
      {typeof onClear === 'function' ? (
        <button type="button" className="link-accent" onClick={onClear}>
          حذف فیلتر
        </button>
      ) : null}
    </div>
  );
}
