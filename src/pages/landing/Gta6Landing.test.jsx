import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Navigate, Route, Routes } from 'react-router-dom';
import Gta6Landing, { GTA6_LANDING_PATH } from './Gta6Landing';

vi.mock('../../components/Seo', () => ({
  default: ({ title, description, image, path }) => (
    <div
      data-testid="seo"
      data-title={title}
      data-description={description}
      data-image={image}
      data-path={path}
    />
  ),
}));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));
vi.mock('../../components/Gta6Countdown', () => ({
  default: () => <div data-testid="gta6-countdown">countdown</div>,
}));
vi.mock('../../components/SolarIconAll', () => ({
  default: () => <span data-testid="feat-icon" />,
}));

function renderLanding(entry = GTA6_LANDING_PATH) {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/landing/gta6" element={<Gta6Landing />} />
        <Route path="/guides/gta-6" element={<Navigate to="/landing/gta6" replace />} />
        <Route path="/guides/gta6" element={<Navigate to="/landing/gta6" replace />} />
        <Route path="/guides/gta-vi" element={<Navigate to="/landing/gta6" replace />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('GTA 6 landing', () => {
  it('covers Persian and English GTA 6 intents with price CTA', () => {
    renderLanding();

    expect(
      screen.getByRole('heading', { level: 1, name: /جی‌تی‌ای ۶.*GTA 6.*GTA VI/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مقایسه قیمت' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(screen.getByRole('link', { name: 'درباره بازی' })).toHaveAttribute(
      'href',
      '#gta6-features-heading',
    );
    expect(screen.getAllByRole('link', { name: 'فروشگاه رسمی Rockstar' })[0]).toHaveAttribute(
      'href',
      'https://store.rockstargames.com/game/buy-gta-vi',
    );
    expect(screen.getByRole('navigation', { name: 'پرش به بخش‌ها' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'جزئیات بازی' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'تریلر' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'اسکرین‌شات' })).toBeInTheDocument();
    expect(screen.getByText(/پیش‌لود ۱۲ نوامبر ۲۰۲۶/)).toBeInTheDocument();
    expect(screen.getAllByText(/GTA 6/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GTA VI/).length).toBeGreaterThan(0);
    expect(
      screen.getAllByRole('link', { name: 'نقد و بررسی جی‌تی‌ای ۶' })[0],
    ).toHaveAttribute('href', '/blog/khabar-gta-6-gameplay-netflix');
    expect(screen.getByRole('link', { name: /خواندن خبر/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-netflix-pasfarda',
    );
    expect(screen.getByRole('link', { name: /یوتیوب GTA 6؛ ۴:۳۰ بامداد ایران/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-netflix-saat-iran',
    );
    expect(screen.getByRole('link', { name: /خبر ارتش/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-merkhasi-artesh-amerika',
    );
    expect(screen.getByRole('link', { name: /لیست فعالیت/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-faaliat-janebi',
    );
    expect(screen.getByRole('link', { name: /خبر خواب و وزن/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن',
    );
    expect(screen.getByRole('link', { name: /خبر اسلحه و مردم/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-اسلحه-npc',
    );
    const switchLinks = screen.getAllByRole('link', { name: /خبر تعویض/ });
    expect(switchLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of switchLinks) {
      expect(link).toHaveAttribute('href', '/blog/khabar-gta-6-taaviz-lucia-jason');
    }
    const reviewLinks = screen.getAllByRole('link', { name: /نقد و بررسی جی‌تی‌ای ۶/ });
    expect(reviewLinks.length).toBeGreaterThan(0);
    for (const link of reviewLinks) {
      expect(link).toHaveAttribute('href', '/blog/khabar-gta-6-gameplay-netflix');
    }
    const sideLinks = screen.getAllByRole('link', { name: 'فعالیت‌های جانبی GTA 6' });
    expect(sideLinks.length).toBeGreaterThan(0);
    for (const link of sideLinks) {
      expect(link).toHaveAttribute('href', '/blog/khabar-gta-6-faaliat-janebi');
    }
    expect(screen.getByText('نقد و بررسی جی‌تی‌ای ۶ از کجا بخوانم؟')).toBeInTheDocument();
    expect(screen.getByText('فعالیت‌های جانبی GTA 6 کدام‌اند؟')).toBeInTheDocument();
    expect(screen.getByTestId('seo')).toHaveAttribute(
      'data-title',
      'انتشار جی‌تی‌ای ۶ | نقد و بررسی و پیش‌فروش GTA 6',
    );
    expect(screen.getByTestId('seo')).toHaveAttribute('data-path', '/landing/gta6');
    expect(screen.getByTestId('seo').getAttribute('data-description')).toMatch(
      /انتشار ۱۹ نوامبر ۲۰۲۶.*قیمت اکانت/,
    );
    expect(
      screen.getByRole('heading', { level: 2, name: 'انتشار جی‌تی‌ای ۶ کی است؟' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'پیش‌فروش GTA 6 و پاداش راکستار' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'لوسیا در جی‌تی‌ای ۶' }),
    ).toBeInTheDocument();
    expect(screen.getByText('پیش فروش GTA 6 شروع شده؟')).toBeInTheDocument();
    expect(screen.getByText('لوسیا در جی‌تی‌ای ۶ کیست؟')).toBeInTheDocument();
    expect(screen.getByText('GTA 6 و GTA VI و جی تی ای 6 یکی هستند؟')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'مسیر خرید قانونی GTA 6 در ایران' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مقایسه قیمت فروشگاه‌ها' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(screen.getByRole('heading', { level: 2, name: 'نسخه استاندارد یا Ultimate؟' })).toBeInTheDocument();
    expect(screen.getByText('۷۹.۹۹ دلار')).toBeInTheDocument();
    expect(screen.getByText('۹۹.۹۹ دلار')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'نسخه PC همزمان منتشر نمی‌شود' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/لینک دانلود|رایگان بگیر/)).toBeNull();
    expect(screen.queryByText(/About Game|Pricing|Ranking/)).toBeNull();
  });

  it('renders eight official-system feature cards', () => {
    renderLanding();
    expect(screen.getByRole('heading', { level: 2, name: 'سیستم‌های GTA VI' })).toBeInTheDocument();
    const grid = screen.getByTestId('gta6-features');
    expect(grid.querySelectorAll('.gta6-feat-card')).toHaveLength(8);
    expect(grid.querySelectorAll('[data-tone]')).toHaveLength(0);
    expect(screen.getByRole('heading', { name: 'جفت لوسیا و جیسون' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'تعامل با دنیا' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Wanted شش‌ستاره' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'دزدی ماشین با Waink' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Combat و Focus' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Criminal Profile' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'فعالیت‌های فرعی' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Vice City زنده' })).toBeInTheDocument();
    expect(screen.queryByText(/Online Multiplayer/)).toBeNull();
  });

  it('paints every system card with the Coremega orange accent', () => {
    const css = readFileSync(join(process.cwd(), 'src/pages/landing/Gta6Landing.css'), 'utf8');
    expect(css).toContain('--feat: var(--accent);');
    expect(css).not.toContain("[data-tone='magenta']");
    expect(css).not.toContain("[data-tone='lime']");
    expect(css).not.toContain("[data-tone='cyan']");
    expect(css).not.toContain("[data-tone='violet']");
  });

  it('lays out hero art, countdown, and image slots', () => {
    renderLanding();
    expect(
      screen.getByText(/فریم‌های رسمی نگاه تمدیدشده، از خود گیم‌پلی/),
    ).toBeInTheDocument();
    expect(screen.getByTestId('gta6-guide-countdown')).toBeInTheDocument();
    expect(screen.getByTestId('gta6-countdown')).toBeInTheDocument();
    expect(screen.getAllByText('۱۹ نوامبر ۲۰۲۶').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('img', { name: 'بنر جی‌تی‌ای ۶ — وایس سیتی و لوگو GTA VI' }),
    ).toHaveAttribute('src', '/banners/gta-6.webp');
    const shots = [...screen.getByTestId('gta6-shots').querySelectorAll('img')];
    expect(shots).toHaveLength(4);
    expect(shots.map((img) => img.getAttribute('src'))).toEqual([
      '/blog-media/gta6-side-parachute.webp',
      '/blog-media/gta6-side-basketball.webp',
      '/blog-media/gta6-side-gym.webp',
      '/blog-media/gta6-side-airboat.webp',
    ]);
    expect(shots.every((img) => img.getAttribute('src').includes('gta6-side-'))).toBe(true);
    expect(shots.some((img) => (img.getAttribute('src') || '').includes('netflix'))).toBe(
      false,
    );
    expect(shots.some((img) => img.getAttribute('src') === '/banners/gta-6.webp')).toBe(false);
    expect(
      screen.getByRole('heading', { level: 2, name: 'خبر داغ' }),
    ).toBeInTheDocument();
  });

  it('redirects legacy /guides/gta-6 aliases onto /landing/gta6', () => {
    for (const from of ['/guides/gta-6', '/guides/gta6', '/guides/gta-vi']) {
      const { unmount } = renderLanding(from);
      expect(
        screen.getByRole('heading', { level: 1, name: /جی‌تی‌ای ۶.*GTA 6.*GTA VI/ }),
      ).toBeInTheDocument();
      unmount();
    }
  });
});
