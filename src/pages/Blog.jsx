import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { unwrapList } from '../utils/pagination';
import BlogCover from '../components/BlogCover';
import EmptyState from '../components/EmptyState';
import { shortBlogTitle } from '../utils/blogTitle';
import { isOriginalBlogSource } from '../utils/blogGameLinks';
import {
  guideCardCopy,
  guideCoverSrc,
  pickGuideCards,
} from '../utils/guideCardCopy';
import Seo from '../components/Seo';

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
        <BlogCover src={post.coverImage} />
      </div>
      <div className="blog-card-body">
        <span className="blog-card-meta">{relativeHint(post.publishedAt)}</span>
        <strong>{shortBlogTitle(post.titleFa || post.title, 48)}</strong>
        <p>{post.excerptFa || post.excerpt}</p>
      </div>
    </Link>
  );
}

function GuideCard({ post }) {
  const { chip, title, cta } = guideCardCopy(post);
  return (
    <Link to={`/blog/${post.slug}`} className="blog-guide-card">
      <div className="blog-guide-card-media" aria-hidden="true">
        <BlogCover src={guideCoverSrc(post)} />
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
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await api.getBlogPosts({ page: 1, pageSize: 36 });
        const { results } = unwrapList(data);
        if (alive) setPosts(results);
      } catch {
        if (alive) setPosts([]);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const { news, guides } = useMemo(() => {
    const g = [];
    const n = [];
    for (const post of posts) {
      if (isOriginalBlogSource(post.sourceUrl)) g.push(post);
      else n.push(post);
    }
    return { news: n, guides: pickGuideCards(g, 8) };
  }, [posts]);

  const hero = news[0];
  const restNews = news.slice(1);

  return (
    <div className="page blog-page">
      <Seo
        title="بلاگ"
        description="اخبار بازی و راهنمای خرید اکانت قانونی — بازنویسی از منابع معتبر و راهنماهای Coremega."
        path="/blog"
      />
      <header className="section-head">
        <div>
          <h1>بلاگ</h1>
          <p className="muted">
            اخبار بازی از منابع معتبر · راهنمای خرید اکانت قانونی جدا از خبرها
          </p>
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
          {guides.length > 0 ? (
            <section className="blog-guides-section" aria-labelledby="blog-guides-title">
              <div className="section-head">
                <div>
                  <h2 id="blog-guides-title">راهنمای خرید اکانت قانونی</h2>
                  <p className="muted">
                    چک‌لیست و راهنمای ظرفیت قبل از مقایسه قیمت — نوشتهٔ تیم Coremega
                  </p>
                </div>
                <Link to="/guides/legal-ps-accounts" className="link-accent">
                  اکانت قانونی چیست؟
                </Link>
              </div>
              <div
                className="blog-guides-belt"
                role="list"
                aria-label="راهنماهای خرید — بکشید تا بقیه را ببینید"
              >
                {guides.map((post) => (
                  <div key={post.slug} className="blog-guides-belt-item" role="listitem">
                    <GuideCard post={post} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {news.length > 0 ? (
            <>
              <header className="section-head">
                <div>
                  <h2>اخبار بازی</h2>
                  <p className="muted">بازنویسی فارسی از منابع معتبر</p>
                </div>
              </header>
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
                {restNews.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </>
          ) : null}
        </>
      )}
    </div>
  );
}
