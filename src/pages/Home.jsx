import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import BannerCarousel from '../components/BannerCarousel';
import BlogCover from '../components/BlogCover';
import ChannelTabs from '../components/ChannelTabs';
import StoreActiveBar from '../components/StoreActiveBar';
import EmptyState from '../components/EmptyState';
import { useUserAuth } from '../context/UserAuthContext';
import { unwrapList } from '../utils/pagination';
import { shortBlogTitle } from '../utils/blogTitle';
import { getVisitorKey } from '../utils/visitorKey';
import Seo from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { organizationJsonLd, websiteJsonLd } from '../utils/jsonld';

const HOME_FILTERS = [
  { id: 'popular', label: 'پرطرفدار' },
  { id: 'good_value', label: 'خوش‌قیمت' },
  { id: 'newest', label: 'تازه‌ترین' },
  { id: 'playstation', label: 'پلی‌استیشن' },
  { id: 'xbox', label: 'ایکس‌باکس' },
];

const HOME_PAGE_SIZE = 12;
const POPULAR_PAGE_SIZE = 15;
const DEFAULT_HOME_FILTER = 'popular';

export default function Home() {
  return (
    <>
      <Seo
        title="Coremega | مقایسه قیمت بازی"
        description="مقایسه قیمت اکانت قانونی پلی‌استیشن و ایکس‌باکس بین فروشگاه‌های واقعی — قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید."
        path="/"
      />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <HomeInner />
    </>
  );
}

function HomeInner() {
  const { isAuthenticated, loading: authLoading } = useUserAuth();
  const [filter, setFilter] = useState(DEFAULT_HOME_FILTER);
  const [storeFilter, setStoreFilter] = useState(null);
  const [games, setGames] = useState([]);
  const [banners, setBanners] = useState([]);
  const [stores, setStores] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const gamesSectionRef = useRef(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [bannerList, storeList, blogList] = await Promise.all([
        api.getBanners().catch(() => []),
        api
          .getStores({ kind: 'online', visitorKey: getVisitorKey() })
          .catch(() => []),
        api.getBlogHome().catch(() => []),
      ]);
      if (!alive) return;
      setBanners(Array.isArray(bannerList) ? bannerList : []);
      setStores(Array.isArray(storeList) ? storeList : storeList?.results || []);
      setBlogPosts(Array.isArray(blogList) ? blogList : []);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const patchStore = (storeId, patch) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, ...patch } : s)),
    );
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      try {
        const data = await api.getGames({
          label: filter,
          store: storeFilter || undefined,
          storeKind: 'online',
          page: 1,
          pageSize:
            filter === 'popular' ? POPULAR_PAGE_SIZE : HOME_PAGE_SIZE,
        });
        const { results } = unwrapList(data);
        if (alive) setGames(results);
      } catch {
        if (alive) setGames([]);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [filter, storeFilter]);

  const activeStore = stores.find((s) => s.id === storeFilter);

  const onStoreChipClick = (storeId) => {
    setStoreFilter((prev) => (prev === storeId ? null : storeId));
    // Scroll to games after state update paints
    requestAnimationFrame(() => {
      gamesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="page home-page">
      <BannerCarousel slides={banners} />

      <section className="brand-strip">
        <img src="/logo.png" alt="Coremega" className="brand-strip-logo" />
        <div className="brand-strip-body">
          <p>
            مقایسه قیمت نصب بازی PlayStation و Xbox در فروشگاه‌های آنلاین — چند
            بازی انتخاب کن، پیشنهاد هوشمند فروشگاه بگیر.
          </p>
          <div className="brand-strip-actions">
            <Link to="/partners" className="btn-accent">
              همکاری با ما
            </Link>
            <Link to="/guides/ps-account-capacities" className="btn-plain">
              راهنمای ظرفیت‌ها
            </Link>
            {!authLoading && !isAuthenticated ? (
              <Link to="/auth" className="btn-plain">
                ورود / ثبت‌نام
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section" ref={gamesSectionRef} id="home-games">
        <div className="section-head home-games-head">
          <h2>بازی‌ها</h2>
          <ChannelTabs active="online" />
        </div>

        <div className="filter-tabs home-filter-tabs" role="tablist" aria-label="فیلتر بازی‌ها">
          {HOME_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={filter === tab.id ? 'tab active' : 'tab'}
              onClick={() =>
                setFilter((prev) =>
                  prev === tab.id ? DEFAULT_HOME_FILTER : tab.id,
                )
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeStore ? (
          <StoreActiveBar
            store={activeStore}
            onClear={() => setStoreFilter(null)}
            onStorePatch={patchStore}
          />
        ) : null}

        {loading ? (
          <div className="loading">در حال بارگذاری...</div>
        ) : games.length === 0 ? (
          <EmptyState
            icon="games"
            title={
              storeFilter
                ? 'بازی موجودی از این فروشگاه نیست'
                : 'بازی‌ای در این فیلتر نیست'
            }
            description={
              storeFilter
                ? 'فیلتر فروشگاه را بردار یا برچسب دیگری را امتحان کن.'
                : 'برچسب دیگری را انتخاب کن یا همه بازی‌ها را ببین.'
            }
            actionLabel="مشاهده همه بازی‌ها"
            actionTo="/games"
          />
        ) : (
          <div className="game-grid">
            {games.map((game, i) => (
              <GameCard
                key={game.id}
                game={game}
                priority={i < 4}
                storeKind="online"
              />
            ))}
          </div>
        )}
      </section>

      <section className="section stores-strip">
        <h2>فروشگاه‌های آنلاین تحت پوشش</h2>
        <p className="muted stores-strip-hint">
          روی فروشگاه بزن تا بازی‌های موجود همان فروشگاه فیلتر شود. بازی‌های
          فروشگاه‌های حضوری در بخش جدا هستند.
        </p>
        <div className="store-chips" role="list">
          {(stores.length
            ? stores
            : [
                {
                  id: 'yungcenter',
                  name: 'Yung Center',
                  nameFa: 'یانگ سنتر',
                  logo: '/stores/yungcenter.png',
                },
              ]
          ).map((store) => {
            const active = storeFilter === store.id;
            return (
              <button
                key={store.id || store.name}
                type="button"
                role="listitem"
                className={active ? 'store-chip active' : 'store-chip'}
                aria-pressed={active}
                onClick={() => onStoreChipClick(store.id)}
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
              </button>
            );
          })}
        </div>
      </section>

      {blogPosts.length > 0 ? (
        <section className="section home-blog">
          <div className="section-head">
            <h2>بلاگ</h2>
            <Link to="/blog" className="link-accent">
              مشاهده همه
            </Link>
          </div>
          <div className="blog-grid blog-grid-home">
            {blogPosts.slice(0, 4).map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
                <div className="blog-card-cover">
                  <BlogCover src={post.coverImage} />
                </div>
                <div className="blog-card-body">
                  <span className="blog-card-meta">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString('fa-IR')
                      : 'جدید'}
                  </span>
                  <strong>{shortBlogTitle(post.titleFa || post.title, 48)}</strong>
                  <p>{(post.excerptFa || post.excerpt || '').slice(0, 110)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
