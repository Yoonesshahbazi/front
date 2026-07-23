import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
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
        const data = await api.search(q, { page, pageSize: PAGE_SIZE });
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
        <p className="empty-hint">بازی‌ای پیدا نشد. عبارت دیگری امتحان کن.</p>
      )}

      {!loading && !q && (
        <p className="empty-hint">یک عبارت در نوار جستجو وارد کن.</p>
      )}

      {!loading && results.length > 0 && (
        <>
          <div className="game-grid">
            {results.map((game) => (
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
