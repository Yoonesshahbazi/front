import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import ChannelTabs from '../components/ChannelTabs';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import { unwrapList } from '../utils/pagination';
import Seo from '../components/Seo';
import { toPersianDigits } from '../utils/digits';

const PAGE_SIZE = 24;

/**
 * Shared games list for online vs physical channels.
 * storeKind: 'online' | 'physical'
 */
export default function Games({ storeKind = 'online' }) {
  const isPhysical = storeKind === 'physical';
  const [consoleFilter, setConsoleFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [games, setGames] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
    setConsoleFilter('all');
  }, [storeKind]);

  useEffect(() => {
    setPage(1);
  }, [consoleFilter]);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      try {
        const data = await api.getGamesByConsole(consoleFilter, {
          page,
          pageSize: PAGE_SIZE,
          storeKind,
        });
        const { results, count: total } = unwrapList(data);
        if (alive) {
          setGames(results);
          setCount(total);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [consoleFilter, page, storeKind]);

  return (
    <div className="page">
      <Seo
        title={isPhysical ? 'بازی‌های حضوری' : 'بازی‌های آنلاین'}
        description={
          isPhysical
            ? 'مقایسه قیمت و موجودی اکانت قانونی از فروشگاه‌های حضوری.'
            : 'مقایسه قیمت و موجودی اکانت قانونی پلی‌استیشن و ایکس‌باکس در فروشگاه‌های آنلاین. راهنمای خرید اکانت PS5 را قبل از پرداخت بخوانید.'
        }
        path={isPhysical ? '/games/physical' : '/games'}
      />
      <div className="section-head">
        <div>
          <h1>{isPhysical ? 'بازی‌های حضوری' : 'بازی‌های آنلاین'}</h1>
          <p className="muted" style={{ marginTop: '0.35rem' }}>
            {isPhysical
              ? 'قیمت و موجودی فقط از فروشنده‌های حضوری.'
              : 'قیمت و موجودی فروشگاه‌های آنلاین. برای خرید اکانت PS5 ظرفیت را مشخص کنید، بعد قیمت را مقایسه کنید.'}
          </p>
          {isPhysical ? null : (
            <p style={{ marginTop: '0.45rem' }}>
              <Link to="/guides/kharid-account-ps5" className="link-accent">
                راهنمای خرید اکانت PS5
              </Link>
            </p>
          )}
        </div>
        <ChannelTabs active={isPhysical ? 'physical' : 'online'} />
      </div>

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
            onClick={() => setConsoleFilter(tab.id)}
            aria-pressed={consoleFilter === tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {loading
          ? 'در حال بارگذاری بازی‌ها'
          : `${toPersianDigits(count)} بازی یافت شد`}
      </p>

      {loading ? (
        <div className="loading">در حال بارگذاری...</div>
      ) : games.length === 0 ? (
        <EmptyState
          icon={isPhysical ? 'shop' : 'games'}
          title={
            isPhysical
              ? 'هنوز بازی حضوری ثبت نشده'
              : 'بازی‌ای برای نمایش نیست'
          }
          description={
            isPhysical
              ? 'به‌زودی قیمت فروشگاه‌های حضوری اینجا می‌آید. فعلاً بازی‌های آنلاین را ببین.'
              : 'فیلتر کنسول را عوض کن یا کمی بعد دوباره سر بزن.'
          }
          actionLabel={isPhysical ? 'بازی‌های آنلاین' : undefined}
          actionTo={isPhysical ? '/games' : undefined}
        />
      ) : (
        <>
          <div className="game-grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} storeKind={storeKind} />
            ))}
          </div>
          <Pagination
            page={page}
            count={count}
            pageSize={PAGE_SIZE}
            onChange={setPage}
          />
        </>
      )}
    </div>
  );
}
