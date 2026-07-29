/**
 * Build-time sitemap for Coremega (public pages only).
 * Fetches games + blog from production API, writes public/sitemap.xml
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SITE = (process.env.SITE_ORIGIN || 'https://coremega.ir').replace(/\/$/, '');
const API = (
  process.env.SITEMAP_API_BASE ||
  'https://api-production-1eef8.up.railway.app/api/v1'
).replace(/\/$/, '');

const STATIC = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/games', changefreq: 'daily', priority: '0.9' },
  { path: '/games/physical', changefreq: 'daily', priority: '0.9' },
  { path: '/blog', changefreq: 'daily', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/guides/ps-account-capacities', changefreq: 'monthly', priority: '0.85' },
  { path: '/guides/legal-ps-accounts', changefreq: 'monthly', priority: '0.85' },
  { path: '/guides/gta-6', changefreq: 'weekly', priority: '0.95' },
  { path: '/game/ps-gta6', changefreq: 'daily', priority: '0.95' },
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

async function fetchBlogSlugs() {
  const data = await fetchJson(`${API}/blog/?page=1&page_size=200`);
  const list = Array.isArray(data) ? data : data?.results || [];
  return list
    .filter((p) => p?.slug && p?.isPublished !== false)
    .map((p) => ({
      slug: p.slug,
      lastmod: (p.publishedAt || p.published_at || '').slice(0, 10) || undefined,
    }));
}

async function main() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = STATIC.map((u) =>
    urlEntry({ ...u, lastmod: today }),
  );

  try {
    const gameIds = await fetchAllGames();
    for (const id of gameIds) {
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
    const posts = await fetchBlogSlugs();
    for (const p of posts) {
      urls.push(
        urlEntry({
          path: `/blog/${encodeURIComponent(p.slug)}`,
          changefreq: 'weekly',
          priority: '0.7',
          lastmod: p.lastmod || today,
        }),
      );
    }
    console.log(`sitemap: ${posts.length} blog posts`);
  } catch (e) {
    console.warn('sitemap: blog fetch failed —', e.message);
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
