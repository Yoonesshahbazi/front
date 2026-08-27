import { describe, expect, it } from 'vitest';
import { BLOG_LCP_COVER } from '../utils/media';
import { guideCoverSrc } from '../utils/guideCardCopy';
import { BLOG_LCP_GUIDE_POST } from './blogLcp';

describe('blogLcp', () => {
  it('seeds the FC 27 buying guide that prerender uses for LCP', () => {
    expect(BLOG_LCP_GUIDE_POST.slug).toBe('gheymat-account-fc-27');
    expect(guideCoverSrc(BLOG_LCP_GUIDE_POST)).toBe(
      '/covers/ps-ea-fc-27-v2.webp',
    );
    expect(BLOG_LCP_COVER).toBe('/covers/ps-ea-fc-27-v2-400.webp');
  });
});
