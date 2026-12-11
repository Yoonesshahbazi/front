import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const html = readFileSync(join(root, 'index.html'), 'utf8');
const vercel = readFileSync(join(root, 'vercel.json'), 'utf8');
const css = readFileSync(join(root, 'src/index.css'), 'utf8');

describe('homepage Speed Index hints', () => {
  it('does not put the web manifest on an idle timeout during Speed Index', () => {
    const idleTimeout = /requestIdleCallback\(add,\s*\{\s*timeout:\s*2500/.test(
      html,
    );
    const delayedAfterLoad =
      /addEventListener\('load'/.test(html) && /setTimeout\(add,\s*10000\)/.test(html);
    expect(idleTimeout).toBe(false);
    expect(delayedAfterLoad).toBe(true);
    expect(html).not.toContain('<link rel="manifest"');
  });

  it('lets the HTML CDN serve stale while browsers revalidate', () => {
    const hasSMaxAge = /s-maxage=300/.test(vercel);
    const noMustRevalidateIndex =
      !/"source": "\/index.html"[\s\S]*?must-revalidate/.test(vercel);
    expect(hasSMaxAge).toBe(true);
    expect(vercel).toContain('stale-while-revalidate=86400');
    expect(noMustRevalidateIndex).toBe(true);
  });

  it('ships security headers that lift Best Practices trust audits', () => {
    expect(vercel).toContain('includeSubDomains; preload');
    expect(vercel).toContain('X-Frame-Options');
    expect(vercel).toContain('Cross-Origin-Opener-Policy');
    expect(vercel).toContain('Content-Security-Policy');
    expect(vercel).toContain("frame-ancestors 'none'");
  });

  it('uses a single-column reels feed for homepage games on phones', () => {
    expect(css).toContain('.game-grid--reels');
    expect(css).toMatch(
      /@media \(max-width: 639px\) \{[\s\S]*?\.game-grid--reels \{[\s\S]*?minmax\(0, 1fr\)/,
    );
    expect(css).toContain('grid-template-columns: repeat(2, minmax(0, 1fr))');
  });

  it('keeps homepage prerender as a dark fold — no GTA still / Netflix banner', () => {
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    expect(prerender).toContain('id="lcp-home-fold"');
    expect(prerender).not.toContain('id="lcp-home-banner"');
    expect(prerender).not.toContain(
      'href="/banners/gta6-netflix-cover-800.webp"',
    );
    expect(prerender).not.toMatch(
      /lcp-home-fold[\s\S]*?gta6-netflix-cover/,
    );
  });

  it('preloads a 400w FC 27 tile as the /blog LCP image in prerender HTML', () => {
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    const hasShell = prerender.includes('id="lcp-blog-guide"');
    const preload400 = prerender.includes('ps-ea-fc-27-v2-400.webp');
    const hasAriaHidden = /id="lcp-blog-guide"[^>]*aria-hidden/.test(prerender);
    const sizes50 = prerender.includes('(max-width: 899px) 50vw, 25vw');
    expect(hasShell).toBe(true);
    expect(preload400).toBe(true);
    expect(hasAriaHidden).toBe(false);
    expect(sizes50).toBe(true);
  });

  it('loads the blog page in the main bundle so LCP is not behind Suspense', () => {
    const app = readFileSync(join(root, 'src/App.jsx'), 'utf8');
    const eagerBlog = /import Blog from '\.\/pages\/Blog'/.test(app);
    const lazyBlog = /const Blog = lazy\(/.test(app);
    expect(eagerBlog).toBe(true);
    expect(lazyBlog).toBe(false);
  });

  it('uses page skeletons as the Suspense fallback instead of a loading sentence', () => {
    const app = readFileSync(join(root, 'src/App.jsx'), 'utf8');
    expect(app).toContain("import { RouteFallback } from './components/PageSkeletons'");
    expect(app).not.toContain('در حال بارگذاری...');
  });

  it('paints an inline boot skeleton before the JS bundle', () => {
    expect(html).toContain('data-boot-skel');
    expect(html).toContain('cm-boot-banner');
    expect(html).toContain('cm-boot-hero');
  });

  it('boots /blog with a static 400w LCP tile instead of a shimmer banner', () => {
    expect(html).toContain('cm-boot-blog-lcp');
    expect(html).toContain('/covers/ps-ea-fc-27-v2-400.webp');
    expect(html).toMatch(
      /path === '\/blog'[\s\S]*?ps-ea-fc-27-v2-400\.webp/,
    );
    expect(html).toMatch(/#seo-static\{[^}]*clip:rect\(0,0,0,0\)/);
    expect(html).toContain("if (/^\\/blog\\//.test(p))");
    expect(css).toContain('.blog-news-pending');
    expect(css).toContain('.blog-news-block');
  });

  it('boots the homepage fold with a small poster, not the 2.6MB GIF', () => {
    expect(html).not.toContain('cm-boot-poster');
    expect(html).not.toContain('/hero/gta-teaser-poster.webp');
    expect(html).not.toContain('/hero/gta-teaser.mp4');
    expect(html).not.toContain('/hero/gta6-fold.gif');
    expect(css).not.toContain("url('/hero/gta-teaser-poster.webp?v=3')");
    const fold = readFileSync(join(root, 'src/components/HomeFold.jsx'), 'utf8');
    expect(fold).toContain('/hero/gta6-couple-fold.webp?v=2');
    expect(fold).toContain('/hero/gta6-couple-fold-640.webp?v=2 720w');
    expect(fold).not.toContain('gta6-fold.gif');
    expect(fold).not.toContain('HOME_FOLD_ANIM');
    expect(html).toContain('id="cm-hero-poster"');
    expect(html).toContain('/hero/gta6-couple-fold.webp?v=2');
    expect(html).toContain('gta6-couple-fold-640.webp?v=2 720w');
    expect(html).toMatch(
      /<img id="cm-hero-poster"[^>]*src="\/hero\/gta6-couple-fold\.webp\?v=2"/,
    );
  });

  it('gives carousel dots a 44px tap target while keeping an 8px visual', () => {
    const tap = /\.carousel-dots \.dot \{[\s\S]*?width:\s*44px/.test(css);
    const visual = /\.carousel-dots \.dot::after \{[\s\S]*?width:\s*8px/.test(css);
    expect(tap).toBe(true);
    expect(visual).toBe(true);
  });
});
