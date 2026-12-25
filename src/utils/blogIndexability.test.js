import { describe, expect, it } from 'vitest';
import {
  hasWeakBlogSlug,
  isIndexableBlogPost,
  isGta6OriginalNewsSlug,
  isDawnwalkerOriginalNewsSlug,
  shouldIncludeBlogInSitemap,
  SEO_BLOG_SLUGS,
  SEO_BUYING_GUIDE_SLUGS,
  SEO_NEWS_ORIGINAL_SLUGS,
} from './blogIndexability';

describe('blogIndexability', () => {
  it('flags hashed crawl-news slugs as weak', () => {
    expect(hasWeakBlogSlug('pokemon-green-2744fd05')).toBe(true);
    expect(hasWeakBlogSlug('gheymat-account-fc-27')).toBe(false);
    expect(hasWeakBlogSlug('checklist-kharid-account-ghanooni')).toBe(false);
  });

  it('indexes SEO allowlist and original guides', () => {
    expect(
      isIndexableBlogPost({
        slug: 'gheymat-account-fc-27',
        sourceUrl: 'https://coremega.ir/original/fc',
      }),
    ).toBe(true);
    expect(SEO_BLOG_SLUGS.has('gheymat-account-gta-6')).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'khabar-gta-6-merkhasi-artesh-amerika',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'khabar-gta-6-cyberleek-lik-rockstar',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'khabar-gta-6-merkhasi-artesh-amerika',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-merkhasi-artesh-amerika')).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-gameplay-netflix')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-gameplay-netflix')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-gameplay-netflix')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-netflix-pasfarda')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-netflix-pasfarda')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-netflix-pasfarda')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-netflix-saat-iran')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-netflix-saat-iran')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-netflix-saat-iran')).toBe(false);
    expect(hasWeakBlogSlug('gta-6-8ad08b98')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'gta-6-8ad08b98',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'khabar-gta-6-netflix-saat-iran',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'khabar-gta-6-netflix-saat-iran',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('gta-6-netflix-extended-look-27-mordad')).toBe(false);
    expect(SEO_BLOG_SLUGS.has('gta-6-netflix-extended-look-27-mordad')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-cyberleek-lik-rockstar')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-cyberleek-lik-rockstar')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-merkhasi-artesh-amerika')).toBe(false);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-cyberleek-lik-rockstar')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-cyberleek-lik-rakstar')).toBe(false);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-cyberleek-lik-rakstar')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-taaviz-lucia-jason')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-taaviz-lucia-jason')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-taaviz-lucia-jason')).toBe(false);
    expect(hasWeakBlogSlug('gta-6-d327e1b8')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'gta-6-d327e1b8',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'khabar-gta-6-taaviz-lucia-jason',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'khabar-gta-6-taaviz-lucia-jason',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-gta-6-faaliat-janebi')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-faaliat-janebi')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-faaliat-janebi')).toBe(false);
    expect(hasWeakBlogSlug('gta-6-eb6d75c5')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'gta-6-eb6d75c5',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'khabar-gta-6-faaliat-janebi',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-gta-6-lucia-katesin')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-gta-6-lucia-katesin')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-gta-6-جی-تی-ای-6-خواب-وزن')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-gta-6-جی-تی-ای-6-خواب-وزن')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-gta-6-جی-تی-ای-6-خواب-وزن')).toBe(false);
    expect(hasWeakBlogSlug('gta-6-7e8a7ed8')).toBe(true);
    expect(hasWeakBlogSlug('خبر-gta-6-جی-تی-ای-6-خواب-وزن')).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'gta-6-7e8a7ed8',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-gta-6-جی-تی-ای-6-خواب-وزن',
        isPublished: true,
      }),
    ).toBe(true);
    expect(isGta6OriginalNewsSlug('خبر-gta-6-جی-تی-ای-6-خواب-وزن')).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-gta-6-اسلحه-npc')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-gta-6-اسلحه-npc')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-gta-6-اسلحه-npc')).toBe(false);
    expect(hasWeakBlogSlug('خبر-gta-6-اسلحه-npc')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-gta-6-اسلحه-npc')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-gta-6-اسلحه-npc',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-gta-6-heat-پلیس')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-gta-6-heat-پلیس')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-gta-6-heat-پلیس')).toBe(false);
    expect(hasWeakBlogSlug('خبر-gta-6-heat-پلیس')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-gta-6-heat-پلیس')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-gta-6-heat-پلیس',
        isPublished: true,
        isIndexable: false,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'خبر-gta-6-heat-پلیس',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-gta-6-تابلو-vice-city-میامی')).toBe(
      true,
    );
    expect(SEO_BLOG_SLUGS.has('خبر-gta-6-تابلو-vice-city-میامی')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-gta-6-تابلو-vice-city-میامی')).toBe(
      false,
    );
    expect(hasWeakBlogSlug('خبر-gta-6-تابلو-vice-city-میامی')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-gta-6-تابلو-vice-city-میامی')).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-gta-6-آلبوم-the-album')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-gta-6-آلبوم-the-album')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-gta-6-آلبوم-the-album')).toBe(false);
    expect(hasWeakBlogSlug('خبر-gta-6-آلبوم-the-album')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-gta-6-آلبوم-the-album')).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-gta-6-پوستر-فروشگاه')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-gta-6-پوستر-فروشگاه')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-gta-6-پوستر-فروشگاه')).toBe(false);
    expect(hasWeakBlogSlug('خبر-gta-6-پوستر-فروشگاه')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-gta-6-پوستر-فروشگاه')).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-fc-27-ارلی-اکسس-امتیاز')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-fc-27-ارلی-اکسس-امتیاز')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-fc-27-ارلی-اکسس-امتیاز')).toBe(false);
    expect(hasWeakBlogSlug('خبر-fc-27-ارلی-اکسس-امتیاز')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-fc-27-ارلی-اکسس-امتیاز')).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-fc-27-ارلی-اکسس-امتیاز',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-fc-27-lite-رایگان')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-fc-27-lite-رایگان')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-fc-27-lite-رایگان')).toBe(false);
    expect(hasWeakBlogSlug('خبر-fc-27-lite-رایگان')).toBe(false);
    expect(isGta6OriginalNewsSlug('خبر-fc-27-lite-رایگان')).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-fc-27-lite-رایگان',
        isPublished: true,
        isIndexable: false,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('خبر-dune-awakening-تک-نفره')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('خبر-dune-awakening-تک-نفره')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('خبر-dune-awakening-تک-نفره')).toBe(false);
    expect(hasWeakBlogSlug('dune-awakening-mmo-3e0ee18a')).toBe(true);
    expect(hasWeakBlogSlug('خبر-dune-awakening-تک-نفره')).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'dune-awakening-mmo-3e0ee18a',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-dune-awakening-تک-نفره',
        isPublished: true,
      }),
    ).toBe(true);
    expect(isGta6OriginalNewsSlug('خبر-dune-awakening-تک-نفره')).toBe(false);
    expect(
      SEO_NEWS_ORIGINAL_SLUGS.has(
        'خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
      ),
    ).toBe(true);
    expect(
      SEO_BLOG_SLUGS.has('خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست'),
    ).toBe(true);
    expect(
      SEO_BUYING_GUIDE_SLUGS.has(
        'خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
      ),
    ).toBe(false);
    expect(
      isGta6OriginalNewsSlug('خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست'),
    ).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
        isPublished: true,
        isIndexable: false,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      SEO_NEWS_ORIGINAL_SLUGS.has(
        'خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد',
      ),
    ).toBe(true);
    expect(
      isDawnwalkerOriginalNewsSlug(
        'خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد',
      ),
    ).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد',
        isPublished: true,
        isIndexable: false,
      }),
    ).toBe(true);
    expect(
      SEO_NEWS_ORIGINAL_SLUGS.has(
        'خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است',
      ),
    ).toBe(true);
    expect(
      SEO_BLOG_SLUGS.has(
        'خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است',
      ),
    ).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است',
        isPublished: true,
        isIndexable: false,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است',
        isPublished: true,
      }),
    ).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('barrasi-the-blood-of-dawnwalker')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('barrasi-the-blood-of-dawnwalker')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('barrasi-the-blood-of-dawnwalker')).toBe(false);
    expect(hasWeakBlogSlug('barrasi-the-blood-of-dawnwalker')).toBe(false);
    expect(isDawnwalkerOriginalNewsSlug('barrasi-the-blood-of-dawnwalker')).toBe(
      true,
    );
    expect(isDawnwalkerOriginalNewsSlug('khabar-dawnwalker-boss-dadgah')).toBe(
      true,
    );
    expect(isDawnwalkerOriginalNewsSlug('khabar-gta-6-gameplay-netflix')).toBe(
      false,
    );
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'barrasi-the-blood-of-dawnwalker',
        isPublished: true,
      }),
    ).toBe(true);
    expect(hasWeakBlogSlug('blood-of-dawnwalker-b22709b3')).toBe(true);
    expect(isGta6OriginalNewsSlug('khabar-gta-6-faaliat-janebi')).toBe(true);
    expect(isGta6OriginalNewsSlug('barrasi-the-blood-of-dawnwalker')).toBe(false);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-dawnwalker-boss-dadgah')).toBe(true);
    expect(SEO_NEWS_ORIGINAL_SLUGS.has('khabar-dawnwalker-infamy-ahkam')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-dawnwalker-boss-dadgah')).toBe(true);
    expect(SEO_BLOG_SLUGS.has('khabar-dawnwalker-infamy-ahkam')).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has('khabar-dawnwalker-boss-dadgah')).toBe(false);
    expect(hasWeakBlogSlug('khabar-dawnwalker-boss-dadgah')).toBe(false);
    expect(hasWeakBlogSlug('khabar-dawnwalker-infamy-ahkam')).toBe(false);
    expect(hasWeakBlogSlug('blood-of-dawnwalker-b22709b3')).toBe(true);
    expect(hasWeakBlogSlug('post-54387ff1')).toBe(true);
    expect(hasWeakBlogSlug('gta-6-60b32619')).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'gta-6-60b32619',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'khabar-gta-6-lucia-katesin',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'khabar-gta-6-lucia-katesin',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      isIndexableBlogPost({
        slug: 'custom-clean-guide',
        sourceUrl: 'https://coremega.ir/original/x',
        isIndexable: true,
      }),
    ).toBe(true);
  });

  it('never indexes hashed rewrite news, even when API says isIndexable', () => {
    expect(
      isIndexableBlogPost({
        slug: 'geforce-rtx-5070-ti-a61e725f',
        sourceUrl: 'https://www.gamespot.com/articles/foo',
        isPublished: true,
        isIndexable: true,
      }),
    ).toBe(false);
    expect(
      isIndexableBlogPost({
        slug: 'beast-of-reincarnation-a61e725f',
        sourceUrl: 'https://www.eurogamer.net/articles/x',
        isIndexable: true,
      }),
    ).toBe(false);
  });

  it('sitemap keeps seeded guides and indexable admin originals', () => {
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'gheymat-account-fc-27',
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'beast-of-reincarnation-0e7d6a76',
        isIndexable: true,
        isPublished: true,
      }),
    ).toBe(false);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'god-of-war',
        sourceUrl: 'https://coremega.ir/original/god-of-war',
        isIndexable: true,
        isPublished: true,
      }),
    ).toBe(true);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'god-of-war',
        sourceUrl: 'https://coremega.ir/original/god-of-war',
        isIndexable: false,
        isPublished: true,
      }),
    ).toBe(false);
    expect(
      shouldIncludeBlogInSitemap({
        slug: 'خبر-gta-6-استریم-سامسونگ',
        sourceUrl: 'https://coremega.ir/original/خبر-gta-6-استریم-سامسونگ',
        isIndexable: true,
        isPublished: true,
      }),
    ).toBe(true);
  });

  it('indexes the October GTA 6 and FC 27 original news', () => {
    const gta6 = [
      'خبر-gta-6-جعبه-کد-دانلود',
      'خبر-gta-6-پیش-لود-شروع-شد',
      'خبر-gta-6-تریلر-پیش-لود',
      'خبر-gta-6-برآورد-پیش-فروش',
      'خبر-gta-6-پوستر-نقشه-leonida',
      'خبر-gta-6-کره-جنوبی-ممنوع-نشد',
      'خبر-gta-6-نظرسنجی-مرخصی',
      'خبر-gta-6-اقرار-هکر-لیک-لندن',
      'خبر-gta-6-امتیاز-99-متاکریتیک',
      'خبر-gta-6-برآورد-فروش-آخر-هفته',
      'خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن',
      'خبر-gta-6-آپدیت-اول-کرش-wanted',
      'خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود',
      'خبر-gta-6-فروش-53-میلیون-هفته-اول',
      'خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم',
      'خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6',
      'خبر-gta-6-آپدیت-سوم-ماموریت',
      'خبر-gta-6-آنلاین-تابستان-2027',
      'خبر-gta-6-ممنوعیت-عراق',
      'خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه',
      'خبر-gta-6-pc-استریم-انحصاری-نیست',
      'خبر-gta-6-مصاحبه-love-جیسون-لوسیا',
      'خبر-gta-6-تریلر-لانچ',
      'خبر-gta-6-تبلیغ-تلویزیون',
      'خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    ];
    const fc27 = [
      'خبر-fc-27-امتیاز-متاکریتیک-نقد',
      'خبر-fc-27-آپدیت-v1-0-4-فصل-دوم',
      'خبر-fc-27-ریست-امتیاز-grounds',
      'خبر-fc-27-آپدیت-بالانس-v1-2',
    ];
    const mw4 = [
      'خبر-modern-warfare-4-لانچ',
      'خبر-modern-warfare-4-آپدیت-possession',
      'خبر-modern-warfare-4-حذف-تصاویر-itaewon',
    ];
    for (const slug of [...gta6, ...fc27, ...mw4]) {
      expect(SEO_NEWS_ORIGINAL_SLUGS.has(slug)).toBe(true);
      expect(SEO_BLOG_SLUGS.has(slug)).toBe(true);
      expect(SEO_BUYING_GUIDE_SLUGS.has(slug)).toBe(false);
      expect(hasWeakBlogSlug(slug)).toBe(false);
      expect(
        isIndexableBlogPost({ slug, isPublished: true, isIndexable: false }),
      ).toBe(true);
      expect(shouldIncludeBlogInSitemap({ slug, isPublished: true })).toBe(true);
    }
    for (const slug of gta6) expect(isGta6OriginalNewsSlug(slug)).toBe(true);
    for (const slug of [...fc27, ...mw4]) expect(isGta6OriginalNewsSlug(slug)).toBe(false);
  });

  it('indexes the Aion 2 launch story without treating it as a buying guide', () => {
    const slug = 'خبر-aion-2-رایگان-استیم';
    expect(SEO_NEWS_ORIGINAL_SLUGS.has(slug)).toBe(true);
    expect(SEO_BLOG_SLUGS.has(slug)).toBe(true);
    expect(SEO_BUYING_GUIDE_SLUGS.has(slug)).toBe(false);
    expect(isGta6OriginalNewsSlug(slug)).toBe(false);
    expect(isIndexableBlogPost({ slug, isPublished: true, isIndexable: false })).toBe(
      true,
    );
    expect(shouldIncludeBlogInSitemap({ slug, isPublished: true })).toBe(true);
  });
});
