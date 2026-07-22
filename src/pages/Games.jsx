import { useEffect, useState } from 'react';
import { api } from '../services/api';
import GameCard from '../components/GameCard';

export default function Games() {
  const [consoleFilter, setConsoleFilter] = useState('all');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const list = await api.getGamesByConsole(consoleFilter);
      const withBest = await Promise.all(
        list.map(async (g) => {
          const full = await api.getGame(g.id);
          return {
            ...g,
            bestOffer: full?.bestOffer ?? null,
          };
        })
      );
      if (alive) {
        setGames(withBest);
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [consoleFilter]);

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
      ) : (
        <div className="game-grid">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
