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

import { api } from '../services/api';

describe('Blog page', () => {
  beforeEach(() => {
    api.getBlogPosts.mockReset();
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
          sourceUrl: 'https://coremega.ir/original/guide-cod',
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
  });
});
