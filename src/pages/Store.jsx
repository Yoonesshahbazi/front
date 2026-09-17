import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import StoreActiveBar from '../components/StoreActiveBar';
import StoreFavicon from '../components/StoreFavicon';
import { catalogListPath, parsePageParam, unwrapList } from '../utils/pagination';
import { toPersianDigits } from '../utils/digits';
import { getVisitorKey } from '../utils/visitorKey';
import { breadcrumbJsonLd, storeHubJsonLd } from '../utils/jsonld';
import {
  isYungCenterStore,
  STORE_HUB_HOT_GAMES,
  storeHubH1,
  storeHubSeoDesc,
  storeHubSeoTitle,
} from '../utils/pageSeo';
import { FEATURED_ONLINE_STORES } from '../constants/stores';
import Seo from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { GameGridSkeleton, GenericPageSkeleton } from '../components/PageSkeletons';

const PAGE_SIZE = 24;
const CONSOLES = new Set(['all', 'playstation', 'xbox']);

function storeDisplayName(store) {
  return store?.nameFa || store?.name || store?.id || 'فروشگاه';
}

/**
 * Public store hub: games in stock at one marketplace store + SEO.
 * Route: /store/:id (e.g. /store/hajigame)
 */
export default function Store() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const consoleFilter = CONSOLES.has(params.get('console'))
    ? params.get('console')
    : 'all';
  const page = parsePageParam(params.get('page'));
  const [store, setStore] = useState(null);
  const [storeError, setStoreError] = useState(false);
  const [games, setGames] = useState([]);
  const [count, setCount] = useState(0);
  const [loadingStore, setLoadingStore] = useState(true);
  const [loadingGames, setLoadingGames] = useState(true);

  const patchParams = (patch, { resetPage = false } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      const dropPage = key === 'page' && Number(value) <= 1;
      const dropAll = key === 'console' && (value == null || value === 'all');
      if (value == null || value === '' || dropPage || dropAll) next.delete(key);
      else next.set(key, String(value));
    });
    if (resetPage) next.delete('page');
    setParams(next);
  };

  useEffect(() => {
    let alive = true;
    setStore(null);
    setStoreError(false);
    setLoadingStore(true);
    (async () => {
      try {
        let data = null;
        try {
          data = await api.getStore(id, { visitorKey: getVisitorKey() });
        } catch {
          const list = await api.getStores({
            kind: 'online',
            visitorKey: getVisitorKey(),
          });
          const rows = Array.isArray(list) ? list : list?.results || [];
          data = rows.find((s) => s?.id === id) || null;
        }
        if (!alive) return;
        if (!data) setStoreError(true);
        else setStore(data);
      } catch {
        if (alive) setStoreError(true);
      } finally {
        if (alive) setLoadingStore(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [id]);

  useEffect(() => {
    if (!store?.id || storeError) return undefined;
    let alive = true;
    (async () => {
      setLoadingGames(true);
      try {
        const data = await api.getGames({
          store: store.id,
          storeKind: 'online',
          console: consoleFilter,
          page,
          pageSize: PAGE_SIZE,
        });
        const { results, count: total } = unwrapList(data);
        if (alive) {
          setGames(results);
          setCount(total);
        }
      } catch {
        if (alive) {
          setGames([]);
          setCount(0);
        }
      } finally {
        if (alive) setLoadingGames(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [store, consoleFilter, page, storeError]);

  const patchStore = (_storeId, patch) => {
    setStore((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const name = storeDisplayName(store) || id;
  const path = catalogListPath(`/store/${encodeURIComponent(id)}`, {
    page,
    consoleFilter,
  });
  const seoTitle = storeHubSeoTitle(store ? name : '', { storeId: id });
  const seoDesc = storeHubSeoDesc(store ? name : '', { storeId: id });

  if (loadingStore) {
    return (
      <div className="page">
        <Seo title={seoTitle} description={seoDesc} path={`/store/${id}`} />
        <GenericPageSkeleton />
      </div>
    );
  }

  if (storeError || !store) {
    return (
      <div className="page">
        <Seo
          title="فروشگاه یافت نشد"
          description="این فروشگاه در کورمگا فعال نیست."
          path={`/store/${id}`}
          noindex
        />
        <EmptyState
          icon="shop"
          title="فروشگاه یافت نشد"
          description="این فروشگاه حذف شده یا هنوز فعال نیست. فروشگاه‌های تحت پوشش را از خانه ببین."
          actionLabel="بازگشت به خانه"
          actionTo="/"
        />
        <div className="store-hub-related" style={{ marginTop: '1.5rem' }}>
          <h2 className="muted" style={{ fontSize: '0.95rem' }}>
            فروشگاه‌های آنلاین
          </h2>
          <div className="store-chips" role="list">
            {FEATURED_ONLINE_STORES.map((s) => (
              <Link
                key={s.id}
                to={`/store/${s.id}`}
                className="store-chip"
              >
                {s.logo ? (
                  <StoreFavicon src={s.logo} width={16} height={16} />
                ) : null}
                {s.nameFa}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const kindLabel =
    store.storeKind === 'physical' || store.store_kind === 'physical'
      ? 'حضوری'
      : 'آنلاین';
  const delivery =
    store.deliveryLabel || store.delivery_label || '';

  return (
    <div className="page store-hub-page">
      <Seo
        title={seoTitle}
        description={seoDesc}
        path={path}
        image={store.logo || undefined}
      />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'بازی‌های آنلاین', url: '/games' },
            { name, url: `/store/${store.id}` },
          ]),
          storeHubJsonLd(store),
        ]}
      />

      <nav className="store-hub-crumb" aria-label="مسیر">
        <Link to="/">خانه</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/games">بازی‌ها</Link>
        <span aria-hidden="true"> / </span>
        <span>{name}</span>
      </nav>

      <header className="store-hub-hero">
        <div className="store-hub-identity">
          {store.logo ? (
            <StoreFavicon src={store.logo} width={40} height={40} loading="eager" />
          ) : null}
          <div>
            <h1>{storeHubH1(name, { storeId: id })}</h1>
            <p className="muted store-hub-lead">
              قیمت اکانت قانونی در {name} را برای{' '}
              <Link to="/game/ps-gta6">GTA 6</Link>،{' '}
              <Link to="/game/ps-ea-fc-27">فیفا ۲۷</Link>
              {' '}و{' '}
              <Link to="/game/ps-resident-evil-requiem">Requiem</Link>
              {' '}کنار بقیه فروشگاه‌ها می‌بینی.
              {isYungCenterStore(id)
                ? ' سرچ «بانگ سنتر» هم همین یانگ سنتر است.'
                : ''}{' '}
              کورمگا فروشگاه نیست؛ خرید در سایت خود فروشگاه تمام می‌شود.
            </p>
            <p className="store-hub-meta muted">
              {kindLabel}
              {delivery ? ` · ${delivery}` : ''}
            </p>
          </div>
        </div>
        <StoreActiveBar store={store} onStorePatch={patchStore} />
      </header>

      <section className="store-hub-hot" aria-label="بازی‌های داغ">
        <h2>GTA 6، فیفا ۲۷ و Requiem</h2>
        <div className="store-chips" role="list">
          {STORE_HUB_HOT_GAMES.map((g) => (
            <Link key={g.href} to={g.href} className="store-chip">
              {g.label}
              {g.labelFa ? ` (${g.labelFa})` : ''}
            </Link>
          ))}
        </div>
      </section>

      <div className="filter-tabs" style={{ marginBottom: '1.25rem' }}>
        {[
          { id: 'all', label: 'همه' },
          { id: 'playstation', label: 'PlayStation' },
          { id: 'xbox', label: 'Xbox' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={consoleFilter === tab.id ? 'tab active' : 'tab'}
            onClick={() =>
              patchParams(
                { console: tab.id === 'all' ? null : tab.id },
                { resetPage: true },
              )
            }
            aria-pressed={consoleFilter === tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {loadingGames
          ? 'در حال بارگذاری بازی‌ها'
          : `${toPersianDigits(count)} بازی یافت شد`}
      </p>

      {loadingGames ? (
        <GameGridSkeleton count={8} reels={false} />
      ) : games.length === 0 ? (
        <EmptyState
          icon="games"
          title="بازی موجودی از این فروشگاه نیست"
          description="فعلاً آفر موجودی ثبت نشده. همه بازی‌های آنلاین را ببین یا فروشگاه دیگری را امتحان کن."
          actionLabel="همه بازی‌ها"
          actionTo="/games"
        />
      ) : (
        <>
          <div className="game-grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} storeKind="online" />
            ))}
          </div>
          <Pagination
            page={page}
            count={count}
            pageSize={PAGE_SIZE}
            onChange={(p) => patchParams({ page: p })}
          />
        </>
      )}

      <section className="section store-hub-related">
        <h2>سایر فروشگاه‌ها</h2>
        <div className="store-chips" role="list">
          {FEATURED_ONLINE_STORES.filter((s) => s.id !== store.id).map((s) => (
            <Link
              key={s.id}
              to={`/store/${s.id}`}
              className="store-chip"
            >
              {s.logo ? (
                <StoreFavicon src={s.logo} width={16} height={16} />
              ) : null}
              {s.nameFa}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
