/**
 * Build-time sitemap for Coremega (public pages only).
 * Fetches games + indexable blog posts from production API.
 * Weak hashed rewrite-news are omitted to protect crawl budget.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GTA6_CANONICAL_GAME_ID,
  FC27_CANONICAL_GAME_ID,
  isGta6GameId,
  isFc27GameId,
} from '../src/utils/pageSeo.js';
import {
  shouldIncludeBlogInSitemap,
  SEO_BLOG_SLUGS,
  SEO_NEWS_ORIGINAL_SLUGS,
} from '../src/utils/blogIndexability.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SITE = (process.env.SITE_ORIGIN || 'https://coremega.ir').replace(/\/$/, '');
const API = (
  process.env.SITEMAP_API_BASE ||
  // Prefer first-party rewrite — more reliable DNS than the Railway hostname.
  'https://coremega.ir/api/v1'
).replace(/\/$/, '');

const STATIC = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/games', changefreq: 'daily', priority: '0.9' },
  { path: '/games/physical', changefreq: 'daily', priority: '0.9' },
  { path: '/store/dragonshop', changefreq: 'daily', priority: '0.75' },
  { path: '/store/hajigame', changefreq: 'daily', priority: '0.75' },
  { path: '/store/halagame', changefreq: 'daily', priority: '0.75' },
  { path: '/store/nakhlmarket', changefreq: 'daily', priority: '0.75' },
  { path: '/store/yungcenter', changefreq: 'daily', priority: '0.75' },
  { path: '/blog', changefreq: 'daily', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/guides/ps-account-capacities', changefreq: 'monthly', priority: '0.85' },
  { path: '/guides/legal-ps-accounts', changefreq: 'monthly', priority: '0.85' },
  { path: '/guides/kharid-account-ps5', changefreq: 'weekly', priority: '0.96' },
  { path: '/landing/gta6', changefreq: 'daily', priority: '0.85' },
  { path: '/guides/fc-27', changefreq: 'weekly', priority: '0.7' },
  { path: '/game/ps-gta6', changefreq: 'daily', priority: '0.98' },
  { path: '/game/ps-ea-fc-27', changefreq: 'daily', priority: '0.98' },
  { path: '/game/ps-the-blood-of-dawnwalker', changefreq: 'daily', priority: '0.97' },
  { path: '/privacy', changefreq: 'monthly', priority: '0.5' },
  { path: '/terms', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact', changefreq: 'monthly', priority: '0.6' },
];

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry({ path, lastmod, changefreq, priority }) {
  const loc = `${SITE}${path}`;
  return [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>` : null,
    changefreq ? `    <changefreq>${changefreq}</changefreq>` : null,
    priority ? `    <priority>${priority}</priority>` : null,
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
}

async function fetchAllGames() {
  const ids = new Set();
  let page = 1;
  const pageSize = 100;
  for (const storeKind of ['online', 'physical']) {
    page = 1;
    while (true) {
      const data = await fetchJson(
        `${API}/games/?page=${page}&page_size=${pageSize}&store_kind=${storeKind}`,
      );
      const results = data?.results || [];
      for (const g of results) {
        if (g?.id) ids.add(String(g.id));
      }
      if (!data?.next || results.length === 0) break;
      page += 1;
      if (page > 50) break;
    }
  }
  return [...ids];
}

function blogEntry(p) {
  const source = String(p.sourceUrl || p.source_url || '');
  const slug = String(p.slug || '');
  let priority = '0.75';
  if (SEO_NEWS_ORIGINAL_SLUGS.has(slug)) priority = '0.9';
  else if (source.startsWith('https://coremega.ir/original/')) priority = '0.85';
  return {
    slug,
    lastmod: (p.publishedAt || p.published_at || '').slice(0, 10) || undefined,
    priority,
  };
}

async function fetchSitemapBlogPosts() {
  const bySlug = new Map();
  let skipped = 0;
  let page = 1;
  while (page <= 30) {
    const data = await fetchJson(`${API}/blog/?page=${page}&page_size=100`);
    const list = Array.isArray(data) ? data : data?.results || [];
    let added = 0;
    for (const p of list) {
      if (!p?.slug) continue;
      const normalized = {
        ...p,
        sourceUrl: p.sourceUrl || p.source_url,
        isPublished: p.isPublished ?? p.is_published,
        isIndexable: p.isIndexable ?? p.is_indexable,
      };
      if (shouldIncludeBlogInSitemap(normalized)) {
        if (!bySlug.has(p.slug)) {
          bySlug.set(p.slug, blogEntry(normalized));
          added += 1;
        }
      } else if (!bySlug.has(p.slug)) {
        skipped += 1;
      }
    }
    // Some API builds return the full set every page without `next`.
    if (!data?.next || list.length === 0) break;
    page += 1;
  }

  // Allowlisted SEO guides may be missing from the list endpoint — fetch direct.
  for (const slug of SEO_BLOG_SLUGS) {
    if (bySlug.has(slug)) continue;
    try {
      const p = await fetchJson(`${API}/blog/${encodeURIComponent(slug)}/`);
      const normalized = {
        ...p,
        sourceUrl: p.sourceUrl || p.source_url,
        isPublished: p.isPublished ?? p.is_published,
      };
      if (p?.slug && shouldIncludeBlogInSitemap(normalized)) {
        bySlug.set(p.slug, blogEntry(normalized));
        console.log(`sitemap: recovered SEO post ${slug}`);
      }
    } catch (e) {
      console.warn(`sitemap: SEO post missing ${slug} — ${e.message}`);
    }
  }

  return { kept: [...bySlug.values()], skipped };
}

async function main() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = STATIC.map((u) =>
    urlEntry({ ...u, lastmod: today }),
  );

  try {
    const gameIds = await fetchAllGames();
    const staticGameIds = new Set(
      STATIC.filter((u) => u.path.startsWith('/game/')).map((u) =>
        decodeURIComponent(u.path.replace(/^\/game\//, '')),
      ),
    );
    for (const id of gameIds) {
      // Alias edition rows 301 to the hub — keep them out of the sitemap.
      if (isGta6GameId(id) && id !== GTA6_CANONICAL_GAME_ID) continue;
      if (isFc27GameId(id) && id !== FC27_CANONICAL_GAME_ID) continue;
      // Hub games already listed in STATIC with intentional priority.
      if (staticGameIds.has(id)) continue;
      urls.push(
        urlEntry({
          path: `/game/${encodeURIComponent(id)}`,
          changefreq: 'daily',
          priority: '0.8',
          lastmod: today,
        }),
      );
    }
    console.log(`sitemap: ${gameIds.length} games`);
  } catch (e) {
    console.warn('sitemap: games fetch failed —', e.message);
  }

  try {
    const { kept, skipped } = await fetchSitemapBlogPosts();
    const keptSlugs = new Set(kept.map((p) => p.slug));
    for (const p of kept) {
      urls.push(
        urlEntry({
          path: `/blog/${encodeURIComponent(p.slug)}`,
          changefreq: 'weekly',
          priority: p.priority,
          lastmod: p.lastmod || today,
        }),
      );
    }
    // Fallback: ensure SEO slugs always appear even if API missed them.
    for (const slug of SEO_BLOG_SLUGS) {
      if (keptSlugs.has(slug)) continue;
      urls.push(
        urlEntry({
          path: `/blog/${encodeURIComponent(slug)}`,
          changefreq: 'weekly',
          priority: SEO_NEWS_ORIGINAL_SLUGS.has(slug) ? '0.9' : '0.85',
          lastmod: today,
        }),
      );
      console.log(`sitemap: fallback entry for ${slug}`);
    }
    console.log(
      `sitemap: ${kept.length} SEO blog posts (skipped ${skipped} crawl/news)`,
    );
  } catch (e) {
    console.warn('sitemap: blog fetch failed —', e.message);
    // Hard fallback: always include known SEO slugs.
    for (const slug of SEO_BLOG_SLUGS) {
      urls.push(
        urlEntry({
          path: `/blog/${encodeURIComponent(slug)}`,
          changefreq: 'weekly',
          priority: SEO_NEWS_ORIGINAL_SLUGS.has(slug) ? '0.9' : '0.85',
          lastmod: today,
        }),
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  const out = join(ROOT, 'public', 'sitemap.xml');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, xml, 'utf8');
  console.log(`sitemap: wrote ${urls.length} URLs → ${out}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
