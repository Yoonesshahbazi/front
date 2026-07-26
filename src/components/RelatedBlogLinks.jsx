import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { unwrapList } from '../utils/pagination';
import { shortBlogTitle } from '../utils/blogTitle';

function tokensFromGame(game) {
  const raw = [game?.title, game?.titleFa, game?.id]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const parts = raw
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/[\s/_-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3 && t !== 'the' && t !== 'and' && t !== 'ps5' && t !== 'ps4');
  // keep distinctive tokens; drop generic
  const ban = new Set(['game', 'بازی', 'اکانت', 'قانونی', 'قیمت']);
  return [...new Set(parts.filter((t) => !ban.has(t)))].slice(0, 8);
}

function scorePost(post, tokens) {
  const hay = `${post.titleFa || ''} ${post.title || ''} ${post.excerptFa || ''} ${post.excerpt || ''}`.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (hay.includes(t)) score += t.length >= 5 ? 2 : 1;
  }
  return score;
}

export default function RelatedBlogLinks({ game, limit = 3 }) {
  const [posts, setPosts] = useState([]);
  const tokens = useMemo(() => tokensFromGame(game), [game]);

  useEffect(() => {
    let alive = true;
    api
      .getBlogPosts({ page: 1, pageSize: 40 })
      .then((data) => {
        if (!alive) return;
        const { results } = unwrapList(data);
        setPosts(Array.isArray(results) ? results : []);
      })
      .catch(() => {
        if (alive) setPosts([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  const related = useMemo(() => {
    if (!tokens.length || !posts.length) return [];
    return posts
      .map((p) => ({ p, score: scorePost(p, tokens) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.p);
  }, [posts, tokens, limit]);

  if (!related.length) {
    return (
      <aside className="related-blog">
        <h2>از بلاگ Coremega</h2>
        <p className="muted">
          راهنما و اخبار بازی را در{' '}
          <Link to="/blog" className="link-accent">
            بلاگ
          </Link>{' '}
          بخوانید؛ برای خرید اکانت قانونی به مقایسه قیمت برگردید.
        </p>
        <ul className="related-blog-list">
          <li>
            <Link to="/guides/ps-account-capacities">ظرفیت ۱، ۲ و ۳ چیست؟</Link>
          </li>
          <li>
            <Link to="/guides/legal-ps-accounts">اکانت قانونی چیست؟</Link>
          </li>
          <li>
            <Link to="/games">همه بازی‌های آنلاین</Link>
          </li>
        </ul>
      </aside>
    );
  }

  return (
    <aside className="related-blog">
      <h2>مطالب مرتبط از بلاگ</h2>
      <ul className="related-blog-list">
        {related.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              {shortBlogTitle(post.titleFa || post.title, 72)}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/blog" className="link-accent">
            مشاهده همه مطالب بلاگ
          </Link>
        </li>
      </ul>
    </aside>
  );
}
