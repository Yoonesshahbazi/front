import { describe, expect, it } from 'vitest';
import { deferYoutubeEmbeds, omitLeadingCoverDuplicate } from './blogBody';

const cover = '/blog-media/gta6-edge-robbery.webp';
const html = `
<p class="blog-lead">لید</p>
<figure class="blog-story-frame">
  <img src="https://coremega.ir/blog-media/gta6-edge-robbery-400.webp" alt="کاور" />
  <figcaption>همان کاور</figcaption>
</figure>
<p>متن وسط</p>
<figure class="blog-story-frame">
  <img src="/blog-media/gta6-edge-bike.webp" alt="موتور" />
  <figcaption>عکس دوم</figcaption>
</figure>
`;

describe('deferYoutubeEmbeds', () => {
  it('keeps only the official nocookie trailer as a mount slot', () => {
    const out = deferYoutubeEmbeds(
      '<iframe src="https://www.youtube-nocookie.com/embed/rz1B4B2yBZY" title="تریلر لانچ GTA 6"></iframe>'
        + '<iframe src="https://evil.example/embed"></iframe>',
    );
    expect(out).toContain('data-youtube-id="rz1B4B2yBZY"');
    expect(out).toContain('data-video-title="تریلر لانچ GTA 6"');
    expect(out).toContain('evil.example');
    expect(out).not.toContain('blog-video-poster');
  });

  it('shows a local webp poster instead of an empty player', () => {
    const out = deferYoutubeEmbeds(
      '<iframe src="https://www.youtube-nocookie.com/embed/rz1B4B2yBZY" title="تریلر لانچ GTA 6" data-poster="/blog-media/gta6-launch-trailer-poster.webp"></iframe>',
    );
    expect(out).toContain('class="blog-video-poster"');
    expect(out).toContain('src="/blog-media/gta6-launch-trailer-poster.webp"');
    expect(out).toContain('blog-video-play');
    expect(out).not.toContain('<iframe');
  });
});

describe('omitLeadingCoverDuplicate', () => {
  it('drops the first body image when it repeats the cover and keeps the next one', () => {
    const out = omitLeadingCoverDuplicate(html, cover);
    expect(out).not.toContain('gta6-edge-robbery');
    expect(out).not.toContain('همان کاور');
    expect(out).toContain('gta6-edge-bike.webp');
    expect(out).toContain('متن وسط');
  });

  it('keeps a first image that is different from the cover', () => {
    const out = omitLeadingCoverDuplicate(html, '/blog-media/other.webp');
    expect(out).toContain('gta6-edge-robbery-400.webp');
    expect(out).toContain('gta6-edge-bike.webp');
  });
});
