import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Blog from './Blog';

vi.mock('../services/api', () => ({
  api: {
    getBlogPosts: vi.fn(),
  },
}));

vi.mock('react-helmet-async', () => ({
  Helmet: ({ children }) => <>{children}</>,
}));

/** Default: reveal news immediately so existing assertions stay sync. */
vi.mock('../utils/deferUntilIdle', () => ({
  deferUntilIdle: vi.fn((fn) => {
    fn();
    return () => {};
  }),
}));

import { api } from '../services/api';
import { deferUntilIdle } from '../utils/deferUntilIdle';

describe('Blog page', () => {
  beforeEach(() => {
    api.getBlogPosts.mockReset();
    deferUntilIdle.mockImplementation((fn) => {
      fn();
      return () => {};
    });
  });

  it('uses the same solid black canvas as game detail', () => {
    api.getBlogPosts.mockImplementation(() => new Promise(() => {}));
    render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );
    expect(document.body).toHaveClass('page-bg-black');
    expect(document.documentElement).toHaveClass('page-bg-black');
  });

  it('paints the FC 27 LCP guide before the posts API returns', () => {
    api.getBlogPosts.mockImplementation(() => new Promise(() => {}));
    const { container } = render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );
    const card = container.querySelector(
      'a.blog-guide-card[href="/blog/gheymat-account-fc-27"]',
    );
    const img = card?.querySelector('img');
    const mediaHidden = card
      ?.querySelector('.blog-guide-card-media')
      ?.getAttribute('aria-hidden');
    const newsPending = container.querySelector('[data-testid="blog-index-skeleton"]');
    expect(card).toBeTruthy();
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img.getAttribute('src')).toContain('ps-ea-fc-27-v2-400.webp');
    expect(mediaHidden).toBeNull();
    expect(newsPending).toBeTruthy();
    expect(newsPending.className).toContain('blog-news-pending');
    expect(container.querySelector('.blog-hero')).toBeNull();
    expect(container.querySelector('.skel-shimmer')).toBeNull();
    expect(container.querySelector('.blog-page-loading')).toBeNull();
    expect(screen.queryByText('در حال بارگذاری...')).toBeNull();
  });

  it('holds the news hero until idle so the guide keeps LCP', async () => {
    let releaseNews;
    deferUntilIdle.mockImplementation((fn) => {
      releaseNews = fn;
      return () => {};
    });
    api.getBlogPosts.mockResolvedValue({
      results: [
        {
          slug: 'gheymat-account-fc-27',
          titleFa: 'راهنمای FC 27',
          excerptFa: 'ظرفیت',
          sourceUrl: 'https://coremega.ir/original/gheymat-account-fc-27',
          coverImage: '/covers/ps-ea-fc-27.jpg',
          publishedAt: '2026-07-01T00:00:00Z',
        },
        {
          slug: 'news-1',
          title: 'News',
          titleFa: 'خبر مهم',
          excerpt: 'y',
          excerptFa: 'ی',
          sourceUrl: 'https://example.com/news',
          coverImage: '/media/blog/cover-news.webp',
          publishedAt: '2026-08-01T00:00:00Z',
        },
      ],
      next: null,
      count: 2,
    });

    const { container } = render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );

    await waitFor(() => expect(api.getBlogPosts).toHaveBeenCalled());
    await waitFor(() => expect(typeof releaseNews).toBe('function'));
    expect(container.querySelector('.blog-hero')).toBeNull();
    expect(container.querySelector('[data-testid="blog-index-skeleton"]')).toBeTruthy();

    releaseNews();
    await screen.findByRole('heading', { name: 'اخبار بازی' });
    expect(container.querySelector('.blog-hero')).toBeTruthy();
    expect(screen.getByText('خبر مهم')).toBeTruthy();
  });

  it('requests a smaller first page and prioritizes the first guide cover', async () => {
    api.getBlogPosts.mockResolvedValue({
      results: [
        {
          slug: 'gheymat-account-black-ops-7',
          title: 'COD guide',
          titleFa: 'راهنمای COD',
          excerpt: 'x',
          excerptFa: 'x',
          sourceUrl: 'https://coremega.ir/original/gheymat-account-black-ops-7',
          coverImage: '/media/covers/ps-call-of-duty-black-ops-7.webp',
          publishedAt: '2026-08-01T00:00:00Z',
        },
        {
          slug: 'news-1',
          title: 'News',
          titleFa: 'خبر',
          excerpt: 'y',
          excerptFa: 'ی',
          sourceUrl: 'https://example.com/news',
          coverImage: '/media/blog/cover-news.webp',
          publishedAt: '2026-08-01T00:00:00Z',
        },
      ],
      next: null,
      count: 2,
    });

    const { container } = render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(api.getBlogPosts).toHaveBeenCalledWith({ page: 1, pageSize: 36 });
    });
    await screen.findByRole('heading', { name: 'بلاگ' });

    const guideImg = container.querySelector(
      '.blog-guide-card-media img.blog-cover-img',
    );
    expect(guideImg).toHaveAttribute('loading', 'eager');
    expect(guideImg).toHaveAttribute('fetchpriority', 'high');
    expect(guideImg.getAttribute('src')).toContain('-400.webp');
  });

  it('shows writer originals in news, not the buying-guide belt', async () => {
    api.getBlogPosts.mockResolvedValue({
      results: [
        {
          slug: 'god-of-war',
          titleFa: 'خالق GOD OF WAR دیگر دیسک نداریم',
          excerptFa: 'تست نویسنده',
          sourceUrl: 'https://coremega.ir/original/god-of-war',
          coverImage: '',
          voiceUrl: '/media/voice/note.mp3',
          publishedAt: '2026-08-05T06:34:54Z',
        },
        {
          slug: 'gheymat-account-fc-27',
          titleFa: 'راهنمای FC 27',
          excerptFa: 'ظرفیت',
          sourceUrl: 'https://coremega.ir/original/gheymat-account-fc-27',
          coverImage: '/covers/ps-ea-fc-27.jpg',
          publishedAt: '2026-07-01T00:00:00Z',
        },
      ],
      next: null,
      count: 2,
    });

    const { container } = render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );

    await screen.findByRole('heading', { name: 'اخبار بازی' });
    expect(screen.getByText(/خالق GOD OF WAR/)).toBeTruthy();
    expect(screen.getByText('وویس')).toBeTruthy();
    expect(container.querySelector('.blog-hero')).toBeTruthy();
    expect(
      container.querySelector('a.blog-guide-card[href="/blog/god-of-war"]'),
    ).toBeNull();
    expect(
      container.querySelector('a.blog-guide-card[href="/blog/gheymat-account-fc-27"]'),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'خرید اکانت PS5' })).toHaveClass(
      'guide-quick-card',
    );
    expect(screen.getByRole('link', { name: 'فیفا ۲۷' })).toHaveClass(
      'guide-quick-card',
    );
    expect(screen.getByRole('link', { name: 'اکانت قانونی چیست؟' })).toHaveClass(
      'guide-quick-text',
    );
  });

  it('shows GTA 6 gameplay breakdown in news hero, not buying guides', async () => {
    api.getBlogPosts.mockResolvedValue({
      results: [
        {
          slug: 'nba-2k27-story-a61e725f',
          titleFa: 'NBA 2K27',
          excerptFa: 'خبر جدیدتر',
          sourceUrl: 'https://example.com/nba',
          coverImage: '/media/blog/nba.webp',
          publishedAt: '2026-08-24T08:00:00Z',
        },
        {
          slug: 'khabar-gta-6-gameplay-netflix',
          titleFa: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6',
          excerptFa: 'نگاه تمدیدشده رسمی',
          sourceUrl: 'https://coremega.ir/original/khabar-gta-6-gameplay-netflix',
          coverImage: '/media/blog-media/gta6-netflix-cover.jpg',
          publishedAt: '2026-08-28T08:00:00Z',
        },
        {
          slug: 'khabar-gta-6-netflix-pasfarda',
          titleFa: 'پس‌فردا GTA 6 روی نت‌فلیکس؛ لیک کنسلش نکرد',
          excerptFa: 'نت‌فلیکس ۲۷ اوت',
          sourceUrl: 'https://coremega.ir/original/khabar-gta-6-netflix-pasfarda',
          coverImage: '/media/blog-media/gta6-netflix-cover.jpg',
          publishedAt: '2026-08-25T08:00:00Z',
        },
        {
          slug: 'khabar-gta-6-cyberleek-lik-rockstar',
          titleFa: 'سایبرلیک GTA 6 رو لیک کرد؛ راکستار دنبال اسمشه',
          excerptFa: 'لیک و تعقیب',
          sourceUrl: 'https://coremega.ir/original/khabar-gta-6-cyberleek-lik-rockstar',
          coverImage: '/blog-media/gta6-cyberleek-cover.jpg',
          publishedAt: '2026-08-23T08:00:00Z',
        },
        {
          slug: 'khabar-gta-6-merkhasi-artesh-amerika',
          titleFa: 'مرخصی جی‌تی‌ای ۶ برای سربازان ارتش آمریکا',
          excerptFa: 'Fort Stewart',
          sourceUrl: 'https://coremega.ir/original/khabar-gta-6-merkhasi-artesh-amerika',
          coverImage: '/blog-media/gta6-army-esports.webp',
          publishedAt: '2026-08-18T08:00:00Z',
        },
        {
          slug: 'gheymat-account-fc-27',
          titleFa: 'راهنمای FC 27',
          excerptFa: 'ظرفیت',
          sourceUrl: 'https://coremega.ir/original/gheymat-account-fc-27',
          coverImage: '/covers/ps-ea-fc-27.jpg',
          publishedAt: '2026-07-01T00:00:00Z',
        },
      ],
      next: null,
      count: 6,
    });

    const { container } = render(
      <MemoryRouter>
        <Blog />
      </MemoryRouter>,
    );

    await screen.findByRole('heading', { name: 'اخبار بازی' });
    const hero = container.querySelector('.blog-hero');
    expect(hero).toBeTruthy();
    expect(hero.getAttribute('href')).toBe('/blog/khabar-gta-6-gameplay-netflix');
    expect(screen.getByText(/نقد و بررسی جی‌تی‌ای ۶/)).toBeTruthy();
    expect(
      container.querySelector(
        'a.blog-guide-card[href="/blog/khabar-gta-6-gameplay-netflix"]',
      ),
    ).toBeNull();
    expect(
      container.querySelector(
        'a.blog-guide-card[href="/blog/khabar-gta-6-netflix-pasfarda"]',
      ),
    ).toBeNull();
    expect(
      container.querySelector(
        'a.blog-guide-card[href="/blog/khabar-gta-6-cyberleek-lik-rockstar"]',
      ),
    ).toBeNull();
    expect(
      container.querySelector(
        'a.blog-guide-card[href="/blog/gheymat-account-fc-27"] img',
      ).getAttribute('src'),
    ).toBe('/covers/ps-ea-fc-27-v2-400.webp');
    const heroImg = container.querySelector('.blog-hero img');
    expect(heroImg.getAttribute('src')).toBe('/banners/gta6-netflix-cover.webp');
    expect(heroImg.getAttribute('srcset')).toContain(
      '/banners/gta6-netflix-cover-800.webp 800w',
    );
  });
});
