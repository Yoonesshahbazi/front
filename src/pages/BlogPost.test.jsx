import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BlogPost from './BlogPost';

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
});
