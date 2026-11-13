import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { api } from '../services/api';
import StorePriceList from '../components/StorePriceList';
import StoreReviews from '../components/StoreReviews';
import SegmentedTabs from '../components/SegmentedTabs';
import EmptyState from '../components/EmptyState';
import SolarIcon from '../components/SolarIcon';
import { formatPrice } from '../utils/format';
import { deliveryLabel } from '../utils/delivery';
import { offersExcludingBest } from '../utils/offerList';
import { getOfferOutbound } from '../utils/storeEntry';
import AffiliateCodeChip from '../components/AffiliateCodeChip';
import {
  affiliateDiscountStarText,
  shortCapacityLabel,
} from '../utils/affiliateDisplay';
import { openStoreOutbound } from '../utils/openStoreOutbound';
import { parkTabBarUnderHeader } from '../utils/detailTabStick';
import { usePageBgBlack } from '../utils/pageBgBlack';
import { useUserAuth } from '../context/UserAuthContext';
import GameHero from '../components/GameHero';
import StoreFavicon from '../components/StoreFavicon';
import Seo, { absoluteAssetUrl } from '../components/Seo';
import JsonLd from '../components/JsonLd';
import GameOffersTable from '../components/GameOffersTable';
import RelatedBlogLinks from '../components/RelatedBlogLinks';
import { GameDetailSkeleton } from '../components/PageSkeletons';
import { guessGameCoverPath, resolveMediaUrl } from '../utils/media';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  gameProductJsonLd,
} from '../utils/jsonld';
import {
  gameDetailSeoTitle,
  gta6LegalPathSeoDesc,
  fc27LegalPathSeoDesc,
  dawnwalkerLegalPathSeoDesc,
  isGta6GameId,
  isFc27GameId,
  isDawnwalkerGameId,
  GTA6_CANONICAL_GAME_ID,
  FC27_CANONICAL_GAME_ID,
  canonicalGameId,
  shouldNoindexGamePage,
} from '../utils/pageSeo';

const CAPACITY_MARKS = {
  1: ['/patterns/capacity-1.png?v=1', '/patterns/capacity-1-off.png?v=1'],
  2: ['/patterns/capacity-2.png?v=1', '/patterns/capacity-2-off.png?v=1'],
  3: ['/patterns/capacity-3.png?v=1', '/patterns/capacity-3-off.png?v=1'],
};

function capacityMarkSrc(cap) {
  const pair = CAPACITY_MARKS[Number(cap?.id)];
  if (!pair) return '';
  return cap.available ? pair[0] : pair[1];
}

export default function GameDetail() {
  const { id } = useParams();
  const guessedCover = guessGameCoverPath(id);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useUserAuth();
  const storeKind =
    searchParams.get('kind') === 'physical' ? 'physical' : 'online';
  const isPhysical = storeKind === 'physical';
  const listPath = isPhysical ? '/games/physical' : '/games';
  const aliasToCanonical =
    (isGta6GameId(id) && id !== GTA6_CANONICAL_GAME_ID) ||
    (isFc27GameId(id) && id !== FC27_CANONICAL_GAME_ID);
  const detailTabs = [
    { id: 'stores', label: 'قیمت' },
    { id: 'story', label: 'داستان' },
    { id: 'reviews', label: 'نظرات' },
  ];
  const [capacity, setCapacity] = useState(null);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coverTick, setCoverTick] = useState(() => ({
    id,
    ready: !guessedCover,
  }));
  const coverReady = coverTick.id === id && coverTick.ready;
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('stores');

  usePageBgBlack();

  useEffect(() => {
    const header = document.querySelector('.site-header');
    const syncHeaderHeight = () => {
      const height = header?.getBoundingClientRect().height;
      if (!height) return;
      document.documentElement.style.setProperty('--site-header-h', `${Math.round(height)}px`);
    };
    syncHeaderHeight();
    const observer = header && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(syncHeaderHeight)
      : null;
    if (header && observer) observer.observe(header);
    return () => {
      observer?.disconnect();
      document.documentElement.style.removeProperty('--site-header-h');
    };
  }, []);

  useEffect(() => {
    parkTabBarUnderHeader(
      document.querySelector('.detail-underline-tabs'),
      document.querySelector('.detail-tab-panel'),
      document.querySelector('.site-header'),
    );
  }, [activeTab]);

  useEffect(() => {
    setCapacity(null);
    setActiveTab('stores');
    setExpanded(false);
  }, [id, storeKind]);

  useEffect(() => {
    if (aliasToCanonical) return undefined;
    let alive = true;
    (async () => {
      setLoading(true);
      const data = await api.getGame(id, capacity, { storeKind });
      if (!alive) return;
      setGame(data);
      if (data?.selectedCapacity && data.selectedCapacity !== capacity) {
        setCapacity(data.selectedCapacity);
      }
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [id, capacity, storeKind, aliasToCanonical]);

  // لینک‌های بدون ?kind=physical (مثلاً از کانال تلگرام) وقتی فقط موجودی
  // حضوری/تلگرامی دارند، به کانال حضوری هدایت می‌شوند.
  useEffect(() => {
    if (loading || !game || storeKind !== 'online') return;
    if (isGta6GameId(id)) return;
    const hasOnline =
      Boolean(game.bestOffer) ||
      (game.capacities || []).some((c) => c.available);
    if (hasOnline) return;

    let alive = true;
    (async () => {
      const physical = await api.getGame(id, null, { storeKind: 'physical' });
      if (!alive || !physical) return;
      const hasPhysical =
        Boolean(physical.bestOffer) ||
        (physical.capacities || []).some((c) => c.available);
      if (hasPhysical) {
        navigate(`/game/${id}?kind=physical`, { replace: true });
      }
    })();
    return () => {
      alive = false;
    };
  }, [game, loading, storeKind, id, navigate]);

  const selected = capacity ?? game?.selectedCapacity;
  const bestOutbound = useMemo(
    () => (game?.bestOffer ? getOfferOutbound(game.bestOffer, game.id) : ''),
    [game],
  );
  const otherOffers = useMemo(
    () => offersExcludingBest(game?.offers, game?.bestOffer),
    [game],
  );
  const returnTo = `${location.pathname}${location.search}`;
  const ctaLabel = 'مشاهده در فروشگاه';

  const goBestStore = () => {
    if (!game?.bestOffer || !bestOutbound) return;
    openStoreOutbound({
      isAuthenticated,
      navigate,
      returnTo,
      storeId: game.bestOffer.storeId,
      gameId: game.id,
      capacity: selected,
      url: bestOutbound,
    });
  };

  if (aliasToCanonical) {
    return (
      <Navigate
        to={`/game/${canonicalGameId(id)}${isPhysical ? '?kind=physical' : ''}`}
        replace
      />
    );
  }

  const waitingCover = Boolean(guessedCover) && !coverReady;
  if ((loading && !game) || (game && waitingCover)) {
    return (
      <>
        {guessedCover ? (
          <Seo
            title="در حال بارگذاری"
            path={`/game/${id}`}
            preloadImage={guessedCover}
            noindex
          />
        ) : null}
        <GameDetailSkeleton
          coverSrc={guessedCover}
          onCoverReady={() => setCoverTick({ id, ready: true })}
        />
      </>
    );
  }
  if (!game) {
    return (
      <div className="page">
        <Seo
          title="بازی پیدا نشد"
          description="ممکن است حذف شده باشد یا شناسه اشتباه باشد."
          path={`/game/${id}`}
          noindex
        />
        <EmptyState
          icon="games"
          title="بازی پیدا نشد"
          description="ممکن است حذف شده باشد یا شناسه اشتباه باشد."
          actionLabel="بازگشت به لیست بازی‌ها"
          actionTo={listPath}
        />
      </div>
    );
  }

  const desc = game.description || '';
  const STORY_PREVIEW = 280;
  const short = desc.length > STORY_PREVIEW ? desc.slice(0, STORY_PREVIEW) + '...' : desc;
  const selectedCapacity = (game.capacities || []).find((c) => c.id === selected);
  const capacityLabel = shortCapacityLabel(
    selectedCapacity?.label,
    selected,
  );
  const stickyDiscountText = affiliateDiscountStarText(game.bestOffer?.store);

  const isGta6 = isGta6GameId(game.id);
  const isFc27 = game.id === 'ps-ea-fc-27';
  const isDawnwalker = isDawnwalkerGameId(game.id);
  const seoTitle = isGta6
    ? 'جی‌تی‌ای ۶ (GTA 6 / GTA VI)'
    : isFc27
      ? 'فیفا ۲۷ (FC 27 / FIFA 27)'
      : isDawnwalker
        ? 'The Blood of Dawnwalker'
        : game.titleFa || game.title || 'بازی';
  const seoDesc = (
    isGta6
      ? gta6LegalPathSeoDesc()
      : isFc27
        ? fc27LegalPathSeoDesc()
        : isDawnwalker
          ? dawnwalkerLegalPathSeoDesc()
          : game.description ||
            `مقایسه قیمت اکانت قانونی ${seoTitle} بین فروشگاه‌ها در Coremega.`
  ).slice(0, 160);
  const seoImage = game.cover || game.banner
    ? absoluteAssetUrl(resolveMediaUrl(game.cover || game.banner))
    : undefined;
  const gameFaq = [
    ...(isGta6
      ? [
          {
            q: 'قیمت اکانت جی تی ای ۶ را از کجا ببینم؟',
            a: 'همین صفحه جدول قیمت اکانت قانونی GTA 6 / GTA VI بین فروشگاه‌های همگام‌شده است. ظرفیت و ادیشن را فیلتر کنید و با لینک مشاهده در فروشگاه بخرید.',
          },
        ]
      : [
          {
            q: `قیمت اکانت قانونی ${seoTitle} را از کجا ببینم؟`,
            a: 'در Coremega قیمت فروشگاه‌های آنلاین و حضوری را مقایسه کنید و به صفحهٔ محصول همان فروشگاه بروید.',
          },
        ]),
    {
      q: 'ظرفیت مناسب کدام است؟',
      a: 'ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین. راهنمای کامل ظرفیت‌ها را در سایت بخوانید و جزئیات هر آفر را در لیست قیمت ببینید.',
    },
    {
      q: 'آیا Coremega خودش اکانت می‌فروشد؟',
      a: 'خیر؛ شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است و خرید در فروشگاه طرف قرارداد شما انجام می‌شود.',
    },
    ...(isGta6
      ? [
          {
            q: 'جی‌تی‌ای ۶ کی منتشر می‌شود؟',
            a: 'طبق اعلام Rockstar، ۱۹ نوامبر ۲۰۲۶ (حدود ۲۸ آبان ۱۴۰۵) روی PS5 و Xbox Series. نسخه PC همزمان نمی‌آید. جزئیات در راهنمای جی‌تی‌ای ۶.',
          },
          {
            q: 'استاندارد بگیرم یا Ultimate؟',
            a: 'استاندارد ۷۹.۹۹ دلار و Ultimate ۹۹.۹۹ دلار است. محتویات یکی نیست؛ اسم ادیشن را در آفر فروشگاه بخوان.',
          },
        ]
      : []),
    ...(isFc27
      ? [
          {
            q: 'فیفا ۲۷ همان FC 27 است؟',
            a: 'بله. EA Sports FC 27 همان بازی‌ای است که در ایران فیفا ۲۷ یا FIFA 27 گفته می‌شود.',
          },
        ]
      : []),
  ];

  return (
    <div className={`page detail-page${bestOutbound ? ' has-sticky-cta' : ''}`}>
      <Seo
        title={gameDetailSeoTitle({ id: game.id, seoTitle })}
        description={seoDesc}
        path={`/game/${game.id}`}
        image={seoImage}
        noindex={shouldNoindexGamePage(game)}
        preloadImage={
          resolveMediaUrl(game.cover || game.banner) || guessedCover || undefined
        }
      />
      <JsonLd
        data={[
          gameProductJsonLd(game, { storeKind }),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: isPhysical ? 'حضوری' : 'آنلاین', url: listPath },
            { name: seoTitle, url: `/game/${game.id}` },
          ]),
          faqJsonLd(gameFaq),
        ]}
      />
      <div className="detail-nav">
        <Link to={listPath} className="icon-btn" aria-label="بازگشت به لیست">
          <SolarIcon name="back" size={22} />
        </Link>
        <span className="detail-crumb">
          {isPhysical ? 'حضوری · ' : ''}
          {game.title}
        </span>
      </div>

      <GameHero
        game={game}
        bestOffer={game.bestOffer}
        discountPercent={stickyDiscountText}
      />

      {isGta6 ? (
        <aside className="game-gta-path" data-testid="gta6-legal-path">
          <p>
            این صفحه جدول <strong>اکانت قانونی آنلاین</strong> جی‌تی‌ای ۶ است. اول
            ادیشن و ظرفیت را در راهنما مشخص کنید، بعد همین‌جا قیمت فروشگاه را ببینید.
          </p>
          <p>
            <Link to="/landing/gta6">راهنمای مسیر خرید GTA 6</Link>
            {' · '}
            <Link to="/guides/ps-account-capacities">ظرفیت ۱، ۲ و ۳</Link>
            {!isPhysical && !game.bestOffer ? (
              <>
                {' · '}
                <Link to={`/game/${game.id}?kind=physical`}>آگهی حضوری / تلگرام</Link>
              </>
            ) : null}
          </p>
          {!isPhysical && !game.bestOffer ? (
            <p className="muted">
              آفر فروشگاه آنلاین هنوز ثبت نشده. آگهی تلگرام مسیر جداست؛ این صفحه را
              بوکمارک کنید تا جدول قانونی پر شود.
            </p>
          ) : null}
        </aside>
      ) : null}

      <div className="detail-info">
        <SegmentedTabs
          className="detail-underline-tabs"
          ariaLabel="بخش‌های صفحه بازی"
          value={activeTab}
          onChange={setActiveTab}
          items={detailTabs}
        />

        <div className="detail-tab-panel" role="tabpanel">
          {activeTab === 'story' && (
            <div className="detail-story-panel">
              {desc ? (
                <p className="desc">
                  {expanded ? desc : short}
                  {desc.length > STORY_PREVIEW && (
                    <button
                      type="button"
                      className="more-btn"
                      onClick={() => setExpanded((v) => !v)}
                    >
                      {expanded ? ' کمتر' : ' بیشتر'}
                    </button>
                  )}
                </p>
              ) : (
                <EmptyState
                  variant="quiet"
                  icon="info"
                  title="داستانی ثبت نشده"
                  description="به‌زودی خلاصه داستان این بازی اینجا می‌آید."
                />
              )}
              {game.storyPillarSlug ? (
                <p className="detail-story-pillar muted">
                  راهنمای خرید و جزئیات بیشتر:{' '}
                  <Link to={`/blog/${game.storyPillarSlug}`}>
                    مقالهٔ {game.titleFa || game.title}
                  </Link>
                </p>
              ) : null}
            </div>
          )}

          {activeTab === 'stores' && (
            <div className="detail-stores-panel">
              <section className="capacity-section capacity-section--rail">
                <h2 className="detail-section-title">ظرفیت</h2>
                <div
                  className="capacity-rail"
                  role="radiogroup"
                  aria-label="ظرفیت"
                >
                  {(game.capacities || []).map((cap) => {
                    const isSelected = selected === cap.id;
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={!cap.available}
                        className={
                          isSelected
                            ? 'capacity-rail-chip active'
                            : cap.available
                              ? 'capacity-rail-chip'
                              : 'capacity-rail-chip disabled'
                        }
                        onClick={() => cap.available && setCapacity(cap.id)}
                      >
                        <span
                          className="capacity-rail-chip__radio"
                          aria-hidden="true"
                        />
                        <span className="capacity-rail-chip__copy">
                          <span className="capacity-rail-chip__label">
                            {cap.label}
                          </span>
                          <span className="capacity-rail-chip__price">
                            {cap.available
                              ? cap.bestPrice
                                ? formatPrice(cap.bestPrice)
                                : cap.short
                              : 'ناموجود'}
                          </span>
                        </span>
                        {capacityMarkSrc(cap) ? (
                          <img
                            className="capacity-rail-chip__mark"
                            src={capacityMarkSrc(cap)}
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </section>

              {!game.bestOffer || !bestOutbound ? (
                <div className="best-banner empty">
                  <span>
                    {isGta6 && !isPhysical
                      ? 'آفر فروشگاه آنلاین برای GTA 6 هنوز نیامده — مسیر خرید قانونی را از راهنما دنبال کنید.'
                      : 'موجودی لحظه‌ای برای این بازی/ظرفیت یافت نشد'}
                  </span>
                </div>
              ) : null}

              {otherOffers.length > 0 ? (
                <>
                  <h2 className="detail-section-title detail-section-title--spaced">
                    بقیه فروشگاه‌ها
                  </h2>
                  <StorePriceList
                    offers={otherOffers}
                    bestStoreId={null}
                    gameId={game.id}
                  />
                </>
              ) : game.bestOffer ? null : (
                <StorePriceList
                  offers={game.offers}
                  bestStoreId={null}
                  gameId={game.id}
                />
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <StoreReviews
              reviews={game.reviews || []}
              gameId={game.id}
              hideTitle
            />
          )}
        </div>

      <GameOffersTable
        offers={game.offers || []}
        bestStoreId={game.bestOffer?.storeId}
      />

      <section className="game-seo-block" aria-label="راهنمای خرید">
        <h2>
          {isGta6
            ? 'قیمت اکانت جی تی ای ۶ — مقایسه فروشگاه‌ها'
            : `خرید اکانت قانونی ${seoTitle} — مقایسه قیمت`}
        </h2>
        {isGta6 ? (
          <p>
            اگر «<strong>قیمت اکانت جی تی ای ۶</strong>»، «
            <strong>GTA 6</strong>» یا «<strong>GTA VI</strong>» را سرچ کردید، این
            جدول قیمت اکانت قانونی است. ادیشن و ظرفیت را انتخاب کنید، بعد با لینک
            مشاهده در فروشگاه بخرید — Coremega فروشنده نیست.
          </p>
        ) : null}
        {isGta6 ? (
          <ol className="guide-steps game-gta-buy-path">
            <li className="guide-step">
              <span className="guide-step-n" aria-hidden="true">
                ۱
              </span>
              <div className="guide-step-body">
                <h3>ادیشن</h3>
                <p>استاندارد یا Ultimate؛ جزئیات در راهنمای جی‌تی‌ای ۶.</p>
                <Link to="/landing/gta6">مسیر خرید قانونی GTA 6</Link>
              </div>
            </li>
            <li className="guide-step">
              <span className="guide-step-n" aria-hidden="true">
                ۲
              </span>
              <div className="guide-step-body">
                <h3>ظرفیت</h3>
                <p>۱ آفلاین، ۲ آنلاین و آفلاین، ۳ فقط آنلاین.</p>
                <Link to="/guides/ps-account-capacities">ظرفیت ۱، ۲ و ۳</Link>
              </div>
            </li>
            <li className="guide-step">
              <span className="guide-step-n" aria-hidden="true">
                ۳
              </span>
              <div className="guide-step-body">
                <h3>جدول همین صفحه</h3>
                <p>قیمت فروشگاه‌های واقعی را فیلتر کنید؛ دلار رسمی با تومان یکی نیست.</p>
              </div>
            </li>
            <li className="guide-step">
              <span className="guide-step-n" aria-hidden="true">
                ۴
              </span>
              <div className="guide-step-body">
                <h3>خرید در فروشگاه</h3>
                <p>Coremega فروشنده نیست؛ با مشاهده در فروشگاه پرداخت را آنجا تمام کنید.</p>
              </div>
            </li>
          </ol>
        ) : null}
        <p>
          اگر دنبال <strong>قیمت اکانت {seoTitle}</strong> یا خرید اکانت قانونی
          این بازی هستید، در Coremega قیمت فروشگاه‌های{' '}
          {isPhysical ? 'حضوری' : 'آنلاین'} را یک‌جا می‌بینید. ما فروشنده نیستیم؛
          بعد از انتخاب ظرفیت، با «مشاهده در فروشگاه» به صفحهٔ محصول همان فروشگاه
          می‌روید.
        </p>
        <p>
          ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین است —
          جزئیات در{' '}
          <Link to="/guides/ps-account-capacities">راهنمای ظرفیت‌ها</Link>. قبل
          از پرداخت در فروشگاه، نوع ظرفیت و شرایط را دوباره چک کنید. دربارهٔ{' '}
          <Link to="/guides/legal-ps-accounts">اکانت قانونی</Link>
          {game.console === 'playstation' ? (
            <>
              {' '}
              و صفحهٔ <Link to="/guides/kharid-account-ps5">خرید اکانت PS5</Link>
            </>
          ) : null}{' '}
          و مدل شفافیت
          رفرال در <Link to="/about">درباره Coremega</Link> بخوانید.
          {isGta6 ? (
            <>
              {' '}
              برای زمان انتشار، ادیشن‌ها و مسیر خرید{' '}
              <strong>GTA 6 / GTA VI / جی‌تی‌ای ۶</strong> صفحهٔ{' '}
              <Link to="/landing/gta6">راهنمای جی‌تی‌ای ۶</Link> را ببینید.
            </>
          ) : null}
          {isFc27 ? (
            <>
              {' '}
              برای سرچ‌های <strong>فیفا</strong>، <strong>فیفا ۲۷</strong>،{' '}
              <strong>FC 27</strong> و <strong>FIFA 27</strong> صفحهٔ{' '}
              <Link to="/guides/fc-27">راهنمای فیفا ۲۷</Link> را ببینید.
            </>
          ) : null}
        </p>
        {game.syncedAt ? (
          <p className="game-seo-sync">
            آخرین به‌روزرسانی قیمت‌ها:{' '}
            <time dateTime={game.syncedAt}>
              {new Date(game.syncedAt).toLocaleString('fa-IR')}
            </time>
          </p>
        ) : null}
        <h3>سوالات پرتکرار درباره {seoTitle}</h3>
        <dl className="about-faq">
          {gameFaq.map((item) => (
            <div key={item.q} className="about-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
        <p className="game-seo-links">
          <Link to={listPath}>بازگشت به لیست بازی‌ها</Link>
          {' · '}
          <Link to="/guides/ps-account-capacities">ظرفیت ۱٬ ۲٬ ۳</Link>
          {' · '}
          <Link to="/contact">تماس با ما</Link>
        </p>
      </section>

      <RelatedBlogLinks game={game} />
      </div>

      {game.bestOffer && bestOutbound ? (
        <div className="detail-sticky-cta" role="region" aria-label="بهترین قیمت">
          <div className="detail-sticky-cta__pattern" aria-hidden="true" />
          <div className="detail-sticky-cta__inner">
            <div className="detail-sticky-cta__price-row">
              <strong className="detail-sticky-cta__price">
                {formatPrice(game.bestOffer.price)}
              </strong>
              {capacityLabel ? (
                <span className="detail-sticky-cta__cap muted">
                  {capacityLabel}
                </span>
              ) : null}
            </div>
            <div className="detail-sticky-cta__bottom">
              <div className="detail-sticky-cta__meta">
                <div className="detail-sticky-cta__store">
                  {game.bestOffer.store?.logo ? (
                    <StoreFavicon
                      src={game.bestOffer.store.logo}
                      width={18}
                      height={18}
                    />
                  ) : null}
                  <span className="detail-sticky-cta__store-name">
                    {game.bestOffer.store?.nameFa}
                  </span>
                  {deliveryLabel(game.bestOffer.store) ? (
                    <span className="detail-sticky-cta__delivery muted">
                      {deliveryLabel(game.bestOffer.store)}
                    </span>
                  ) : null}
                </div>
                <AffiliateCodeChip store={game.bestOffer.store} hideCode />
              </div>
              <button
                type="button"
                className={
                  stickyDiscountText
                    ? 'btn-glass-accent detail-sticky-cta__btn'
                    : 'btn-glass-accent detail-sticky-cta__btn detail-sticky-cta__btn--orbit'
                }
                onClick={goBestStore}
              >
                <SolarIcon name="shop" size={18} active />
                <span>{ctaLabel}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
