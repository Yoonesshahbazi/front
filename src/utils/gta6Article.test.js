import { describe, expect, it } from 'vitest';
import { insertGta6InlineArt } from './gta6Article';

describe('insertGta6InlineArt', () => {
  it('places the collage between the summary and the FAQ', () => {
    const html = `
<h2>خلاصهٔ ماجرا</h2>
<p>جمع‌بندی.</p>
<section class="blog-faq" aria-label="سوالات پرتکرار">
<h2>سوالات پرتکرار</h2>
</section>
`;
    const out = insertGta6InlineArt(html);
    const summary = out.indexOf('خلاصهٔ ماجرا');
    const art = out.indexOf('gta6-collage');
    const faq = out.indexOf('سوالات پرتکرار');
    expect(summary).toBeGreaterThan(-1);
    expect(art).toBeGreaterThan(summary);
    expect(faq).toBeGreaterThan(art);
  });

  it('does not duplicate when the collage is already in the HTML', () => {
    const html =
      '<figure class="blog-inline-art"><img src="/blog-media/gta6-collage.webp" alt="" /></figure><section class="blog-faq">';
    expect(insertGta6InlineArt(html)).toBe(html);
  });

  it('leaves other posts unchanged', () => {
    expect(insertGta6InlineArt('<p>خبر</p>')).toBe('<p>خبر</p>');
  });
});
