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
    expect(
      screen.getByRole('link', { name: 'اسلحه GTA 6 و واکنش مردم' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-اسلحه-npc');
    expect(
      screen.getByRole('link', { name: 'ساعت لانچ GTA 6 دور دنیا یکی نیست' }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
    );
    expect(
      screen.getByRole('link', { name: 'لیست آهنگ GTA 6' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-آلبوم-the-album');
    expect(
      screen.getByRole('link', { name: 'پوستر GTA 6 روی دیوار فروشگاه' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-پوستر-فروشگاه');
    expect(
      screen.getByRole('link', {
        name: 'امتیاز کاربران GTA 6 در متاکریتیک ۵٫۶ شد؛ متاسکور ۹۹',
      }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6',
    );
    expect(
      screen.getByRole('link', {
        name: 'پورت جعلی PC بازی GTA 6 بدافزار بود؛ ۶۰ فریم واقعی نیست',
      }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم',
    );
    expect(
      screen.getByRole('link', {
        name: 'فروش هفته اول GTA 6 به برآورد ۵۳ میلیون نسخه رسید',
      }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-فروش-53-میلیون-هفته-اول',
    );
    expect(
      screen.getByRole('link', {
        name: 'بیلد لیک‌شده GTA 6 روی PC هنوز بازی نمی‌شود',
      }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود',
    );
    expect(
      screen.getByRole('link', {
        name: 'GTA 6 با امتیاز ۹۹ صدر جدول متاکریتیک شد',
      }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-امتیاز-99-متاکریتیک');
    expect(
      screen.getByRole('link', {
        name: 'هکر لیک ۲۰۲۲ GTA 6 در دادگاه لندن اقرار کرد',
      }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-اقرار-هکر-لیک-لندن');
    expect(
      screen.getByRole('link', {
        name: '۱۲٫۵ میلیون گیمر برای GTA 6 مرخصی می‌خواهند',
      }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-نظرسنجی-مرخصی');
    expect(
      screen.getByRole('link', { name: 'GTA 6 در کره جنوبی ممنوع نشد' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-کره-جنوبی-ممنوع-نشد');
    expect(
      screen.getByRole('link', { name: 'پوستر نقشه Leonida از ویترین لو رفت' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-پوستر-نقشه-leonida');
    expect(
      screen.getByRole('link', { name: 'برآورد یک میلیارد پیش‌فروش تأیید نشد' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-برآورد-پیش-فروش');
    expect(
      screen.getByRole('link', {
        name: 'تریلر پیش‌لود GTA 6؛ فوتیج تازه ۳۰ ثانیه‌ای',
      }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-تریلر-پیش-لود');
    expect(
      screen.getByRole('link', { name: 'پیش‌لود GTA 6 باز شد؛ حدود ۲۱۲ گیگ' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-پیش-لود-شروع-شد');
    expect(
      screen.getByRole('link', { name: 'جعبه فیزیکی GTA 6 فقط کد دانلود' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-جعبه-کد-دانلود');
    expect(
      screen.getByRole('link', { name: 'پیش‌لود ۱۲ نوامبر، قیمت و کد داخل جعبه' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه');
    expect(
      screen.getByRole('link', {
        name: 'GTA 6 روی PC نمیاد؛ استریم Xbox انحصاری نیست',
      }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-pc-استریم-انحصاری-نیست');
    expect(
      screen.getByRole('link', {
        name: 'راکستار از Jason و Lucia گفت؛ LOVE Magazine',
      }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا');
    expect(
      screen.getByRole('link', { name: 'تابلوی Vice City روی سقف میامی' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-تابلو-vice-city-میامی');
    expect(
      screen.getByRole('link', { name: 'بعد از فرار؛ پلیس ولت نمی‌کنه' }),
    ).toHaveAttribute('href', '/blog/خبر-gta-6-heat-پلیس');
  });

  it('falls back to FC 27 early-access news and buying guide', async () => {
    render(
      <MemoryRouter>
        <RelatedBlogLinks game={{ id: 'ps-ea-fc-27', title: 'EA Sports FC 27' }} />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('link', { name: 'فیفا ۲۷ / FC 27 / FIFA 27' }),
    ).toHaveAttribute('href', '/guides/fc-27');
    expect(
      screen.getByRole('link', { name: 'ارلی‌اکسس فیفا ۲۷ و رای امتیاز' }),
    ).toHaveAttribute('href', '/blog/خبر-fc-27-ارلی-اکسس-امتیاز');
    expect(
      screen.getByRole('link', { name: 'فیفا ۲۷ Lite رایگان روز لانچ' }),
    ).toHaveAttribute('href', '/blog/خبر-fc-27-lite-رایگان');
    expect(
      screen.getByRole('link', {
        name: 'FC 27 نمرهٔ ۷۵؛ منتقدها راضی، کاربرها نه',
      }),
    ).toHaveAttribute('href', '/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد');
    expect(
      screen.getByRole('link', { name: 'آپدیت v1.0.4 و فصل دوم ۲۲ اکتبر' }),
    ).toHaveAttribute('href', '/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم');
    expect(
      screen.getByRole('link', { name: 'راهنمای خرید اکانت FC 27' }),
    ).toHaveAttribute('href', '/blog/gheymat-account-fc-27');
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
    expect(
      screen.getByRole('link', { name: 'Dawnwalker زد یک میلیون' }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد',
    );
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
    expect(
      screen.getByRole('link', { name: 'مود سریع Redsec در Battlefield 6' }),
    ).toHaveAttribute(
      'href',
      '/blog/خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است',
    );
    expect(
      screen.getByRole('link', { name: 'راهنمای خرید اکانت Battlefield 6' }),
    ).toHaveAttribute('href', '/blog/gheymat-account-battlefield-6');
  });
});
