import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import GameCard from '../components/GameCard';
import HomeFold from '../components/HomeFold';
import BlogCover from '../components/BlogCover';
import ChannelTabs from '../components/ChannelTabs';
import { GameGridSkeleton, HomeBlogSkeleton } from '../components/PageSkeletons';
import StoreFavicon from '../components/StoreFavicon';
import EmptyState from '../components/EmptyState';
import SolarIcon from '../components/SolarIcon';
import { useUserAuth } from '../context/UserAuthContext';
import { unwrapList } from '../utils/pagination';
import { shortBlogTitle } from '../utils/blogTitle';
import { getVisitorKey } from '../utils/visitorKey';
import Seo from '../components/Seo';
import Gta6Countdown from '../components/Gta6Countdown';
import JsonLd from '../components/JsonLd';
import { organizationJsonLd, websiteJsonLd } from '../utils/jsonld';
import { formatSyncDateTime } from '../utils/formatSync';
import { FEATURED_ONLINE_STORES } from '../constants/stores';
import { deferUntilIdle } from '../utils/deferUntilIdle';
import { homeVisibleGameCount } from '../utils/homePaint';
import { usePageBgBlack } from '../utils/pageBgBlack';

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
  usePageBgBlack();
  const { isAuthenticated } = useUserAuth();
  const [filter, setFilter] = useState(DEFAULT_HOME_FILTER);
  const [games, setGames] = useState([]);
  const [stores, setStores] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [syncMeta, setSyncMeta] = useState(null);
  const [syncLoading, setSyncLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [extrasLoading, setExtrasLoading] = useState(true);
  const [revealRest, setRevealRest] = useState(false);
  const gamesSectionRef = useRef(null);

  // Sync meta alone — don't wait on stores/blog or the timestamp never lands.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const sync = await api.getSyncMeta().catch(() => null);
        if (!alive) return;
        setSyncMeta(sync && typeof sync === 'object' ? sync : null);
      } finally {
        if (alive) setSyncLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [storeList, blogList] = await Promise.all([
          api
            .getStores({ kind: 'online', visitorKey: getVisitorKey() })
            .catch(() => []),
          api.getBlogHome().catch(() => []),
        ]);
        if (!alive) return;
        setStores(Array.isArray(storeList) ? storeList : storeList?.results || []);
        setBlogPosts(Array.isArray(blogList) ? blogList : []);
      } finally {
        if (alive) setExtrasLoading(false);
      }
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
        title="Coremega | شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی"
        description="Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید."
        path="/"
      />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <HomeFold>
        <div className="brand-strip">
        <div className="brand-strip-identity">
          <picture>
            <source srcSet="/logo.webp?v=5" type="image/webp" />
            <img
              src="/logo.png?v=5"
              alt="Coremega"
              className="brand-strip-logo"
              width={132}
              height={104}
              decoding="async"
              fetchPriority="low"
            />
          </picture>
        </div>
        <div className="brand-strip-body">
          <h1 id="brand-strip-title" className="brand-strip-title">
            دیگه چیزی نمونده ها
          </h1>
          <div className="home-fold-countdown">
            <Gta6Countdown compact />
          </div>
          <div className="brand-strip-foot">
            <div className="brand-strip-actions">
              <Link
                to="/game/ps-gta6"
                className="home-fold-btn home-fold-btn--fill home-fold-btn--white"
              >
                <span className="home-presale-label">
                  <span>پیش‌فروش</span>
                  <img
                    src="/hero/gta6-mark-20.webp"
                    alt=""
                    width={24}
                    height={24}
                    decoding="async"
                  />
                </span>
              </Link>
              {!isAuthenticated ? (
                <Link to="/auth" className="home-fold-btn home-fold-btn--glass">
                  ورود / ثبت‌نام
                </Link>
              ) : null}
            </div>
          </div>
        </div>
        </div>
      </HomeFold>

      <section className="section" ref={gamesSectionRef} id="home-games">
        <div className="section-head home-games-head">
          <div className="home-games-title">
            <h2>بازی‌ها</h2>
            <p
              className="brand-strip-sync home-games-sync"
              aria-busy={syncLoading ? 'true' : undefined}
            >
              <span
                className={`brand-strip-sync-dot${syncLoading ? ' is-loading' : ''}`}
                aria-hidden="true"
              />
              <span>
                به‌روزرسانی قیمت‌ها{' '}
                {syncLoading ? (
                  <span
                    className="brand-strip-sync-ellipsis"
                    data-testid="brand-strip-sync-loading"
                    aria-label="در حال بارگذاری"
                  >
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </span>
                ) : syncMeta?.syncedAt ? (
                  <time dateTime={syncMeta.syncedAt}>
                    {formatSyncDateTime(syncMeta.syncedAt)}
                  </time>
                ) : null}
              </span>
            </p>
          </div>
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
          <GameGridSkeleton />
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
            <div className="game-grid game-grid--reels">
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
                بیشتر
                <SolarIcon
                  name="back"
                  size={18}
                  className="home-games-more-icon"
                />
              </Link>
            </div>
          </>
        )}
      </section>

      <section className="section stores-strip">
        <h2>فروشگاه‌های آنلاین</h2>
        <p className="muted stores-strip-hint">
          فروشگاه را انتخاب کن و موجودی بازی‌هایش را ببین.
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

      {extrasLoading ? <HomeBlogSkeleton /> : null}
      {!extrasLoading && blogPosts.length > 0 ? (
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
