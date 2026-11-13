import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api';
import BlogCover from '../components/BlogCover';
import Gta6Countdown from '../components/Gta6Countdown';
import EmptyState from '../components/EmptyState';
import { sanitizeHtml } from '../utils/sanitizeHtml';
import Seo, { absoluteAssetUrl } from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { resolveMediaUrl } from '../utils/media';
import { splitVoiceUrls, voiceTrackTitle } from '../utils/blogVoice';
import {
  extractGameLinksFromHtml,
  isOriginalBlogSource,
} from '../utils/blogGameLinks';
import {
  isIndexableBlogPost,
  isGta6OriginalNewsSlug,
  isDawnwalkerOriginalNewsSlug,
  SEO_NEWS_ORIGINAL_SLUGS,
} from '../utils/blogIndexability';
import { extractBlogFaq } from '../utils/blogFaq';
import { formatSyncDate } from '../utils/formatSync';
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '../utils/jsonld';
import { GTA6_CAMPAIGN_SLUG, insertGta6InlineArt } from '../utils/gta6Article';
import { getSeoBlogFallback } from '../constants/seoBlogFallback';
import { deferYoutubeEmbeds, omitLeadingCoverDuplicate } from '../utils/blogBody';
import { BlogPostSkeleton } from '../components/PageSkeletons';
import { usePageBgBlack } from '../utils/pageBgBlack';

function MetaIcon({ name }) {
  const common = {
    className: 'blog-meta-icon',
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
  };
  if (name === 'date') {
    return (
      <svg {...common}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3.5 10h17M8 3.5v3M16 3.5v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'time') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.5 19.2c.8-3.2 3-4.7 6.5-4.7s5.7 1.5 6.5 4.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function readingMinutes(htmlOrText) {
  const text = String(htmlOrText || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(1, Math.round(words / 180));
}

function youtubeFrame(id, title) {
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  iframe.title = title || 'ویدیو';
  iframe.allow =
    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  return iframe;
}

function mountYoutubeSlots(root, playing) {
  if (!root) return () => {};
  const cleanups = [];
  for (const poster of root.querySelectorAll('.blog-video-poster')) {
    const id = poster.getAttribute('data-youtube-id') || '';
    if (!/^[A-Za-z0-9_-]{6,}$/.test(id)) continue;
    const title = poster.getAttribute('aria-label') || 'ویدیو';
    if (playing.has(id)) {
      poster.replaceWith(youtubeFrame(id, title));
      continue;
    }
    const onClick = () => {
      playing.add(id);
      poster.replaceWith(youtubeFrame(id, title));
    };
    poster.addEventListener('click', onClick);
    cleanups.push(() => poster.removeEventListener('click', onClick));
  }
  for (const slot of root.querySelectorAll('.blog-video-slot')) {
    const id = slot.getAttribute('data-youtube-id') || '';
    if (!/^[A-Za-z0-9_-]{6,}$/.test(id) || slot.querySelector('iframe')) continue;
    slot.replaceWith(
      youtubeFrame(id, slot.getAttribute('data-video-title') || 'ویدیو'),
    );
  }
  return () => cleanups.forEach((cleanup) => cleanup());
}

function BlogBody({ html }) {
  const ref = useRef(null);
  const playing = useRef(new Set());
  const raw = deferYoutubeEmbeds(html || '');
  const safe = sanitizeHtml(raw);
  useLayoutEffect(() => mountYoutubeSlots(ref.current, playing.current));
  if (raw.includes('<p') || raw.includes('<h2')) {
    return (
      <div
        ref={ref}
        className="blog-detail-body zoomg-body"
        dangerouslySetInnerHTML={{ __html: safe }}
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
  usePageBgBlack();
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
        if (alive) {
          setPost(data);
          setError('');
        }
      } catch (e) {
        const fallback = getSeoBlogFallback(slug);
        if (alive && fallback) {
          setPost(fallback);
          setError('');
        } else if (alive) {
          setError(e.message || 'مطلب پیدا نشد');
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return <BlogPostSkeleton />;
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

  const rawBody = omitLeadingCoverDuplicate(
    post.bodyFa || post.excerptFa || '',
    post.coverImage,
  );
  const bodyHtml =
    post.slug === GTA6_CAMPAIGN_SLUG ? insertGta6InlineArt(rawBody) : rawBody;
  const mins = readingMinutes(bodyHtml);
  const title = post.titleFa || post.title || 'مطلب بلاگ';
  const excerpt = (post.excerptFa || post.excerpt || title).slice(0, 160);
  const cover = post.coverImage
    ? absoluteAssetUrl(resolveMediaUrl(post.coverImage))
    : undefined;
  const gameLinks = extractGameLinksFromHtml(bodyHtml);
  const faqItems = extractBlogFaq(bodyHtml);
  const original = isOriginalBlogSource(post.sourceUrl);
  const indexable = isIndexableBlogPost(post);
  const sourceLabel =
    post.siteNameFa || post.siteName || (original ? 'کورمگا' : 'سایت معتبر');
  const voiceSrcs = splitVoiceUrls(post.voiceUrl);

  return (
    <article className="page blog-detail-page zoomg-article">
      <Seo
        title={title}
        description={excerpt}
        path={`/blog/${post.slug}`}
        image={cover}
        noindex={!indexable}
        ogType="article"
      />
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'بلاگ', url: '/blog' },
            { name: title, url: `/blog/${post.slug}` },
          ]),
          faqJsonLd(faqItems),
        ]}
      />
      <Link to="/blog" className="link-accent blog-back">
        ← همه مطالب
      </Link>

      <header className="blog-detail-head">
        <h1>{post.titleFa || post.title}</h1>
        <div className="blog-detail-meta">
          {post.publishedAt ? (
            <span className="blog-meta-item">
              <MetaIcon name="date" />
              <time dateTime={post.publishedAt}>{formatSyncDate(post.publishedAt)}</time>
            </span>
          ) : null}
          {post.updatedAt &&
          post.publishedAt &&
          post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10) ? (
            <span className="blog-meta-item">
              به‌روزرسانی:{' '}
              <time dateTime={post.updatedAt}>{formatSyncDate(post.updatedAt)}</time>
            </span>
          ) : null}
          <span className="blog-meta-item">
            <MetaIcon name="time" />
            <span>{mins} دقیقه مطالعه</span>
          </span>
          {original ? (
            <span className="blog-meta-item">
              <MetaIcon name="author" />
              <Link to="/about" className="link-accent">
                تیم محتوای کورمگا
              </Link>
            </span>
          ) : null}
          {original ? (
            <span className="blog-editorial-badge">
              {SEO_NEWS_ORIGINAL_SLUGS.has(post.slug) ? 'خبر Coremega' : 'راهنمای Coremega'}
            </span>
          ) : null}
        </div>
      </header>

      {post.slug === GTA6_CAMPAIGN_SLUG ? <Gta6Countdown /> : null}

      <figure className="blog-detail-cover">
        <BlogCover src={post.coverImage} variant="detail" priority />
      </figure>

      {voiceSrcs.length ? (
        <div className="blog-voice" data-testid="blog-voice">
          <p className="blog-voice-label">وویس این مطلب</p>
          {voiceSrcs.map((src) => (
            <div className="blog-voice-track" key={src}>
              <p className="blog-voice-track-name">{voiceTrackTitle(src)}</p>
              <audio controls preload="metadata" src={resolveMediaUrl(src)}>
                مرورگر شما پخش صدا را پشتیبانی نمی‌کند.
              </audio>
            </div>
          ))}
        </div>
      ) : null}

      <BlogBody html={bodyHtml} />

      <footer className="blog-source-box">
        <span className="blog-source-label">{original ? 'نویسنده' : 'منبع'}</span>
        <div className="blog-source-main">
          <strong>{original ? 'تیم محتوای کورمگا' : sourceLabel}</strong>
          {!original && post.sourceUrl ? (
            <a href={post.sourceUrl} target="_blank" rel="noreferrer">
              مشاهده مطلب اصلی
            </a>
          ) : null}
          {original ? (
            <Link to="/about" className="link-accent">
              درباره روش کار ما
            </Link>
          ) : null}
        </div>
        {!original ? (
          <p className="muted blog-source-note">
            محتوای خبری از منبع معتبر است؛ برای خرید اکانت قانونی به مقایسه قیمت
            Coremega تکیه کنید، نه فقط متن خبر.
          </p>
        ) : null}
      </footer>

      <aside className="related-blog blog-to-games">
        <h2>مقایسه قیمت و خرید</h2>
        <p className="muted">
          بعد از خواندن مطلب، قیمت اکانت را مقایسه کنید و در فروشگاه بخرید.
        </p>
        <ul className="related-blog-list">
          {isGta6OriginalNewsSlug(post.slug) ? (
            <li>
              <Link to="/landing/gta6">خبر اصلی انتشار جی‌تی‌ای ۶</Link>
            </li>
          ) : null}
          {isDawnwalkerOriginalNewsSlug(post.slug) ? (
            <li>
              <Link to="/game/ps-the-blood-of-dawnwalker">
                جدول قیمت The Blood of Dawnwalker
              </Link>
            </li>
          ) : null}
          {gameLinks.map((g) => (
            <li key={g.id}>
              <Link to={g.to}>{g.label}</Link>
            </li>
          ))}
          <li>
            <Link to="/games">همه بازی‌های آنلاین</Link>
          </li>
        </ul>
      </aside>
    </article>
  );
}
