import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import BannerCarousel from '../components/BannerCarousel';
import { buildOutboundUrl } from '../utils/outboundUrl';
import { trackOutboundClick } from '../utils/trackOutbound';

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [banners, setBanners] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const [bannerList, games, featuredGames, storeList] = await Promise.all([
        api.getBanners(),
        api.getTrendingGames(),
        api.getFeaturedGames().catch(() => []),
        api.getStores().catch(() => []),
      ]);
      const list = Array.isArray(games) ? games : games?.results || [];
      const featuredList = Array.isArray(featuredGames)
        ? featuredGames
        : featuredGames?.results || [];
      const storeRows = Array.isArray(storeList) ? storeList : storeList?.results || [];
      if (alive) {
        setBanners(bannerList);
        setTrending(list);
        setFeatured(featuredList);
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

      {!loading && featured.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>بازی‌های منتخب لانچ</h2>
            <Link to="/games" className="link-accent">
              همه بازی‌ها
            </Link>
          </div>
          <div className="game-grid">
            {featured.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}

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
                {
                  id: 'yungcenter',
                  name: 'Yung Center',
                  nameFa: 'یانگ سنتر',
                  url: 'https://yungcenter.com/',
                  logo: '/stores/yungcenter.png',
                },
              ]
          ).map((store) => {
            const href = buildOutboundUrl(store.url, {
              storeId: store.id,
              store,
            });
            return (
              <a
                key={store.id || store.name}
                className="store-chip"
                href={href || store.url}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackOutboundClick({
                    storeId: store.id,
                    url: href || store.url,
                  })
                }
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
            );
          })}
        </div>
      </section>
    </div>
  );
}
