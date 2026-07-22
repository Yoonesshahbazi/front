import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!q.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      const data = await api.search(q);
      if (alive) {
        setResults(data);
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [q]);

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

      <div className="game-grid">
        {results.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
