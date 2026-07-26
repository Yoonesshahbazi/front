import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import BlogCover from '../components/BlogCover';
import EmptyState from '../components/EmptyState';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import Seo, { absoluteAssetUrl } from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { resolveMediaUrl } from '../utils/media';
import { articleJsonLd, breadcrumbJsonLd } from '../utils/jsonld';
import {
  extractGameLinksFromHtml,
  isOriginalBlogSource,
} from '../utils/blogGameLinks';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

function readingMinutes(htmlOrText) {
  const text = String(htmlOrText || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(1, Math.round(words / 180));
}

function BlogBody({ html }) {
  const raw = html || '';
  if (raw.includes('<p') || raw.includes('<h2')) {
    return (
      <div
        className="blog-detail-body zoomg-body"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(raw) }}
      />
    );
  }
  return (
    <div className="blog-detail-body zoomg-body">
      {raw
        .split(/\n+/)
        .filter(Boolean)
        .map((para, i) => (
          <p key={i} className={i === 0 ? 'blog-lead' : undefined}>
            {para}
          </p>
        ))}
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      try {
        const data = await api.getBlogPost(slug);
        if (alive) setPost(data);
      } catch (e) {
        if (alive) setError(e.message || 'مطلب پیدا نشد');
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="page blog-detail-page">
        <div className="loading">در حال بارگذاری...</div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="page blog-detail-page">
        <EmptyState
          icon="blog"
          title={error || 'مطلب پیدا نشد'}
          description="ممکن است حذف شده باشد یا لینک اشتباه باشد."
          actionLabel="بازگشت به بلاگ"
          actionTo="/blog"
        />
      </div>
    );
  }

  const bodyHtml = post.bodyFa || post.excerptFa || '';
  const mins = readingMinutes(bodyHtml);
  const title = post.titleFa || post.title || 'مطلب بلاگ';
  const excerpt = (post.excerptFa || post.excerpt || title).slice(0, 160);
  const cover = post.coverImage
    ? absoluteAssetUrl(resolveMediaUrl(post.coverImage))
    : undefined;
  const gameLinks = extractGameLinksFromHtml(bodyHtml);
  const original = isOriginalBlogSource(post.sourceUrl);
  const sourceLabel =
    post.siteNameFa || post.siteName || (original ? 'کورمگا' : 'سایت معتبر');

  return (
    <article className="page blog-detail-page zoomg-article">
      <Seo
        title={title}
        description={excerpt}
        path={`/blog/${post.slug}`}
        image={cover}
      />
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'بلاگ', url: '/blog' },
            { name: title, url: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <Link to="/blog" className="link-accent blog-back">
        ← همه مطالب
      </Link>

      <header className="blog-detail-head">
        <h1>{post.titleFa || post.title}</h1>
        <div className="blog-detail-meta">
          {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
          <span>{mins} دقیقه مطالعه</span>
          {original ? <span className="blog-editorial-badge">راهنمای Coremega</span> : null}
        </div>
      </header>

      <figure className="blog-detail-cover">
        <BlogCover src={post.coverImage} priority />
      </figure>

      <BlogBody html={bodyHtml} />

      <footer className="blog-source-box">
        <span className="blog-source-label">{original ? 'نویسنده' : 'منبع'}</span>
        <div className="blog-source-main">
          <strong>{sourceLabel}</strong>
          {!original && post.sourceUrl ? (
            <a href={post.sourceUrl} target="_blank" rel="noreferrer">
              مشاهده مطلب اصلی
            </a>
          ) : null}
          {original ? (
            <span className="muted blog-source-note">مطلب اصلی مقایسه قیمت</span>
          ) : null}
        </div>
      </footer>

      <aside className="related-blog blog-to-games">
        <h2>مقایسه قیمت و خرید</h2>
        <p className="muted">
          بعد از خواندن مطلب، قیمت اکانت را مقایسه کنید و در فروشگاه بخرید.
        </p>
        <ul className="related-blog-list">
          {gameLinks.map((g) => (
            <li key={g.id}>
              <Link to={g.to}>{g.label}</Link>
            </li>
          ))}
          <li>
            <Link to="/games">همه بازی‌های آنلاین</Link>
          </li>
          <li>
            <Link to="/guides/ps-account-capacities">ظرفیت ۱، ۲ و ۳ چیست؟</Link>
          </li>
          <li>
            <Link to="/guides/legal-ps-accounts">اکانت قانونی چیست؟</Link>
          </li>
        </ul>
      </aside>
    </article>
  );
}
