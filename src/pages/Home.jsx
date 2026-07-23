import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import BannerCarousel from '../components/BannerCarousel';

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [banners, setBanners] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const [bannerList, games, storeList] = await Promise.all([
        api.getBanners(),
        api.getTrendingGames(),
        api.getStores().catch(() => []),
      ]);
      const list = Array.isArray(games) ? games : games?.results || [];
      const storeRows = Array.isArray(storeList) ? storeList : storeList?.results || [];
      if (alive) {
        setBanners(bannerList);
        setTrending(list);
        setStores(storeRows);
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
          {(stores.length
            ? stores
            : [
                { id: 'yungcenter', name: 'Yung Center', nameFa: 'یانگ سنتر', url: 'https://yungcenter.com/', logo: '/stores/yungcenter.png' },
              ]
          ).map((store) => (
            <a
              key={store.id || store.name}
              className="store-chip"
              href={store.url}
              target="_blank"
              rel="noreferrer"
            >
              {store.logo ? (
                <img
                  src={store.logo}
                  alt=""
                  width={16}
                  height={16}
                  className="store-favicon"
                  loading="lazy"
                />
              ) : null}
              {store.nameFa || store.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
