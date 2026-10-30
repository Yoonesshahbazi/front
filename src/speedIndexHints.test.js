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

  it('uses a single-column reels feed for homepage games on phones', () => {
    expect(css).toContain('.game-grid--reels');
    expect(css).toMatch(
      /@media \(max-width: 639px\) \{[\s\S]*?\.game-grid--reels \{[\s\S]*?minmax\(0, 1fr\)/,
    );
    expect(css).toContain('grid-template-columns: repeat(2, minmax(0, 1fr))');
  });

  it('preloads and inlines the homepage LCP banner in prerender HTML', () => {
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    const hasShell = prerender.includes('id="lcp-home-banner"');
    const eager = prerender.includes('loading="eager"');
    const preload800 = prerender.includes('gta6-netflix-cover-800.webp');
    const hasAriaHidden = /id="lcp-home-banner"[^>]*aria-hidden/.test(prerender);
    expect(hasShell).toBe(true);
    expect(eager).toBe(true);
    expect(preload800).toBe(true);
    expect(hasAriaHidden).toBe(false);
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

  it('does not paint the still hero poster on reload', () => {
    expect(html).not.toContain('cm-boot-poster');
    expect(html).not.toContain('/hero/gta-teaser-poster.webp');
    expect(css).not.toContain("url('/hero/gta-teaser-poster.webp?v=3')");
    const fold = readFileSync(join(root, 'src/components/HomeFold.jsx'), 'utf8');
    expect(fold).toContain('preload="none"');
    expect(fold).not.toContain("preload: 'auto'");
  });

  it('gives carousel dots a 44px tap target while keeping an 8px visual', () => {
    const tap = /\.carousel-dots \.dot \{[\s\S]*?width:\s*44px/.test(css);
    const visual = /\.carousel-dots \.dot::after \{[\s\S]*?width:\s*8px/.test(css);
    expect(tap).toBe(true);
    expect(visual).toBe(true);
  });
});
