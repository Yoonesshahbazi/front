import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RelatedBlogLinks from './RelatedBlogLinks';

vi.mock('../services/api', () => ({
  api: {
    getBlogPosts: vi.fn().mockResolvedValue({ results: [] }),
  },
}));

describe('RelatedBlogLinks', () => {
  it('falls back to GTA 6 release hub and switch news when the API is empty', async () => {
    render(
      <MemoryRouter>
        <RelatedBlogLinks game={{ id: 'ps-gta6', title: 'GTA 6' }} />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('link', { name: 'انتشار جی‌تی‌ای ۶ / GTA 6' }),
    ).toHaveAttribute('href', '/landing/gta6');
    expect(
      screen.getByRole('link', { name: 'تعویض Lucia و Jason در GTA 6' }),
    ).toHaveAttribute('href', '/blog/khabar-gta-6-taaviz-lucia-jason');
    expect(
      screen.getByRole('link', {
        name: 'نقد و بررسی جی‌تی‌ای ۶',
      }),
    ).toHaveAttribute('href', '/blog/khabar-gta-6-gameplay-netflix');
    expect(
      screen.getByRole('link', {
        name: 'نگاه تمدیدشده GTA 6؛ یوتیوب ۴:۳۰ بامداد ایران',
      }),
    ).toHaveAttribute('href', '/blog/khabar-gta-6-netflix-saat-iran');
    expect(
      screen.getByRole('link', { name: 'فعالیت‌های جانبی GTA 6' }),
    ).toHaveAttribute('href', '/blog/khabar-gta-6-faaliat-janebi');
    expect(
      screen.getByRole('link', { name: 'خواب و وزن لوسیا و جیسون' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن');
  });

  it('falls back to Dawnwalker cluster with the price page as hub via blogs', async () => {
    render(
      <MemoryRouter>
        <RelatedBlogLinks
          game={{ id: 'ps-the-blood-of-dawnwalker', title: 'Dawnwalker' }}
        />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole('link', { name: 'نقد گیمرانه Dawnwalker' }),
    ).toHaveAttribute('href', '/blog/barrasi-the-blood-of-dawnwalker');
    expect(
      screen.getByRole('link', { name: 'باس‌های دادگاه Dawnwalker' }),
    ).toHaveAttribute('href', '/blog/khabar-dawnwalker-boss-dadgah');
    expect(
      screen.getByRole('link', { name: 'احکام Infamy دادگاه' }),
    ).toHaveAttribute('href', '/blog/khabar-dawnwalker-infamy-ahkam');
  });

  it('shows pillar guide link from API when provided', async () => {
    render(
      <MemoryRouter>
        <RelatedBlogLinks
          game={{
            id: 'ps-battlefield-6',
            title: 'Battlefield 6',
            titleFa: 'بتلفیلد ۶',
            storyPillarSlug: 'gheymat-account-battlefield-6',
          }}
        />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('link', { name: 'راهنمای خرید و جزئیات بتلفیلد ۶' }),
    ).toHaveAttribute('href', '/blog/gheymat-account-battlefield-6');
  });
});
