import { useEffect, useState } from 'react';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import Pagination from '../components/Pagination';
import { unwrapList } from '../utils/pagination';

const PAGE_SIZE = 10;

export default function Games() {
  const [consoleFilter, setConsoleFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [games, setGames] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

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
  }, [consoleFilter, page]);

  return (
    <div className="page">
      <div className="section-head">
        <h1>لیست بازی‌ها</h1>
        <div className="filter-tabs">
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
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">در حال بارگذاری...</div>
      ) : games.length === 0 ? (
        <p className="empty-hint">بازی موجودی برای نمایش نیست.</p>
      ) : (
        <>
          <div className="game-grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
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
