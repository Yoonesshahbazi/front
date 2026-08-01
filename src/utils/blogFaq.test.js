import { describe, expect, it } from 'vitest';
import { extractBlogFaq } from './blogFaq';

describe('extractBlogFaq', () => {
  it('reads details/summary FAQ blocks', () => {
    const html = `
      <section class="blog-faq">
        <h2>سوالات پرتکرار</h2>
        <details class="blog-faq-item">
          <summary>ظرفیت ۱ کافی است؟</summary>
          <div class="blog-faq-a"><p>برای آفلاین معمولاً بله.</p></div>
        </details>
        <details class="blog-faq-item">
          <summary>فروشنده هستید؟</summary>
          <div class="blog-faq-a"><p>خیر، مقایسه‌گر قیمتیم.</p></div>
        </details>
      </section>
    `;
    expect(extractBlogFaq(html)).toEqual([
      { q: 'ظرفیت ۱ کافی است؟', a: 'برای آفلاین معمولاً بله.' },
      { q: 'فروشنده هستید؟', a: 'خیر، مقایسه‌گر قیمتیم.' },
    ]);
  });

  it('returns empty when no FAQ markup', () => {
    expect(extractBlogFaq('<p>خبر عادی</p>')).toEqual([]);
  });
});
