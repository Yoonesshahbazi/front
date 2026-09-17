import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import { GameGridSkeleton } from '../components/PageSkeletons';
import SegmentedTabs from '../components/SegmentedTabs';
import Field from '../components/Field';
import SolarIcon from '../components/SolarIcon';
import Seo from '../components/Seo';
import { parsePageParam, unwrapList } from '../utils/pagination';
import { toPersianDigits } from '../utils/digits';
import { isGta6SearchQuery } from '../utils/pageSeo';
import { withGta6LegalTable } from '../utils/gta6Catalog';
import { withFc27LegalTable } from '../utils/fc27Catalog';

const PAGE_SIZE = 12;

const KIND_TABS = [
  { id: 'online', label: 'آنلاین', icon: 'games' },
  { id: 'physical', label: 'حضوری', icon: 'shop' },
];

const CONSOLE_TABS = [
  { id: 'all', label: 'همه' },
  { id: 'playstation', label: 'پلی‌استیشن' },
  { id: 'xbox', label: 'ایکس‌باکس' },
];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  const kind = params.get('kind') === 'physical' ? 'physical' : 'online';
  const consoleFilter = params.get('console') || 'all';
  const page = parsePageParam(params.get('page'));

  const [draft, setDraft] = useState(q);
  const [results, setResults] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(() => Boolean(q));
  const [error, setError] = useState('');

  useEffect(() => {
    setDraft(q);
  }, [q]);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!q) {
        setResults([]);
        setCount(0);
        setError('');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const data = await api.search(q, {
          page,
          pageSize: PAGE_SIZE,
          storeKind: kind,
          console: consoleFilter,
        });
        const { results: list, count: total } = unwrapList(data);
        const pinnedGta = await withGta6LegalTable(list, total, {
          page,
          storeKind: kind,
          consoleFilter,
          query: q,
          getGame: api.getGame,
        });
        const pinned = await withFc27LegalTable(pinnedGta.list, pinnedGta.count, {
          page,
          storeKind: kind,
          consoleFilter,
          query: q,
          getGame: api.getGame,
        });
        if (alive) {
          setResults(pinned.list);
          setCount(pinned.count);
        }
      } catch {
        if (alive) {
          setResults([]);
          setCount(0);
          setError('جستجو انجام نشد. دوباره امتحان کن.');
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [q, page, kind, consoleFilter]);

  const patchParams = (patch, { resetPage = true, replace = true } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      const dropPage = key === 'page' && Number(value) <= 1;
      if (value == null || value === '' || value === 'all' || dropPage) {
        next.delete(key);
      } else next.set(key, String(value));
    });
    if (resetPage) next.delete('page');
    setParams(next, { replace });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = draft.trim();
    if (!next) return;
    patchParams({ q: next, kind, console: consoleFilter });
  };

  const countLabel = useMemo(() => {
    if (!q || loading || error) return '';
    return `${toPersianDigits(count)} نتیجه`;
  }, [q, loading, error, count]);

  const showGta6Path = isGta6SearchQuery(q);

  return (
    <div className="page search-page">
      <Seo
        title={q ? `جستجو: ${q}` : 'جستجوی بازی'}
        description="جستجوی اکانت قانونی پلی‌استیشن و ایکس‌باکس در Coremega."
        path="/search"
      />

      <div className="section-head search-head">
        <div>
          <h1>جستجوی بازی</h1>
          {q ? (
            <p className="muted search-query-line">
              برای «{q}»
              {countLabel ? ` · ${countLabel}` : ''}
            </p>
          ) : (
            <p className="muted">اسم بازی را بنویس؛ فارسی یا انگلیسی فرقی نمی‌کند.</p>
          )}
        </div>
      </div>

      <form className="search-page-form" onSubmit={onSubmit} role="search">
        <Field
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onClear={() => {
            setDraft('');
            if (q) patchParams({ q: null });
          }}
          placeholder="مثلاً GTA 6، فیفا ۲۷، اسپایدرمن…"
          aria-label="جستجوی بازی"
        />
        <button type="submit" className="btn-search-icon" aria-label="جستجو">
          <SolarIcon name="search" size={20} />
        </button>
      </form>

      <div className="search-filters">
        <SegmentedTabs
          items={KIND_TABS}
          value={kind}
          onChange={(id) => patchParams({ kind: id })}
          ariaLabel="کانال فروشگاه"
        />
        <SegmentedTabs
          items={CONSOLE_TABS}
          value={consoleFilter}
          onChange={(id) => patchParams({ console: id === 'all' ? null : id })}
          ariaLabel="کنسول"
        />
      </div>

      {showGta6Path ? (
        <aside className="game-gta-path" data-testid="search-gta6-path">
          <p>
            مسیر خرید قانونی <strong>GTA 6</strong> در ایران: ادیشن، ظرفیت، جدول قیمت،
            خرید در فروشگاه.
          </p>
          <p>
            <Link to="/landing/gta6">راهنمای جی‌تی‌ای ۶</Link>
            {' · '}
            <Link to="/game/ps-gta6">جدول قیمت /game/ps-gta6</Link>
          </p>
        </aside>
      ) : null}

      {loading && <GameGridSkeleton count={6} reels={false} />}

      {!loading && error && (
        <EmptyState
          icon="info"
          title="خطا در جستجو"
          description={error}
          actionLabel="تلاش دوباره"
          onAction={() => patchParams({ q, kind, console: consoleFilter })}
        />
      )}

      {!loading && !error && q && results.length === 0 && !showGta6Path && (
        <EmptyState
          icon="games"
          title="نتیجه‌ای پیدا نشد"
          description={`برای «${q}» چیزی نبود. املای ساده‌تر، بدون پسوند نسخه، یا کانال دیگر را امتحان کن.`}
          actionLabel="مشاهده همه بازی‌ها"
          actionTo={kind === 'physical' ? '/games/physical' : '/games'}
        />
      )}

      {!loading && !error && !q && (
        <EmptyState
          icon="info"
          title="چی می‌خوای پیدا کنی؟"
          description="نام بازی را بالا بنویس. می‌تونی فارسی بنویسی (فیفا) یا انگلیسی (FC)."
          actionLabel="برو به بازی‌ها"
          actionTo="/games"
          actionClassName="btn-ghost"
        />
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <div className="game-grid">
            {results.map((game) => (
              <GameCard key={game.id} game={game} storeKind={kind} />
            ))}
          </div>
          <Pagination
            page={page}
            count={count}
            pageSize={PAGE_SIZE}
            onChange={(p) =>
              patchParams({ page: p }, { resetPage: false, replace: false })
            }
          />
          <p className="muted search-foot-hint">
            نتیجه‌ها بر اساس نزدیک‌ترین عنوان و موجودی مرتب می‌شن.{' '}
            <Link to={kind === 'physical' ? '/games/physical' : '/games'}>
              همه بازی‌ها
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
