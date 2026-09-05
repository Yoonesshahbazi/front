import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import BannerCarousel from '../components/BannerCarousel';
import BlogCover from '../components/BlogCover';
import ChannelTabs from '../components/ChannelTabs';
import StoreFavicon from '../components/StoreFavicon';
import EmptyState from '../components/EmptyState';
import { useUserAuth } from '../context/UserAuthContext';
import { unwrapList } from '../utils/pagination';
import { shortBlogTitle } from '../utils/blogTitle';
import { getVisitorKey } from '../utils/visitorKey';
import Seo from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { organizationJsonLd, websiteJsonLd } from '../utils/jsonld';
import { formatSyncDateTime } from '../utils/formatSync';
import { bannerSrcSet, resolveMediaUrl } from '../utils/media';
import { homeLcpBanner, homeLcpSlide, mergeHomeBanners } from '../constants/homeLcp';
import { FEATURED_ONLINE_STORES } from '../constants/stores';
import { deferUntilIdle } from '../utils/deferUntilIdle';
import { homeVisibleGameCount } from '../utils/homePaint';

const HOME_FILTERS = [
  { id: 'popular', label: 'پرطرفدار' },
  { id: 'good_value', label: 'خوش‌قیمت' },
  { id: 'newest', label: 'تازه‌ترین' },
  { id: 'playstation', label: 'پلی‌استیشن' },
  { id: 'xbox', label: 'ایکس‌باکس' },
];

const HOME_PAGE_SIZE = 12;
/** Keep popular list same size as other home filters — smaller DOM on first paint. */
const POPULAR_PAGE_SIZE = 12;
const DEFAULT_HOME_FILTER = 'popular';

export default function Home() {
  const { isAuthenticated, loading: authLoading } = useUserAuth();
  const [filter, setFilter] = useState(DEFAULT_HOME_FILTER);
  const [games, setGames] = useState([]);
  const [banners, setBanners] = useState(() => [homeLcpSlide()]);
  const [stores, setStores] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [syncMeta, setSyncMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [revealRest, setRevealRest] = useState(false);
  const gamesSectionRef = useRef(null);
  // Prefer live first slide when known; otherwise the static campaign LCP asset
  // so <link rel=preload> is present from the first React paint (and index.html).
  const lcpBanner = banners[0]?.banner
    ? resolveMediaUrl(banners[0].banner)
    : homeLcpBanner();

  useEffect(() => {
    let alive = true;
    (async () => {
      const [bannerList, storeList, blogList, sync] = await Promise.all([
        api.getBanners().catch(() => []),
        api
          .getStores({ kind: 'online', visitorKey: getVisitorKey() })
          .catch(() => []),
        api.getBlogHome().catch(() => []),
        api.getSyncMeta().catch(() => null),
      ]);
      if (!alive) return;
      setBanners(mergeHomeBanners(bannerList));
      setStores(Array.isArray(storeList) ? storeList : storeList?.results || []);
      setBlogPosts(Array.isArray(blogList) ? blogList : []);
      setSyncMeta(sync && typeof sync === 'object' ? sync : null);
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setRevealRest(false);
      try {
        let data = await api.getGames({
          label: filter,
          storeKind: 'online',
          page: 1,
          pageSize:
            filter === 'popular' ? POPULAR_PAGE_SIZE : HOME_PAGE_SIZE,
        });
        let { results } = unwrapList(data);
        // Popular is in-stock-only + cached server-side. If the pool cache
        // briefly blanks, fall back so the home grid is never an empty void.
        if (filter === 'popular' && results.length === 0) {
          data = await api.getGames({
            label: 'newest',
            storeKind: 'online',
            page: 1,
            pageSize: HOME_PAGE_SIZE,
          });
          ({ results } = unwrapList(data));
          if (results.length === 0) {
            data = await api.getGames({
              label: 'all',
              storeKind: 'online',
              page: 1,
              pageSize: HOME_PAGE_SIZE,
            });
            ({ results } = unwrapList(data));
          }
        }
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
  }, [filter]);

  useEffect(() => {
    if (loading) return undefined;
    return deferUntilIdle(() => setRevealRest(true), 2500);
  }, [loading, filter]);

  const stripStores = stores.length ? stores : FEATURED_ONLINE_STORES;
  const visibleGames = games.slice(
    0,
    homeVisibleGameCount(games.length, revealRest),
  );

  return (
    <div className="page home-page">
      <Seo
        title="Coremega | مقایسه قیمت بازی"
        description="مقایسه قیمت اکانت قانونی پلی‌استیشن و ایکس‌باکس بین فروشگاه‌های واقعی — قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید."
        path="/"
        preloadImage={lcpBanner || undefined}
        preloadSrcSet={lcpBanner ? bannerSrcSet(lcpBanner) : undefined}
        preloadSizes="(max-width: 860px) 100vw, 1120px"
      />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <BannerCarousel slides={banners} />

      <section className="brand-strip" aria-labelledby="brand-strip-title">
        <div className="brand-strip-identity">
          <picture>
            <source srcSet="/logo.webp" type="image/webp" />
            <img
              src="/logo.png"
              alt="Coremega"
              className="brand-strip-logo"
              width={88}
              height={63}
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </div>
        <div className="brand-strip-body">
          <h1 id="brand-strip-title" className="brand-strip-title">
            مقایسه قیمت اکانت قانونی
          </h1>
          <p className="brand-strip-lead">
            پلی‌استیشن ۵ و ایکس‌باکس را بین فروشگاه‌های آنلاین ببین؛ چند بازی
            انتخاب کن و پیشنهاد هوشمند بگیر. برای{' '}
            <Link to="/guides/kharid-account-ps5">خرید اکانت PS5</Link> اول ظرفیت و
            قیمت را مقایسه کن. برای{' '}
            <Link to="/game/ps-ea-fc-27">فیفا ۲۷</Link> هم قیمت و ظرفیت را یک‌جا ببین.
          </p>
          <div className="brand-strip-foot">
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
            {syncMeta?.syncedAt ? (
              <p className="brand-strip-sync muted">
                <span className="brand-strip-sync-dot" aria-hidden="true" />
                <span>
                  به‌روز{' '}
                  <time dateTime={syncMeta.syncedAt}>
                    {formatSyncDateTime(syncMeta.syncedAt)}
                  </time>
                  {syncMeta.offerCount ? (
                    <>
                      {' '}
                      · {Number(syncMeta.offerCount).toLocaleString('fa-IR')}{' '}
                      آفر
                    </>
                  ) : null}
                </span>
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section" ref={gamesSectionRef} id="home-games">
        <div className="section-head home-games-head">
          <h2>بازی‌ها</h2>
          <div className="home-games-head-actions">
            <Link to="/games" className="link-accent">
              مشاهده همه بازی‌ها
            </Link>
            <ChannelTabs active="online" />
          </div>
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

        {loading ? (
          <div
            className="game-grid game-grid--skeleton"
            aria-busy="true"
            aria-label="در حال بارگذاری بازی‌ها"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="game-card game-card--skeleton" aria-hidden="true">
                <div className="game-card-media">
                  <div className="cover-fallback" />
                  <div className="game-card-glass">
                    <span className="skel-line skel-line--title" />
                    <span className="skel-line skel-line--sub" />
                    <span className="skel-line skel-line--price" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : games.length === 0 ? (
          <EmptyState
            icon="games"
            title="بازی‌ای در این فیلتر نیست"
            description="برچسب دیگری را انتخاب کن یا همه بازی‌ها را ببین."
            actionLabel="مشاهده همه بازی‌ها"
            actionTo="/games"
          />
        ) : (
          <>
            <div className="game-grid">
              {visibleGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  storeKind="online"
                />
              ))}
            </div>
            <div className="home-games-more">
              <Link to="/games" className="btn-plain">
                مشاهده همه بازی‌ها
              </Link>
            </div>
          </>
        )}
      </section>

      <section className="section stores-strip">
        <h2>فروشگاه‌های آنلاین تحت پوشش</h2>
        <p className="muted stores-strip-hint">
          صفحه هر فروشگاه را باز کن تا بازی‌ها و موجودی همان فروشگاه را ببینی.
          بازی‌های فروشگاه‌های حضوری در بخش جدا هستند.
        </p>
        <div className="store-chips" role="list">
          {stripStores.map((store) => (
            <Link
              key={store.id || store.name}
              to={`/store/${store.id}`}
              className="store-chip"
            >
              {store.logo ? (
                <StoreFavicon src={store.logo} width={16} height={16} />
              ) : null}
              {store.nameFa || store.name}
            </Link>
          ))}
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
            {blogPosts.slice(0, 3).map((post) => (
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

      <aside className="game-gta-path home-gta-path" data-testid="home-gta6-path">
        <p>
          مسیر خرید قانونی <strong>GTA 6</strong> در ایران: ادیشن، ظرفیت، جدول قیمت،
          خرید در فروشگاه.
        </p>
        <p>
          <Link to="/landing/gta6">راهنمای جی‌تی‌ای ۶</Link>
          {' · '}
          <Link to="/game/ps-gta6">جدول قیمت اکانت قانونی</Link>
        </p>
      </aside>
    </div>
  );
}
