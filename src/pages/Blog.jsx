import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { unwrapList } from '../utils/pagination';
import BlogCover from '../components/BlogCover';
import EmptyState from '../components/EmptyState';
import { shortBlogTitle } from '../utils/blogTitle';
import { isOriginalBlogSource } from '../utils/blogGameLinks';
import { SEO_BUYING_GUIDE_SLUGS } from '../utils/blogIndexability';
import { applyPinnedNewsHero } from '../utils/blogPinnedHero';
import {
  guideCardCopy,
  guideCoverSrc,
  pickGuideCards,
} from '../utils/guideCardCopy';
import Seo from '../components/Seo';
import GuideQuickLinks from '../components/GuideQuickLinks';
import { BlogCardsSkeleton } from '../components/PageSkeletons';
import { BLOG_LCP_COVER, BLOG_TILE_SIZES } from '../utils/media';
import { BLOG_LCP_GUIDE_POST } from '../constants/blogLcp';
import { usePageBgBlack } from '../utils/pageBgBlack';
import { deferUntilIdle } from '../utils/deferUntilIdle';

/** Buying-guide belt: seeded SEO originals only. Writer/editorial originals → news. */
function isBuyingGuidePost(post) {
  if (!post || !isOriginalBlogSource(post.sourceUrl)) return false;
  return SEO_BUYING_GUIDE_SLUGS.has(String(post.slug || ''));
}

/** Fetch enough posts to fill guides + news; render news in smaller chunks. */
const FETCH_SIZE = 36;
const NEWS_CHUNK = 12;

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('fa-IR');
  } catch {
    return '';
  }
}

function relativeHint(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'چند دقیقه قبل';
  if (hours < 24) return `${hours} ساعت قبل`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} روز قبل`;
  return formatDate(iso);
}

function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="blog-card">
      <div className="blog-card-cover">
        <BlogCover src={post.coverImage} variant="card" />
      </div>
      <div className="blog-card-body">
        <span className="blog-card-meta">
          {relativeHint(post.publishedAt)}
          {post.voiceUrl ? <span className="blog-voice-chip">وویس</span> : null}
        </span>
        <strong>{shortBlogTitle(post.titleFa || post.title, 48)}</strong>
        <p>{post.excerptFa || post.excerpt}</p>
      </div>
    </Link>
  );
}

function GuideCard({ post, priority = false }) {
  const { chip, title, cta } = guideCardCopy(post);
  return (
    <Link to={`/blog/${post.slug}`} className="blog-guide-card">
      <div
        className="blog-guide-card-media"
        aria-hidden={priority ? undefined : 'true'}
      >
        <BlogCover src={guideCoverSrc(post)} variant="guide" priority={priority} />
      </div>
      <div className="blog-guide-card-glass">
        <span className="blog-guide-chip">{chip}</span>
        <strong className="blog-guide-title">{title}</strong>
        <span className="blog-guide-cta">{cta}</span>
      </div>
    </Link>
  );
}

export default function Blog() {
  usePageBgBlack();
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [apiHasMore, setApiHasMore] = useState(false);
  const [newsVisible, setNewsVisible] = useState(NEWS_CHUNK);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  // Keep the FC 27 guide as LCP: news hero is larger and would steal the metric.
  const [revealNews, setRevealNews] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await api.getBlogPosts({ page: 1, pageSize: FETCH_SIZE });
        const { results, next } = unwrapList(data);
        if (alive) {
          setPosts(results);
          setPage(1);
          setApiHasMore(Boolean(next));
          setNewsVisible(NEWS_CHUNK);
        }
      } catch {
        if (alive) {
          setPosts([]);
          setApiHasMore(false);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (loading) {
      setRevealNews(false);
      return undefined;
    }
    return deferUntilIdle(() => setRevealNews(true), 2800);
  }, [loading]);

  const { news, guides } = useMemo(() => {
    const g = [];
    const n = [];
    for (const post of posts) {
      // Primary blog surface = crawled news (+ writer drafts shown as news).
      // Guide belt stays reserved for hand-seeded SEO buying guides.
      if (isBuyingGuidePost(post)) g.push(post);
      else n.push(post);
    }
    return { news: applyPinnedNewsHero(n), guides: pickGuideCards(g, 8) };
  }, [posts]);

  const hero = news[0];
  const restNews = news.slice(1);
  const visibleRest = restNews.slice(0, Math.max(0, newsVisible - 1));
  const hasMoreNews =
    visibleRest.length < restNews.length || apiHasMore;
  const displayGuides =
    guides.length > 0 ? guides : loading ? [BLOG_LCP_GUIDE_POST] : [];

  const loadMore = async () => {
    if (loadingMore || !hasMoreNews) return;
    if (visibleRest.length < restNews.length) {
      setNewsVisible((n) => n + NEWS_CHUNK);
      return;
    }
    if (!apiHasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    try {
      const data = await api.getBlogPosts({ page: nextPage, pageSize: FETCH_SIZE });
      const { results, next } = unwrapList(data);
      setPosts((prev) => {
        const seen = new Set(prev.map((p) => p.slug));
        const merged = [...prev];
        for (const post of results) {
          if (!seen.has(post.slug)) merged.push(post);
        }
        return merged;
      });
      setPage(nextPage);
      setApiHasMore(Boolean(next) && results.length > 0);
      setNewsVisible((n) => n + NEWS_CHUNK);
    } catch {
      setApiHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  const lcpSrc = BLOG_LCP_COVER;
  const lcpSrcSet = `${BLOG_LCP_COVER} 400w`;

  return (
    <div className="page blog-page">
      <Seo
        title="بلاگ"
        description="اخبار بازی و راهنمای خرید اکانت قانونی — بازنویسی از منابع معتبر و راهنماهای Coremega."
        path="/blog"
        preloadImage={lcpSrc}
        preloadSrcSet={lcpSrcSet}
        preloadSizes={BLOG_TILE_SIZES}
      />
      <header className="section-head">
        <div>
          <h1>بلاگ</h1>
          <p className="muted">
            اخبار بازی از منابع معتبر · راهنمای خرید اکانت قانونی جدا از خبرها
          </p>
        </div>
      </header>

      {displayGuides.length > 0 ? (
        <section className="blog-guides-section" aria-labelledby="blog-guides-title">
          <div className="section-head">
            <div>
              <h2 id="blog-guides-title">راهنمای خرید اکانت قانونی</h2>
              <p className="muted">
                چک‌لیست و راهنمای ظرفیت قبل از مقایسه قیمت — نوشتهٔ تیم Coremega
              </p>
            </div>
          </div>
          <GuideQuickLinks />
          <div
            className="blog-guides-belt"
            role="list"
            aria-label="راهنماهای خرید — بکشید تا بقیه را ببینید"
          >
            {displayGuides.map((post, i) => (
              <div key={post.slug} className="blog-guides-belt-item" role="listitem">
                <GuideCard post={post} priority={i === 0} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {loading || !revealNews ? (
        <div
          className="blog-news-pending"
          data-testid="blog-index-skeleton"
          aria-busy={loading ? 'true' : undefined}
          aria-label={loading ? 'در حال بارگذاری اخبار' : undefined}
        />
      ) : posts.length === 0 ? (
        <EmptyState
          icon="blog"
          title="هنوز مطلبی منتشر نشده"
          description="به‌زودی اخبار و مطالب بازی از منابع معتبر اینجا می‌آید."
          actionLabel="بازگشت به خانه"
          actionTo="/"
          actionClassName="btn-ghost"
        />
      ) : news.length > 0 ? (
        <div className="blog-news-block">
          <header className="section-head">
            <div>
              <h2>اخبار بازی</h2>
              <p className="muted">بازنویسی فارسی از منابع معتبر</p>
            </div>
          </header>
          {hero ? (
            <Link to={`/blog/${hero.slug}`} className="blog-hero">
              <div className="blog-hero-cover">
                <BlogCover
                  src={hero.coverImage}
                  variant="hero"
                  priority={!displayGuides.length}
                />
              </div>
              <div className="blog-hero-body">
                <span className="blog-card-meta">
                  {relativeHint(hero.publishedAt)}
                  {hero.voiceUrl ? <span className="blog-voice-chip">وویس</span> : null}
                </span>
                <h2>{shortBlogTitle(hero.titleFa || hero.title, 68)}</h2>
                <p>{hero.excerptFa || hero.excerpt}</p>
              </div>
            </Link>
          ) : null}
          <div className="blog-grid">
            {visibleRest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          {loadingMore ? <BlogCardsSkeleton count={4} /> : null}
        </div>
      ) : null}

      {!loading && hasMoreNews ? (
        <div className="blog-load-more">
          <button
            type="button"
            className="btn-ghost"
            onClick={loadMore}
            disabled={loadingMore}
          >
            {loadingMore ? 'در حال بارگذاری...' : 'مطالب بیشتر'}
          </button>
        </div>
      ) : null}
    </div>
  );
}
