import { describe, expect, it } from 'vitest';
import {
  hasWeakBlogSlug,
  isIndexableBlogPost,
  shouldIncludeBlogInSitemap,
  SEO_BLOG_SLUGS,
} from './blogIndexability';

describe('blogIndexability', () => {
  it('flags hashed crawl-news slugs as weak', () => {
    expect(hasWeakBlogSlug('pokemon-green-2744fd05')).toBe(true);
    expect(hasWeakBlogSlug('gheymat-account-fc-27')).toBe(false);
    expect(hasWeakBlogSlug('checklist-kharid-account-ghanooni')).toBe(false);
  });

  it('indexes SEO allowlist and original guides', () => {
    expect(
      isIndexableBlogPost({
        slug: 'gheymat-account-fc-27',
        sourceUrl: 'https://coremega.ir/original/fc',
      }),
    ).toBe(true);
    expect(SEO_BLOG_SLUGS.has('gheymat-account-gta-6')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'custom-clean-guide',
        sourceUrl: 'https://coremega.ir/original/x',
        isIndexable: true,
      }),
    ).toBe(true);
  });

  it('never indexes hashed rewrite news, even when API says isIndexable', () => {
    expect(
      isIndexableBlogPost({
        slug: 'geforce-rtx-5070-ti-a61e725f',
        sourceUrl: 'https://www.gamespot.com/articles/foo',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'beast-of-reincarnation-a61e725f',
        sourceUrl: 'https://www.eurogamer.net/articles/x',
        isIndexable: true,
      }),
    ).toBe(false);
  });

  it('sitemap keeps only seeded SEO guides', () => {
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'gheymat-account-fc-27',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'beast-of-reincarnation-0e7d6a76',
        isIndexable: true,
        isPublished: true,
      }),
    ).toBe(false);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'god-of-war',
        sourceUrl: 'https://coremega.ir/original/god-of-war',
        isIndexable: true,
      }),
    ).toBe(false);
  });
});
