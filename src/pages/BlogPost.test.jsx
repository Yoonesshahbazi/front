import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BlogPost from './BlogPost';

const vercel = JSON.parse(
  readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), '../../vercel.json'),
    'utf8',
  ),
);

vi.mock('../services/api', () => ({
  api: {
    getBlogPost: vi.fn(),
  },
}));

vi.mock('react-helmet-async', () => ({
  Helmet: ({ children }) => <>{children}</>,
}));

vi.mock('../components/BlogCover', () => ({
  default: () => <div data-testid="blog-cover" />,
}));

vi.mock('../components/Gta6Countdown', () => ({
  default: () => <div data-testid="gta6-countdown">countdown</div>,
}));

import { api } from '../services/api';

function renderPost(slug) {
  return render(
    <MemoryRouter initialEntries={[`/blog/${slug}`]}>
      <Routes>
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('BlogPost cover duplicate', () => {
  it('uses the same solid black canvas as game detail', async () => {
    api.getBlogPost.mockResolvedValue({
      slug: 'news-bg',
      titleFa: 'خبر',
      title: 'News',
      excerptFa: 'x',
      bodyHtml: '<p>متن</p>',
      publishedAt: '2026-08-01T00:00:00Z',
      sourceUrl: 'https://example.com',
    });
    renderPost('news-bg');
    await screen.findByRole('heading', { name: 'خبر' });
    expect(document.body).toHaveClass('page-bg-black');
    expect(document.documentElement).toHaveClass('page-bg-black');
  });

  it('hides the first body image when it repeats the cover', async () => {
    api.getBlogPost.mockResolvedValue({
      slug: 'news-cover-dup',
      titleFa: 'خبر با عکس تکراری',
      coverImage: '/blog-media/gta6-edge-robbery.webp',
      bodyFa: `
        <p class="blog-lead">لید</p>
        <figure class="blog-story-frame">
          <img src="/blog-media/gta6-edge-robbery.webp" alt="کاور تکراری" />
          <figcaption>همان تصویر بالا</figcaption>
        </figure>
        <figure class="blog-story-frame">
          <img src="/blog-media/gta6-edge-bike.webp" alt="موتور" />
          <figcaption>تصویر تازه</figcaption>
        </figure>
      `,
      sourceUrl: 'https://coremega.ir/original/news-cover-dup',
      publishedAt: '2026-10-30T00:00:00Z',
      isPublished: true,
      isIndexable: true,
    });
    const { container } = renderPost('news-cover-dup');
    await screen.findByRole('heading', { name: 'خبر با عکس تکراری' });
    expect(container.querySelector('img[alt="کاور تکراری"]')).toBeNull();
    expect(screen.queryByText('همان تصویر بالا')).toBeNull();
    expect(container.querySelector('img[alt="موتور"]')).toBeTruthy();
  });
});

describe('BlogPost launch trailer', () => {
  it('shows the trailer poster first and starts the player on click', async () => {
    api.getBlogPost.mockResolvedValue({
      slug: 'news-trailer',
      titleFa: 'خبر با تریلر',
      bodyFa: `
        <p class="blog-lead">لید</p>
        <figure class="blog-video">
          <div class="blog-video-frame">
            <iframe src="https://www.youtube-nocookie.com/embed/rz1B4B2yBZY" title="تریلر لانچ GTA 6" data-poster="/blog-media/gta6-launch-trailer-poster.webp"></iframe>
          </div>
          <figcaption>تریلر لانچ</figcaption>
        </figure>
      `,
      sourceUrl: 'https://coremega.ir/original/news-trailer',
      publishedAt: '2026-10-30T00:00:00Z',
      isPublished: true,
      isIndexable: true,
    });
    const { container } = renderPost('news-trailer');
    await screen.findByRole('heading', { name: 'خبر با تریلر' });
    const poster = screen.getByRole('button', { name: 'تریلر لانچ GTA 6' });
    expect(poster.querySelector('img')).toHaveAttribute(
      'src',
      '/blog-media/gta6-launch-trailer-poster.webp',
    );
    expect(container.querySelector('iframe')).toBeNull();
    fireEvent.click(poster);
    const frame = container.querySelector('iframe');
    expect(frame).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/rz1B4B2yBZY?autoplay=1&rel=0',
    );
    expect(frame).toHaveAttribute('title', 'تریلر لانچ GTA 6');
    expect(screen.getByText('تریلر لانچ')).toBeInTheDocument();
  });
});

describe('BlogPost loading skeleton', () => {
  it('shows an article skeleton while the post API is pending', () => {
    api.getBlogPost.mockImplementation(() => new Promise(() => {}));
    renderPost('gheymat-account-fc-27');
    expect(screen.getByTestId('blog-post-skeleton')).toBeInTheDocument();
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
  });
});

describe('BlogPost GTA 6 countdown', () => {
  it('shows the launch countdown on the GTA 6 campaign article', async () => {
    api.getBlogPost.mockResolvedValue({
      slug: 'gheymat-account-gta-6',
      titleFa: 'GTA 6',
      bodyFa: `
        <p class="blog-lead">متن</p>
        <h2>خلاصهٔ ماجرا</h2>
        <p>جمع‌بندی.</p>
        <section class="blog-faq" aria-label="سوالات پرتکرار">
          <h2>سوالات پرتکرار</h2>
        </section>
      `,
      sourceUrl: 'https://coremega.ir/original/gheymat-account-gta-6',
      publishedAt: '2026-07-01T00:00:00Z',
    });
    renderPost('gheymat-account-gta-6');
    await waitFor(() => {
      expect(screen.getByTestId('gta6-countdown')).toBeInTheDocument();
    });
    const countdown = screen.getByTestId('gta6-countdown');
    const cover = screen.getByTestId('blog-cover');
    expect(
      Boolean(
        countdown.compareDocumentPosition(cover) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    const art = screen.getByAltText('آرتورک Grand Theft Auto VI');
    const summary = screen.getByRole('heading', { name: 'خلاصهٔ ماجرا' });
    const faq = screen.getByRole('heading', { name: 'سوالات پرتکرار' });
    expect(
      Boolean(
        summary.compareDocumentPosition(art) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    expect(
      Boolean(
        art.compareDocumentPosition(faq) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
    expect(
      Boolean(
        cover.compareDocumentPosition(art) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
  });

    it('does not show the countdown on other posts', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'gheymat-account-fc-27',
        titleFa: 'FC 27',
        bodyFa: '<p class="blog-lead">متن</p>',
        sourceUrl: 'https://coremega.ir/original/gheymat-account-fc-27',
        publishedAt: '2026-07-01T00:00:00Z',
      });
      renderPost('gheymat-account-fc-27');
      await screen.findByRole('heading', { name: 'FC 27' });
      expect(screen.queryByTestId('gta6-countdown')).toBeNull();
    });

    it('keeps the GTA 6 cyberleek story indexable and labeled as news', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'khabar-gta-6-cyberleek-lik-rockstar',
        titleFa: 'سایبرلیک GTA 6 رو لیک کرد؛ راکستار دنبال اسمشه',
        excerptFa: 'لیک و تعقیب',
        bodyFa: '<p class="blog-lead">خبر</p><p class="blog-story-punch"><strong>فکت جدا از شایعه.</strong></p>',
        sourceUrl: 'https://coremega.ir/original/khabar-gta-6-cyberleek-lik-rockstar',
        publishedAt: '2026-08-23T00:00:00Z',
        isPublished: true,
      });
      const { container } = renderPost('khabar-gta-6-cyberleek-lik-rockstar');
      await screen.findByRole('heading', {
        name: 'سایبرلیک GTA 6 رو لیک کرد؛ راکستار دنبال اسمشه',
      });
      expect(screen.getByText('خبر Coremega')).toBeInTheDocument();
      expect(screen.queryByText(/شفافیت رفرال/)).toBeNull();
      expect(screen.getByRole('link', { name: 'تیم محتوای کورمگا' })).toHaveAttribute(
        'href',
        '/about',
      );
      expect(container.querySelectorAll('.blog-meta-icon').length).toBeGreaterThanOrEqual(3);
      expect(container.querySelector('.blog-story-punch')).toBeTruthy();
      const ld = [...container.querySelectorAll('script[type="application/ld+json"]')].map(
        (el) => JSON.parse(el.textContent || '{}'),
      );
      expect(ld.some((obj) => obj['@type'] === 'NewsArticle')).toBe(true);
    });

    it('keeps the GTA 6 gameplay Extended Look story indexable and labeled as news', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'khabar-gta-6-gameplay-netflix',
        titleFa: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6',
        excerptFa: 'نگاه تمدیدشده رسمی',
        bodyFa: '<p class="blog-lead">خبر</p><p class="blog-story-punch"><strong>Waink و Wanted.</strong></p>',
        sourceUrl: 'https://coremega.ir/original/khabar-gta-6-gameplay-netflix',
        publishedAt: '2026-08-28T00:00:00Z',
        isPublished: true,
      });
      const { container } = renderPost('khabar-gta-6-gameplay-netflix');
      await screen.findByRole('heading', {
        name: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6',
      });
      expect(screen.getByText('خبر Coremega')).toBeInTheDocument();
      expect(
        await screen.findByRole('link', { name: 'خبر اصلی انتشار جی‌تی‌ای ۶' }),
      ).toHaveAttribute('href', '/landing/gta6');
      const ld = [...container.querySelectorAll('script[type="application/ld+json"]')].map(
        (el) => JSON.parse(el.textContent || '{}'),
      );
      expect(ld.some((obj) => obj['@type'] === 'NewsArticle')).toBe(true);
    });

    it('renders the gameplay post from static fallback when the API 404s', async () => {
      api.getBlogPost.mockRejectedValue(new Error('مطلب پیدا نشد'));
      renderPost('khabar-gta-6-gameplay-netflix');
      await screen.findByRole('heading', {
        name: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6',
      });
      expect(screen.getAllByText(/Waink/).length).toBeGreaterThan(0);
      expect(
        screen.getByRole('link', { name: /خوشه اصلی جی‌تی‌ای ۶/ }),
      ).toHaveAttribute('href', '/landing/gta6');
      expect(screen.queryByText('مطلب پیدا نشد')).toBeNull();
    });

    it('keeps the GTA 6 Iran-time Netflix watch story indexable and labeled as news', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'khabar-gta-6-netflix-saat-iran',
        titleFa: 'نگاه تمدیدشده GTA 6؛ یوتیوب ۴:۳۰ بامداد ایران',
        excerptFa: 'ساعت ایران',
        bodyFa: '<p class="blog-lead">خبر</p><p class="blog-story-punch"><strong>۲۲:۳۰ و ۴:۳۰.</strong></p>',
        sourceUrl: 'https://coremega.ir/original/khabar-gta-6-netflix-saat-iran',
        publishedAt: '2026-08-27T00:00:00Z',
        isPublished: true,
      });
      const { container } = renderPost('khabar-gta-6-netflix-saat-iran');
      await screen.findByRole('heading', {
        name: 'نگاه تمدیدشده GTA 6؛ یوتیوب ۴:۳۰ بامداد ایران',
      });
      expect(screen.getByText('خبر Coremega')).toBeInTheDocument();
      const ld = [...container.querySelectorAll('script[type="application/ld+json"]')].map(
        (el) => JSON.parse(el.textContent || '{}'),
      );
      expect(ld.some((obj) => obj['@type'] === 'NewsArticle')).toBe(true);
    });

    it('keeps the GTA 6 army story indexable and labeled as news', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'khabar-gta-6-merkhasi-artesh-amerika',
        titleFa: 'مرخصی جی‌تی‌ای ۶ برای سربازان ارتش آمریکا',
        excerptFa: 'Fort Stewart',
        bodyFa: '<p class="blog-lead">خبر</p>',
        sourceUrl: 'https://coremega.ir/original/khabar-gta-6-merkhasi-artesh-amerika',
        publishedAt: '2026-08-19T00:00:00Z',
        isPublished: true,
      });
      const { container } = renderPost('khabar-gta-6-merkhasi-artesh-amerika');
      await screen.findByRole('heading', {
        name: 'مرخصی جی‌تی‌ای ۶ برای سربازان ارتش آمریکا',
      });
      expect(screen.getByText('خبر Coremega')).toBeInTheDocument();
      const ld = [...container.querySelectorAll('script[type="application/ld+json"]')].map(
        (el) => JSON.parse(el.textContent || '{}'),
      );
      expect(ld.some((obj) => obj['@type'] === 'NewsArticle')).toBe(true);
    });

    it('connects GTA 6 original news to the release hub', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'khabar-gta-6-taaviz-lucia-jason',
        titleFa: 'تعویض Lucia و Jason وسط تعقیب GTA 6 چطوره؟',
        excerptFa: 'تعویض شخصیت',
        bodyFa: '<p class="blog-lead">خبر</p>',
        sourceUrl: 'https://coremega.ir/original/khabar-gta-6-taaviz-lucia-jason',
        publishedAt: '2026-08-27T00:00:00Z',
        isPublished: true,
      });
      renderPost('khabar-gta-6-taaviz-lucia-jason');
      expect(
        await screen.findByRole('link', { name: 'خبر اصلی انتشار جی‌تی‌ای ۶' }),
      ).toHaveAttribute('href', '/landing/gta6');
    });

    it('labels the Dawnwalker review as news without the GTA hub link', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'barrasi-the-blood-of-dawnwalker',
        titleFa: 'The Blood of Dawnwalker؛ روز انسان، شب خون',
        excerptFa: 'نقد گیمرانه',
        bodyFa:
          '<p class="blog-lead">Coen</p><p class="blog-cta"><a class="blog-cta-link" href="/game/ps-the-blood-of-dawnwalker">جدول</a></p>',
        sourceUrl: 'https://coremega.ir/original/barrasi-the-blood-of-dawnwalker',
        publishedAt: '2026-09-06T00:00:00Z',
        isPublished: true,
        isIndexable: true,
      });
      renderPost('barrasi-the-blood-of-dawnwalker');
      await screen.findByRole('heading', {
        name: 'The Blood of Dawnwalker؛ روز انسان، شب خون',
      });
      expect(screen.getByText('خبر Coremega')).toBeInTheDocument();
      expect(
        screen.getByRole('link', {
          name: 'جدول قیمت The Blood of Dawnwalker',
        }),
      ).toHaveAttribute('href', '/game/ps-the-blood-of-dawnwalker');
      expect(
        screen.queryByRole('link', { name: 'خبر اصلی انتشار جی‌تی‌ای ۶' }),
      ).toBeNull();
      const gameLinks = screen.getAllByRole('link', { name: 'جدول' });
      expect(gameLinks.length).toBeGreaterThan(0);
      expect(gameLinks[0]).toHaveAttribute(
        'href',
        '/game/ps-the-blood-of-dawnwalker',
      );
    });

    it('does not show the republish catalog CTA on translated posts', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'gta-6-leaks-c170f861',
        titleFa: 'GTA 6 Leaks',
        bodyFa: '<p class="blog-lead">لیک</p>',
        sourceUrl: 'https://www.gamesradar.com/gta-6-leaks/',
        siteNameFa: 'گیمزرادار',
        publishedAt: '2026-08-20T00:00:00Z',
        isPublished: true,
      });
      renderPost('gta-6-leaks-c170f861');
      await screen.findByRole('heading', { name: 'GTA 6 Leaks' });
      expect(
        screen.queryByText(/بازنشر\/ترجمه در Coremega/),
      ).toBeNull();
      expect(
        screen.queryByText(/قیمت اکانت را در کاتالوگ ما مقایسه کنید/),
      ).toBeNull();
    });

    it('renders the X post link inside the white-box wrapper', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'gta-6-leaks-c170f861',
        titleFa: 'GTA 6 Leaks',
        bodyFa:
          '<p class="blog-lead">لیک</p>'
          + '<p class="blog-x-post"><a href="https://twitter.com/StopKilingGames/status/2089892615923622375?s=20" target="_blank" rel="noopener noreferrer">پُست در ایکس</a></p>',
        sourceUrl: 'https://www.gamespot.com/articles/gta-6-leaks',
        publishedAt: '2026-08-20T00:00:00Z',
        isPublished: true,
      });
      const { container } = renderPost('gta-6-leaks-c170f861');
      const link = await screen.findByRole('link', { name: 'پُست در ایکس' });
      expect(link).toHaveAttribute(
        'href',
        'https://twitter.com/StopKilingGames/status/2089892615923622375?s=20',
      );
      expect(container.querySelector('.blog-x-post')).toBeTruthy();
      expect(screen.queryByText('پُست در توییتر')).toBeNull();
    });

    it('renders Battlefield story blocks from HTML', async () => {
      api.getBlogPost.mockResolvedValue({
        slug: 'gheymat-account-battlefield-6',
        titleFa: 'جمعه شب Battlefield 6؛ وقتی اسکاد منتظر توست',
        bodyFa: `
          <section class="blog-story">
            <p class="blog-story-kicker">جمعه شب · اسکاد</p>
            <p class="blog-lead">داره لود می‌کنه</p>
            <blockquote class="blog-story-pull"><p>بیا دیگه.</p></blockquote>
            <figure class="blog-story-frame">
              <img src="/covers/ps-battlefield-6-v2.jpg" alt="Battlefield 6 — میدان شلوغ و اسکاد" />
              <figcaption>نقشه پر است.</figcaption>
            </figure>
            <h2>خود بازی چه داستانی دارد</h2>
            <div class="blog-story-beats">
              <article class="blog-story-beat">
                <p class="blog-story-beat-label">دشمن</p>
                <h3>Pax Armata</h3>
                <p>ارتش قراردادی</p>
              </article>
            </div>
            <div class="blog-story-split">
              <article class="blog-story-card"><h3>ظرفیت ۱</h3><p>آفلاین</p></article>
              <article class="blog-story-card is-pick"><h3>ظرفیت ۲</h3><p>آنلاین</p></article>
            </div>
          </section>
        `,
        sourceUrl: 'https://coremega.ir/original/gheymat-account-battlefield-6',
        publishedAt: '2026-08-17T00:00:00Z',
      });
      renderPost('gheymat-account-battlefield-6');
      expect(
        await screen.findByRole('heading', {
          name: 'جمعه شب Battlefield 6؛ وقتی اسکاد منتظر توست',
        }),
      ).toBeInTheDocument();
      expect(screen.getByText('بیا دیگه.')).toBeInTheDocument();
      expect(
        screen.getByRole('img', { name: 'Battlefield 6 — میدان شلوغ و اسکاد' }),
      ).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'ظرفیت ۲' })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'خود بازی چه داستانی دارد' }),
      ).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Pax Armata' })).toBeInTheDocument();
    });
});

describe('Cyberleek slug redirect', () => {
  it('301s the rakstar typo to rockstar', () => {
    for (const source of [
      '/blog/khabar-gta-6-cyberleek-lik-rakstar',
      '/blog/khabar-gta-6-cyberleek-lik-rakstar/',
    ]) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/blog/khabar-gta-6-cyberleek-lik-rockstar',
        permanent: true,
      });
    }
  });

    it('301s the old Netflix look article to the live countdown story', () => {
      for (const source of [
        '/blog/gta-6-netflix-extended-look-27-mordad',
        '/blog/gta-6-netflix-extended-look-27-mordad/',
      ]) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/khabar-gta-6-netflix-pasfarda',
          permanent: true,
        });
      }
    });

    it('301s the hashed Lucia leak to the indexable news slug', () => {
      for (const source of ['/blog/gta-6-60b32619', '/blog/gta-6-60b32619/']) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/khabar-gta-6-lucia-katesin',
          permanent: true,
        });
      }
    });

    it('301s the hashed Netflix watch-guide crawl to the Iran-time news slug', () => {
      for (const source of ['/blog/gta-6-8ad08b98', '/blog/gta-6-8ad08b98/']) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/khabar-gta-6-netflix-saat-iran',
          permanent: true,
        });
      }
    });

    it('301s the hashed protagonist-switch leak to the indexable news slug', () => {
      for (const source of ['/blog/gta-6-d327e1b8', '/blog/gta-6-d327e1b8/']) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/khabar-gta-6-taaviz-lucia-jason',
          permanent: true,
        });
      }
    });

    it('301s the hashed side-activities crawl to the indexable news slug', () => {
      for (const source of ['/blog/gta-6-eb6d75c5', '/blog/gta-6-eb6d75c5/']) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/khabar-gta-6-faaliat-janebi',
          permanent: true,
        });
      }
    });

    it('301s the Kotaku RSS stub to the Netflix news post', () => {
    for (const source of ['/blog/gta-6-8909eb21', '/blog/gta-6-8909eb21/']) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/blog/khabar-gta-6-netflix-pasfarda',
        permanent: true,
      });
    }
  });

    it('301s hashed Dawnwalker news onto stable slugs', () => {
    for (const [source, dest] of [
      ['/blog/blood-of-dawnwalker-b22709b3', '/blog/khabar-dawnwalker-boss-dadgah'],
      ['/blog/post-54387ff1', '/blog/khabar-dawnwalker-infamy-ahkam'],
    ]) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: dest,
        permanent: true,
      });
    }
  });

    it('301s the hashed GTA 6 sleep crawl to the Persian news slug', () => {
      for (const source of ['/blog/gta-6-7e8a7ed8', '/blog/gta-6-7e8a7ed8/']) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن',
          permanent: true,
        });
      }
    });

    it('301s the hashed Dune Awakening crawl to the Persian news slug', () => {
      for (const source of [
        '/blog/dune-awakening-mmo-3e0ee18a',
        '/blog/dune-awakening-mmo-3e0ee18a/',
      ]) {
        const rule = vercel.redirects.find((r) => r.source === source);
        expect(rule, source).toMatchObject({
          destination: '/blog/خبر-dune-awakening-تک-نفره',
          permanent: true,
        });
      }
    });

  it('301s GTA 6 alias catalog URLs to the legal table', () => {
    for (const source of [
      '/game/ps-gta-vi',
      '/game/ps-gta-vi-standard-edition',
      '/game/ps-gta-vi-ultimate-edition',
    ]) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/game/ps-gta6',
        permanent: true,
      });
    }
  });
});

describe('BlogPost voice player', () => {
  it('renders an audio player when the post has a voice file', async () => {
    api.getBlogPost.mockResolvedValue({
      slug: 'voice-fc-27',
      titleFa: 'توضیح قیمت FC 27',
      bodyFa: '<p>متن وویس</p>',
      sourceUrl: 'https://coremega.ir/original/voice-fc-27',
      publishedAt: '2026-09-24T00:00:00Z',
      voiceUrl: '/media/voice/note.mp3',
    });
    renderPost('voice-fc-27');
    await waitFor(() => {
      expect(screen.getByTestId('blog-voice')).toBeInTheDocument();
    });
    const audio = screen.getByTestId('blog-voice').querySelector('audio');
    expect(audio).toBeTruthy();
    expect(audio.getAttribute('src')).toContain('/media/voice/note.mp3');
  });
});
