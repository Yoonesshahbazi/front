import { isOriginalBlogSource } from './blogGameLinks.js';

/**
 * Hand-written SEO buying guides — always keep indexable + in sitemap.
 * Keep in sync with backend apps.common.seo_blog_posts.
 */
export const SEO_BLOG_SLUGS = new Set([
  'gheymat-account-gta-6',
  'gheymat-account-fc-27',
  'gheymat-account-black-ops-7',
  'gheymat-account-battlefield-6',
  'gheymat-account-ghost-of-yotei',
  'gheymat-account-resident-evil-requiem',
  'gheymat-account-ac-shadows',
  'gheymat-account-mortal-kombat-1',
  'checklist-kharid-account-ghanooni',
  'kharid-account-borderlands-4',
  'kharid-account-spiderman-2',
  'doom-dark-ages-zarfiat-account',
]);

/** Auto-crawled news slugs end with a short hex suffix (…-a61e725f). */
export function hasWeakBlogSlug(slug) {
  return /-[0-9a-f]{6,}$/i.test(String(slug || ''));
}

/**
 * Whether Google should index this post (sitemap + robots).
 *
 * Prefer API `isIndexable` when present (catalog-matched crawl news + SEO).
 * Fall back to allowlist / original / reject hashed rewrite-news.
 */
export function isIndexableBlogPost(post) {
  if (!post) return false;
  const slug = String(post.slug || '').trim();
  if (!slug) return false;
  if (post.isPublished === false) return false;

  if (typeof post.isIndexable === 'boolean') {
    return post.isIndexable;
  }

  if (SEO_BLOG_SLUGS.has(slug)) return true;

  const source = post.sourceUrl || post.source_url || '';
  if (isOriginalBlogSource(source)) return true;

  if (hasWeakBlogSlug(slug)) return false;

  return true;
}
