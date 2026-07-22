import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import BannerCarousel from '../components/BannerCarousel';

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const [bannerList, games] = await Promise.all([
        api.getBanners(),
        api.getTrendingGames(),
      ]);
      const withBest = await Promise.all(
        games.map(async (g) => {
          const full = await api.getGame(g.id, 3);
          return {
            ...g,
            bestOffer: full?.bestOffer ?? null,
          };
        })
      );
      if (alive) {
        setBanners(bannerList);
        setTrending(withBest);
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="page home-page">
      <BannerCarousel slides={banners} />

      <section className="brand-strip">
        <img src="/logo.png" alt="Coremega" className="brand-strip-logo" />
        <p>
          مقایسه قیمت نصب بازی PlayStation و Xbox در فروشگاه‌های آنلاین — چند
          بازی انتخاب کن، پیشنهاد هوشمند فروشگاه بگیر.
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>بازی‌های روز</h2>
          <Link to="/games" className="link-accent">
            همه بازی‌ها
          </Link>
        </div>

        {loading ? (
          <div className="loading">در حال بارگذاری...</div>
        ) : (
          <div className="game-grid">
            {trending.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </section>

      <section className="section stores-strip">
        <h2>فروشگاه‌های تحت پوشش</h2>
        <div className="store-chips">
          {[
            { name: 'Yung Center', url: 'https://yungcenter.com/' },
            { name: 'HalaGame', url: 'https://halagame.ir/' },
            { name: 'HajiGame', url: 'https://hajigame.ir/' },
            { name: 'Nakhl Market', url: 'https://nakhlmarket.com/' },
          ].map((store) => (
            <a
              key={store.name}
              className="store-chip"
              href={store.url}
              target="_blank"
              rel="noreferrer"
            >
              {store.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
