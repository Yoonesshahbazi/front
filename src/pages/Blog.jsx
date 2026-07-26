import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { unwrapList } from '../utils/pagination';
import BlogCover from '../components/BlogCover';
import EmptyState from '../components/EmptyState';
import { shortBlogTitle } from '../utils/blogTitle';
import Seo from '../components/Seo';

const PAGE_SIZE = 24;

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

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadPage = useCallback(async (nextPage, { append } = { append: false }) => {
    if (append) setLoadingMore(true);
    else setLoading(true);
    try {
      const data = await api.getBlogPosts({ page: nextPage, pageSize: PAGE_SIZE });
      const { results, count: total } = unwrapList(data);
      setCount(total);
      setPage(nextPage);
      setPosts((prev) => {
        if (!append) return results;
        const seen = new Set(prev.map((p) => p.slug));
        const extra = results.filter((p) => p.slug && !seen.has(p.slug));
        return [...prev, ...extra];
      });
    } catch {
      if (!append) {
        setPosts([]);
        setCount(0);
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadPage(1, { append: false });
  }, [loadPage]);

  const hasMore = posts.length < count;
  const hero = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="page blog-page">
      <Seo
        title="بلاگ"
        description="اخبار و مطالب بازی به فارسی — بازنویسی از منابع معتبر."
        path="/blog"
      />
      <header className="section-head">
        <div>
          <h1>بلاگ</h1>
          <p className="muted">اخبار بازی از منابع معتبر — بازنویسی و ترجمه فارسی</p>
        </div>
      </header>

      {loading ? (
        <div className="loading">در حال بارگذاری...</div>
      ) : posts.length === 0 ? (
        <EmptyState
          icon="blog"
          title="هنوز مطلبی منتشر نشده"
          description="به‌زودی اخبار و مطالب بازی از منابع معتبر اینجا می‌آید."
          actionLabel="بازگشت به خانه"
          actionTo="/"
          actionClassName="btn-ghost"
        />
      ) : (
        <>
          {hero ? (
            <Link to={`/blog/${hero.slug}`} className="blog-hero">
              <div className="blog-hero-cover">
                <BlogCover src={hero.coverImage} priority />
              </div>
              <div className="blog-hero-body">
                <span className="blog-card-meta">{relativeHint(hero.publishedAt)}</span>
                <h2>{shortBlogTitle(hero.titleFa || hero.title, 68)}</h2>
                <p>{hero.excerptFa || hero.excerpt}</p>
              </div>
            </Link>
          ) : null}

          <div className="blog-grid">
            {rest.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
                <div className="blog-card-cover">
                  <BlogCover src={post.coverImage} />
                </div>
                <div className="blog-card-body">
                  <span className="blog-card-meta">{relativeHint(post.publishedAt)}</span>
                  <strong>{shortBlogTitle(post.titleFa || post.title, 48)}</strong>
                  <p>{post.excerptFa || post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          {hasMore ? (
            <div className="blog-load-more">
              <button
                type="button"
                className="btn-ghost"
                disabled={loadingMore}
                onClick={() => loadPage(page + 1, { append: true })}
              >
                {loadingMore ? 'در حال بارگذاری...' : 'مطالب بیشتر'}
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
