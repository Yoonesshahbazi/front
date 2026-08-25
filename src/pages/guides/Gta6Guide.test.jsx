import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Gta6Guide from './Gta6Guide';

vi.mock('../../components/Seo', () => ({
  default: ({ title, image }) => (
    <div data-testid="seo" data-title={title} data-image={image} />
  ),
}));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));
vi.mock('../../components/Gta6Countdown', () => ({
  default: () => <div data-testid="gta6-countdown">countdown</div>,
}));

describe('Gta6Guide landing', () => {
  it('covers Persian and English GTA 6 intents with price CTA', () => {
    render(
      <MemoryRouter>
        <Gta6Guide />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /جی‌تی‌ای ۶.*GTA 6.*GTA VI/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'قیمت اکانت GTA 6' }),
    ).toHaveAttribute('href', '/game/ps-gta6');
    expect(screen.getAllByText(/GTA 6/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GTA VI/).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /خواندن خبر/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-netflix-pasfarda',
    );
    expect(screen.getByRole('link', { name: /خبر نت‌فلیکس/ })).toHaveAttribute(
      'href',
      '/blog/gta-6-netflix-extended-look-27-mordad',
    );
    expect(
      screen.getByRole('link', { name: 'مقاله نگاه تمدیدشده' }),
    ).toHaveAttribute('href', '/blog/gta-6-netflix-extended-look-27-mordad');
    expect(screen.getByTestId('seo')).toHaveAttribute(
      'data-image',
      '/banners/gta-6.webp',
    );
    expect(
      screen.getByRole('heading', { level: 2, name: 'مسیر خرید قانونی GTA 6 در ایران' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مقایسه قیمت فروشگاه‌ها' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(screen.queryByText(/نقطهٔ شروع Coremega/)).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'نسخه استاندارد یا Ultimate؟' })).toBeInTheDocument();
    expect(screen.getByText('۷۹.۹۹ دلار')).toBeInTheDocument();
    expect(screen.getByText('۹۹.۹۹ دلار')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'نسخه PC همزمان منتشر نمی‌شود' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'تریلر و نگاه تمدیدشده نت‌فلیکس' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/۲۷ اوت، ۲۲:۳۰/)).toBeInTheDocument();
    expect(screen.getByText(/جی تی ای 6، GTA 6 و GTA VI/)).toBeInTheDocument();
    expect(screen.queryByText(/اگر اعلام شد/)).toBeNull();
    expect(screen.queryByText(/لینک دانلود|رایگان بگیر/)).toBeNull();
    expect(screen.queryByText(/وقتی آفرها فعال شوند/)).toBeNull();
    expect(screen.queryByText(/وقتی آفر اکانت قانونی آمد/)).toBeNull();
  });

  it('lays out hero art, countdown, and image slots', () => {
    render(
      <MemoryRouter>
        <Gta6Guide />
      </MemoryRouter>,
    );

    expect(screen.getByTestId('gta6-guide-countdown')).toBeInTheDocument();
    expect(screen.getByTestId('gta6-countdown')).toBeInTheDocument();
    expect(screen.getAllByText('۱۹ نوامبر ۲۰۲۶').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('img', { name: 'بنر جی‌تی‌ای ۶ — وایس سیتی و لوگو GTA VI' }),
    ).toHaveAttribute('src', '/banners/gta-6.webp');
    expect(
      screen.getByRole('img', { name: 'کاور خبر لیک سایبرلیک و GTA 6' }),
    ).toHaveAttribute('src', '/blog-media/gta6-cyberleek-cover.jpg');
    expect(
      screen.getByRole('heading', { level: 2, name: 'خبر داغ' }),
    ).toBeInTheDocument();
  });
});
