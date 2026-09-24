import { describe, expect, it } from 'vitest';
import { shortBlogTitle } from './blogTitle';
import {
  extractGameLinksFromHtml,
  isOriginalBlogSource,
} from './blogGameLinks';
import { deliveryLabel } from './delivery';
import { sanitizeHtml } from './sanitizeHtml';

describe('blogTitle', () => {
  it('shortens long titles with ellipsis', () => {
    expect(shortBlogTitle('کوتاه')).toBe('کوتاه');
    expect(shortBlogTitle('الف '.repeat(40), 20)).toMatch(/…$/);
  });
});

describe('blogGameLinks', () => {
  it('extracts game links with labels', () => {
    const html =
      '<a href="https://coremega.ir/game/ps-fc-25">FC 25</a> <a href="/game/ps-halo">Halo</a>';
    const links = extractGameLinksFromHtml(html, { limit: 4 });
    expect(links).toEqual(
      expect.arrayContaining([
        { id: 'ps-fc-25', label: 'FC 25', to: '/game/ps-fc-25' },
        { id: 'ps-halo', label: 'Halo', to: '/game/ps-halo' },
      ]),
    );
  });

  it('detects original blog sources', () => {
    expect(isOriginalBlogSource('https://coremega.ir/original/x')).toBe(true);
    expect(isOriginalBlogSource('https://zoomg.ir/a')).toBe(false);
  });
});

describe('deliveryLabel', () => {
  it('formats days and prefers ready label', () => {
    expect(deliveryLabel(2)).toMatch(/تحویل/);
    expect(deliveryLabel({ deliveryLabel: 'تحویل فوری' })).toBe('تحویل فوری');
    expect(deliveryLabel(0)).toBe('');
  });
});

describe('sanitizeHtml', () => {
  it('strips script tags', () => {
    const out = sanitizeHtml('<p>ok</p><script>alert(1)</script>');
    expect(out).toContain('<p>ok</p>');
    expect(out).not.toContain('script');
  });

  it('keeps story layout tags used in original pillars', () => {
    const src = `
      <section class="blog-story">
        <blockquote class="blog-story-pull"><p>بیا دیگه.</p></blockquote>
        <figure class="blog-story-frame">
          <img src="/covers/ps-battlefield-6-v2.jpg" alt="bf6" />
          <figcaption>نقشه</figcaption>
        </figure>
        <div class="blog-story-beats">
          <article class="blog-story-beat">
            <p class="blog-story-beat-label">۲۰۲۷</p>
            <h3>ناتو</h3>
            <p>Pax Armata</p>
          </article>
        </div>
      </section>
    `;
    const out = sanitizeHtml(src);
    expect(out).toContain('blog-story-pull');
    expect(out).toContain('<figure');
    expect(out).toContain('<figcaption>');
    expect(out).toContain('بیا دیگه.');
    expect(out).toContain('blog-story-beats');
    expect(out).toContain('Pax Armata');
  });

  it('keeps the flashing music play button', () => {
    const out = sanitizeHtml(
      '<p class="blog-cta"><a class="blog-cta-link blog-play-link" href="https://t.me/coremega_game/69" target="_blank" rel="noopener noreferrer"><img class="blog-play-note" src="/blog-media/music-note.svg" alt="" width="20" height="20" />پخش آهنگ</a></p>',
    );
    expect(out).toContain('blog-play-link');
    expect(out).toContain('blog-play-note');
    expect(out).toContain('https://t.me/coremega_game/69');
    expect(out).toContain('target="_blank"');
    expect(out).toContain('پخش آهنگ');
    expect(out).toContain('/blog-media/music-note.svg');
  });

  it('keeps the X post white-box wrapper', () => {
    const out = sanitizeHtml(
      '<p class="blog-x-post"><a href="https://twitter.com/StopKilingGames/status/2089892615923622375?s=20" target="_blank" rel="noopener noreferrer">پُست در ایکس</a></p>',
    );
    expect(out).toContain('blog-x-post');
    expect(out).toContain('پُست در ایکس');
    expect(out).toContain('twitter.com/StopKilingGames/status/2089892615923622375');
  });
});
