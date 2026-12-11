import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

describe('GTA 6 landing SEO crawl targets', () => {
  it('puts /game/ps-gta6 above /landing/gta6 for price-intent crawl priority', () => {
    const sitemapGen = readFileSync(join(root, 'scripts/generate-sitemap.mjs'), 'utf8');
    const sitemapXml = readFileSync(join(root, 'public/sitemap.xml'), 'utf8');
    expect(sitemapGen).toMatch(
      /path: '\/game\/ps-gta6', changefreq: 'daily', priority: '0\.98'/,
    );
    expect(sitemapGen).toMatch(
      /path: '\/landing\/gta6', changefreq: 'daily', priority: '0\.85'/,
    );
    expect(sitemapXml).toContain('https://coremega.ir/landing/gta6');
    expect(sitemapXml).toContain('https://coremega.ir/game/ps-gta6');
    expect(sitemapXml).not.toContain('https://coremega.ir/guides/gta-6');
  });

  it('prerenders indexable copy for انتشار، پیش‌فروش، لوسیا and GTA 6', () => {
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    const start = prerender.indexOf("path: '/landing/gta6'");
    const end = prerender.indexOf("path: '/blog/khabar-gta-6-gameplay-netflix'");
    const block = prerender.slice(start, end);
    expect(block).toContain("path: '/landing/gta6'");
    expect(block).toContain('انتشار جی‌تی‌ای ۶');
    expect(block).toContain('پیش‌فروش');
    expect(block).toContain('لوسیا');
    expect(block).toContain('GTA 6');
    expect(block).toContain("h2: 'جی‌تی‌ای ۶ کی منتشر می‌شه؟'");
    expect(block).not.toContain('طبق اعلام');
    expect(block).toContain("h2: 'لوسیا در جی‌تی‌ای ۶'");
    expect(block).toContain("h2: 'تریلر لانچ'");
    expect(block).not.toContain("h2: 'سیستم‌های GTA VI'");
    expect(block).not.toContain("h2: 'اسکرین‌شات'");
    expect(block).toContain('فوتیج رسمی PS5');
    expect(block).not.toContain('می‌توانید');
    expect(block).not.toContain('Coremega فروشنده نیست');
    expect(block).not.toContain('اسکرین‌شات گیم‌پلی رسمی نگاه تمدیدشده');
    expect(block).not.toContain('فریم‌های Vice City، نگاه تمدیدشده، لوسیا و جیسون');
    expect(block).toContain('/blog/khabar-gta-6-taaviz-lucia-jason');
    expect(block).toContain('/blog/khabar-gta-6-faaliat-janebi');
    expect(block).not.toContain('/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن');
    expect(block).toContain('/blog/خبر-gta-6-اسلحه-npc');
    expect(block).toContain('/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست');
    expect(block).toContain('/blog/خبر-gta-6-heat-پلیس');
    expect(block).toContain('/blog/خبر-gta-6-تابلو-vice-city-میامی');
    expect(block).toContain('/blog/خبر-gta-6-آلبوم-the-album');
    expect(block).toContain('/blog/خبر-gta-6-پوستر-فروشگاه');
    expect(block).toContain('/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه');
    expect(block).toContain('/blog/خبر-gta-6-pc-استریم-انحصاری-نیست');
    expect(block).toContain('/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا');
    expect(block).toContain('/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس');
    expect(block).toContain('/blog/khabar-gta-6-gameplay-netflix');
    expect(block).toContain('نقد و بررسی جی‌تی‌ای ۶');
    expect(block).not.toContain('/blog/khabar-gta-6-netflix-saat-iran');
    expect(block).not.toContain('/blog/khabar-gta-6-netflix-pasfarda');
    expect(block).not.toContain('۲۲:۳۰');
    expect(block).not.toContain('۴:۳۰');
    expect(block).not.toContain('noindex');
  });

  it('keeps the gameplay news slug in prerender and sitemap even if API is stale', () => {
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    const sitemap = decodeURIComponent(
      readFileSync(join(root, 'public/sitemap.xml'), 'utf8'),
    );
    const indexability = readFileSync(join(root, 'src/utils/blogIndexability.js'), 'utf8');
    expect(prerender).toContain("path: '/blog/khabar-gta-6-gameplay-netflix'");
    expect(prerender).toContain("path: '/blog/khabar-gta-6-faaliat-janebi'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-اسلحه-npc'");
    expect(prerender).toContain(
      "path: '/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست'",
    );
    expect(prerender).toContain("path: '/blog/خبر-gta-6-heat-پلیس'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-تابلو-vice-city-میامی'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-آلبوم-the-album'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-پوستر-فروشگاه'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-pc-استریم-انحصاری-نیست'");
    expect(prerender).toContain("path: '/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا'");
    expect(prerender).toContain(
      "path: '/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس'",
    );
    expect(sitemap).toContain('https://coremega.ir/blog/khabar-gta-6-gameplay-netflix');
    expect(sitemap).toContain('https://coremega.ir/blog/khabar-gta-6-faaliat-janebi');
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن',
    );
    expect(sitemap).toContain('https://coremega.ir/blog/خبر-gta-6-اسلحه-npc');
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
    );
    expect(sitemap).toContain('https://coremega.ir/blog/خبر-gta-6-heat-پلیس');
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-تابلو-vice-city-میامی',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-آلبوم-the-album',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-پوستر-فروشگاه',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-pc-استریم-انحصاری-نیست',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-تریلر-پیش-لود',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-کره-جنوبی-ممنوع-نشد',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-نظرسنجی-مرخصی',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-اقرار-هکر-لیک-لندن',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-امتیاز-99-متاکریتیک',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-برآورد-فروش-آخر-هفته',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-آپدیت-اول-کرش-wanted',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-فروش-53-میلیون-هفته-اول',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-آپدیت-سوم-ماموریت',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-آنلاین-تابستان-2027',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-ممنوعیت-عراق',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-پوستر-نقشه-leonida',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-برآورد-پیش-فروش',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-پیش-لود-شروع-شد',
    );
    expect(sitemap).toContain(
      'https://coremega.ir/blog/خبر-gta-6-جعبه-کد-دانلود',
    );
    expect(indexability).toContain("'khabar-gta-6-gameplay-netflix'");
    expect(indexability).toContain("'khabar-gta-6-faaliat-janebi'");
  });

  it('surfaces the October GTA 6 news on the landing and related links', () => {
    const landing = readFileSync(join(root, 'src/pages/landing/Gta6Landing.jsx'), 'utf8');
    const related = readFileSync(
      join(root, 'src/components/RelatedBlogLinks.jsx'),
      'utf8',
    );
    for (const slug of [
      'خبر-gta-6-ممنوعیت-عراق',
      'خبر-gta-6-آنلاین-تابستان-2027',
      'خبر-gta-6-آپدیت-سوم-ماموریت',
      'خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6',
      'خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم',
      'خبر-gta-6-فروش-53-میلیون-هفته-اول',
      'خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود',
      'خبر-gta-6-آپدیت-اول-کرش-wanted',
      'خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن',
      'خبر-gta-6-برآورد-فروش-آخر-هفته',
      'خبر-gta-6-امتیاز-99-متاکریتیک',
      'خبر-gta-6-اقرار-هکر-لیک-لندن',
      'خبر-gta-6-نظرسنجی-مرخصی',
      'خبر-gta-6-کره-جنوبی-ممنوع-نشد',
      'خبر-gta-6-پوستر-نقشه-leonida',
      'خبر-gta-6-برآورد-پیش-فروش',
      'خبر-gta-6-تریلر-پیش-لود',
      'خبر-gta-6-پیش-لود-شروع-شد',
      'خبر-gta-6-جعبه-کد-دانلود',
      'خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه',
      'خبر-gta-6-pc-استریم-انحصاری-نیست',
      'خبر-gta-6-مصاحبه-love-جیسون-لوسیا',
      'خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    ]) {
      expect(landing).toContain(`/blog/${slug}`);
    }
    for (const slug of [
      'خبر-gta-6-ممنوعیت-عراق',
      'خبر-gta-6-آنلاین-تابستان-2027',
      'خبر-gta-6-آپدیت-سوم-ماموریت',
      'خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6',
      'خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم',
      'خبر-gta-6-فروش-53-میلیون-هفته-اول',
      'خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود',
      'خبر-gta-6-آپدیت-اول-کرش-wanted',
      'خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن',
      'خبر-gta-6-برآورد-فروش-آخر-هفته',
      'خبر-gta-6-امتیاز-99-متاکریتیک',
      'خبر-gta-6-اقرار-هکر-لیک-لندن',
      'خبر-gta-6-نظرسنجی-مرخصی',
      'خبر-gta-6-کره-جنوبی-ممنوع-نشد',
      'خبر-gta-6-پوستر-نقشه-leonida',
      'خبر-gta-6-برآورد-پیش-فروش',
      'خبر-gta-6-تریلر-پیش-لود',
      'خبر-gta-6-پیش-لود-شروع-شد',
      'خبر-gta-6-جعبه-کد-دانلود',
      'خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه',
      'خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    ]) {
      expect(related).toContain(`/blog/${slug}`);
    }
  });

  it('301s /guides/gta-6 aliases to /landing/gta6', () => {
    const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'));
    for (const source of [
      '/guides/gta-6',
      '/guides/gta-6/',
      '/guides/gta6',
      '/guides/gta-vi',
    ]) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/landing/gta6',
        permanent: true,
      });
    }
  });
});
