import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import { unwrapList } from '../utils/pagination';

const PAGE_SIZE = 10;

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [q]);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!q.trim()) {
        setResults([]);
        setCount(0);
        return;
      }
      setLoading(true);
      try {
        const data = await api.search(q, {
          page,
          pageSize: PAGE_SIZE,
          storeKind: 'online',
        });
        const { results: list, count: total } = unwrapList(data);
        if (alive) {
          setResults(list);
          setCount(total);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [q, page]);

  return (
    <div className="page">
      <div className="section-head">
        <h1>نتایج جستجو</h1>
        {q && <p className="muted">برای «{q}»</p>}
      </div>

      {loading && <div className="loading">در حال جستجو...</div>}

      {!loading && q && results.length === 0 && (
        <EmptyState
          icon="games"
          title="نتیجه‌ای پیدا نشد"
          description={`برای «${q}» بازی‌ای نبود. املای دیگری یا نام کوتاه‌تر را امتحان کن.`}
          actionLabel="مشاهده همه بازی‌ها"
          actionTo="/games"
        />
      )}

      {!loading && !q && (
        <EmptyState
          icon="info"
          title="عبارتی برای جستجو وارد کن"
          description="نام بازی را در نوار جستجوی بالای صفحه بنویس تا نتایج اینجا بیاید."
          actionLabel="برو به بازی‌ها"
          actionTo="/games"
          actionClassName="btn-ghost"
        />
      )}

      {!loading && results.length > 0 && (
        <>
          <div className="game-grid">
            {results.map((game) => (
              <GameCard key={game.id} game={game} storeKind="online" />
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
