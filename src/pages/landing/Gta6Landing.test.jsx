import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

vi.mock('../../services/api', () => ({
  api: {
    getGame: vi.fn(async () => ({ bestOffer: null, offers: [] })),
  },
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
  it('scrolls to the preorder heading from the home pre-sale hash', () => {
    const spy = vi.spyOn(HTMLElement.prototype, 'scrollIntoView').mockImplementation(() => {});
    renderLanding('/landing/gta6#gta6-preorder-heading');
    expect(spy).toHaveBeenCalled();
    expect(spy.mock.contexts[0]?.id || spy.mock.instances[0]?.id).toBe(
      'gta6-preorder-heading',
    );
    spy.mockRestore();
  });

  it('covers Persian and English GTA 6 intents with price CTA', () => {
    renderLanding();

    expect(
      screen.getByRole('heading', { level: 1, name: 'خوش آمدید به جی‌تی‌ای ۶' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/بازیِ تمام‌کردن نبود/)).toBeInTheDocument();
    expect(screen.getByText(/شب را تا صبح می‌گذراندی/)).toBeInTheDocument();
    expect(screen.getByText(/با آزادی‌ات چه کار می‌کنی/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مقایسه قیمت' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(screen.getByRole('link', { name: 'تریلر لانچ' })).toHaveAttribute(
      'href',
      '#gta6-gameplay-heading',
    );
    expect(screen.getByRole('link', { name: 'سوالات متداول' })).toHaveAttribute(
      'href',
      '#gta6-faq-heading',
    );
    const platforms = screen.getByLabelText('پلتفرم لانچ');
    expect(platforms).toHaveTextContent('PlayStation 5');
    expect(platforms).toHaveTextContent('Xbox Series X|S');
    expect(platforms).toHaveTextContent('GTA 6 / GTA VI');
    expect(screen.queryByRole('link', { name: 'فروشگاه رسمی Rockstar' })).toBeNull();
    expect(screen.queryByRole('navigation', { name: 'پرش به بخش‌ها' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'گیم‌پلی' })).toBeNull();
    expect(screen.queryByText(/Vintage Vice City Pack · پیش‌لود/)).toBeNull();
    expect(screen.queryByRole('link', { name: 'اسکرین‌شات' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'سیستم‌ها' })).toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: 'جزئیات بازی' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'تریلر' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Trailer 1/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=QdBZY2fkU-0',
    );
    expect(screen.getByRole('link', { name: /Trailer 2/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=VQRLujxTm3c',
    );
    expect(screen.getByRole('link', { name: /Launch Trailer/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=rz1B4B2yBZY',
    );
    expect(screen.getByRole('link', { name: /Extended Look/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=tJbzMqJGH4k',
    );
    expect(screen.getByText(/این دو تا باید به هم تکیه کنن/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'تریلر لانچ' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'اسکرین‌شات' })).toBeNull();
    expect(screen.queryByRole('heading', { level: 2, name: 'سیستم‌های GTA VI' })).toBeNull();
    expect(screen.getByText(/پیش‌لود از ۱۰ نوامبر ۲۰۲۶/)).toBeInTheDocument();
    expect(screen.getAllByText(/GTA 6/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GTA VI/).length).toBeGreaterThan(0);
    expect(
      screen.getAllByRole('link', { name: 'نقد و بررسی جی‌تی‌ای ۶' })[0],
    ).toHaveAttribute('href', '/blog/khabar-gta-6-gameplay-netflix');
    expect(screen.queryByRole('link', { name: /خواندن خبر/ })).toBeNull();
    expect(screen.queryByRole('link', { name: /یوتیوب GTA 6؛ ۴:۳۰ بامداد ایران/ })).toBeNull();
    expect(screen.queryByRole('link', { name: /خبر خواب و وزن/ })).toBeNull();
    expect(screen.queryByText(/پس‌فردا/)).toBeNull();
    expect(screen.getByRole('link', { name: /خبر ارتش/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-merkhasi-artesh-amerika',
    );
    expect(screen.getByRole('link', { name: /لیست فعالیت/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-faaliat-janebi',
    );
    expect(screen.getByRole('link', { name: /خبر اسلحه و مردم/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-اسلحه-npc',
    );
    expect(screen.getByRole('link', { name: /خبر ساعت لانچ/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
    );
    expect(screen.getByRole('link', { name: /خبر پوستر فروشگاه/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-پوستر-فروشگاه',
    );
    expect(screen.getByRole('link', { name: /لیست آهنگ‌ها/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-آلبوم-the-album',
    );
    expect(screen.getByRole('link', { name: /خبر تابلوی میامی/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-تابلو-vice-city-میامی',
    );
    expect(screen.getByRole('link', { name: /خبر Heat/ })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-heat-پلیس',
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
    expect(screen.getByRole('link', { name: /لیست فعالیت/ })).toHaveAttribute(
      'href',
      '/blog/khabar-gta-6-faaliat-janebi',
    );
    expect(screen.getByText('روز لانچ GTA Online هم هست؟')).toBeInTheDocument();
    expect(screen.getByText('GTA 6 شصت فریمه؟')).toBeInTheDocument();
    expect(screen.getByText('اسلحه از هوا درمیاد؟')).toBeInTheDocument();
    expect(screen.getByTestId('seo')).toHaveAttribute(
      'data-title',
      'انتشار جی‌تی‌ای ۶ | نقد و بررسی و پیش‌فروش GTA 6',
    );
    expect(screen.getByTestId('seo')).toHaveAttribute('data-path', '/landing/gta6');
    expect(screen.getByTestId('seo').getAttribute('data-description')).toMatch(
      /انتشار ۱۹ نوامبر ۲۰۲۶.*قیمت اکانت/,
    );
    expect(
      screen.getByRole('heading', { level: 2, name: 'جی‌تی‌ای ۶ کی منتشر می‌شه؟' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'پیش‌فروش GTA 6 و پاداش Rockstar' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'لوسیا در جی‌تی‌ای ۶' }),
    ).toBeInTheDocument();
    expect(screen.getByText('پیش‌فروش GTA 6 شروع شده؟')).toBeInTheDocument();
    expect(screen.getByText('وسط تعقیب می‌شه Lucia و Jason رو عوض کرد؟')).toBeInTheDocument();
    expect(screen.getByText('دیسک فیزیکی داره؟')).toBeInTheDocument();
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
      screen.getByRole('heading', { level: 2, name: 'نسخه PC همزمان نمیاد' }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/لینک دانلود|رایگان بگیر/)).toBeNull();
    expect(screen.queryByText(/About Game|Pricing|Ranking/)).toBeNull();
  });

  it('opens the official launch trailer on YouTube behind a local poster', () => {
    renderLanding();
    expect(screen.getByRole('heading', { level: 2, name: 'تریلر لانچ' })).toBeInTheDocument();
    const poster = screen.getByTestId('gta6-vod');
    expect(poster).toHaveAttribute('href', 'https://www.youtube.com/watch?v=rz1B4B2yBZY');
    expect(poster.querySelector('img')).toHaveAttribute(
      'src',
      '/blog-media/gta6-launch-trailer-poster.webp',
    );
    expect(poster.querySelector('.gta6-vod-play')).toBeTruthy();
    expect(poster.querySelector('iframe')).toBeNull();
    expect(
      screen.getByRole('link', { name: 'تماشای تریلر لانچ GTA 6 روی یوتیوب' }),
    ).toBe(poster);
    expect(screen.getByRole('link', { name: 'خبر جزئیات Edge' })).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    );
    expect(screen.getByRole('link', { name: 'صفحهٔ رسمی راکستار' })).toHaveAttribute(
      'href',
      'https://www.rockstargames.com/VI/launch-trailer',
    );
    const officialSite = screen.getAllByRole('link', { name: 'rockstargames.com/VI' });
    expect(officialSite.length).toBeGreaterThan(0);
    for (const link of officialSite) {
      expect(link).toHaveAttribute('href', 'https://www.rockstargames.com/VI');
    }
    expect(screen.queryByText(/Online Multiplayer/)).toBeNull();
    expect(screen.queryByTestId('gta6-features')).toBeNull();
    expect(screen.queryByTestId('gta6-shots')).toBeNull();
  });

  it('keeps 16:9 VOD styles without leftover system-card CSS', () => {
    const css = readFileSync(join(process.cwd(), 'src/pages/landing/Gta6Landing.css'), 'utf8');
    expect(css).toContain('aspect-ratio: 16 / 9');
    expect(css).toContain('.gta6-vod-play');
    expect(css).not.toContain('.gta6-vod iframe');
    expect(css).not.toContain('.gta6-feat-grid');
    expect(css).not.toContain('.gta6-shots');
    expect(css).not.toContain("[data-tone='magenta']");
  });

  it('lays out hero art, countdown, VOD, and weapons news', () => {
    renderLanding();
    expect(screen.getByText(/محدودیت سنی داره و روی یوتیوب باز می‌شه/)).toBeInTheDocument();
    expect(screen.getByTestId('gta6-guide-countdown')).toBeInTheDocument();
    expect(screen.getByTestId('gta6-countdown')).toBeInTheDocument();
    expect(screen.getAllByText('۱۹ نوامبر ۲۰۲۶').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('img', { name: 'بنر جی‌تی‌ای ۶ — وایس سیتی و لوگو GTA VI' }),
    ).toHaveAttribute('src', '/banners/gta-6.webp');
    expect(screen.getByTestId('gta6-vod').querySelector('iframe')).toBeNull();
    expect(screen.getByTestId('gta6-vod')).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=rz1B4B2yBZY',
    );
    expect(
      screen.getByRole('img', { name: 'لوسیا و Jason داخل ماشین زرد در Vice City' }),
    ).toHaveAttribute('src', '/banners/gta6-lucia-jason-car.webp');
    expect(screen.queryByText(/نگاه تمدیدشده نت‌فلیکس — تصویر جلد خبر/)).toBeNull();
    expect(
      screen.getByRole('heading', { level: 2, name: 'خبر داغ' }),
    ).toBeInTheDocument();
  });

  it('collapses FAQ answers into accordion boxes', async () => {
    const user = userEvent.setup();
    renderLanding();
    const boxes = [...screen.getByTestId('gta6-faq').querySelectorAll('details')];
    expect(boxes).toHaveLength(12);
    expect(boxes.every((el) => !el.open)).toBe(true);
    await user.click(boxes[1].querySelector('summary'));
    expect(boxes[1]).toHaveAttribute('open');
    expect(boxes[0]).not.toHaveAttribute('open');
  });

  it('writes FAQ questions and answers in spoken editorial voice', () => {
    renderLanding();
    const faq = screen.getByTestId('gta6-faq');
    expect(faq.textContent).not.toMatch(
      /طبق اعلام|می‌باشد|می‌توانید|خاطرنشان|شایان ذکر|مبنای خرید نگذار/,
    );
    expect(faq.textContent).toMatch(/می‌شه|می‌کنه|اگه|دیگه|خلاصه/);
    expect(faq.textContent).toContain('Rockstar');
    expect(faq.textContent).toContain('GTA 6');
    expect(faq.querySelectorAll('summary')).toHaveLength(12);
    expect(screen.getByText('کورمگا اکانت GTA 6 می‌فروشه؟')).toBeInTheDocument();
    expect(screen.getByText('قبل خرید اکانت قانونی چی رو چک کنم؟')).toBeInTheDocument();
    const yesNoQs = [
      'روز لانچ GTA Online هم هست؟',
      'GTA 6 شصت فریمه؟',
      'پیش‌فروش GTA 6 شروع شده؟',
      'دیسک فیزیکی داره؟',
      'اسلحه از هوا درمیاد؟',
      'وسط تعقیب می‌شه Lucia و Jason رو عوض کرد؟',
      'کورمگا اکانت GTA 6 می‌فروشه؟',
    ];
    for (const q of yesNoQs) {
      const box = [...faq.querySelectorAll('details')].find(
        (el) => el.querySelector('summary')?.textContent === q,
      );
      expect(box?.querySelector('p')?.textContent, q).toMatch(/^(آره|خیر)؛/);
    }
    expect(
      screen.getByText(
        /خیر؛ Nelson به TGG گفته اسلحه از جیب نامرئی درنمیاد و مردم به سلاح دیده واکنش می‌دن/,
      ),
    ).toBeInTheDocument();
  });

  it('rewrites remaining page copy in spoken editorial voice', () => {
    const src = readFileSync(join(process.cwd(), 'src/pages/landing/Gta6Landing.jsx'), 'utf8');
    const remaining = src
      .replace(/const FAQ = \[[\s\S]*?\n\];/, '')
      .replace(/<p className="gta6-hero-lead">[\s\S]*?<\/p>/, '');
    expect(remaining).not.toMatch(
      /می‌توانید|می‌باشد|طبق اعلام|بخوانید|فیلتر کنید|تمام کنید|می‌شود|نمی‌آید|تأیید کرده‌اند/,
    );
    renderLanding();
    expect(screen.getByText(/کورمگا فروش آگهی نیست/)).toBeInTheDocument();
    expect(screen.getByText(/یه یگان تو Fort Stewart/)).toBeInTheDocument();
    expect(screen.getByText(/صفحه قیمت رو بوکمارک کن/)).toBeInTheDocument();
  });

  it('redirects legacy /guides/gta-6 aliases onto /landing/gta6', () => {
    for (const from of ['/guides/gta-6', '/guides/gta6', '/guides/gta-vi']) {
      const { unmount } = renderLanding(from);
      expect(
        screen.getByRole('heading', { level: 1, name: 'خوش آمدید به جی‌تی‌ای ۶' }),
      ).toBeInTheDocument();
      unmount();
    }
  });
});
