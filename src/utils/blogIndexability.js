import { isOriginalBlogSource } from './blogGameLinks.js';

/**
 * Hand-written SEO posts — always indexable + in sitemap.
 * Placement on /blog (news vs buying-guide belt) does not change crawl/index rules.
 * Keep in sync with backend apps.common.seo_blog_posts.
 */
/** Original SEO news stories — indexable, sitemap, but not buying-guide belt tiles. */
export const GTA6_SLEEP_WEIGHT_SLUG = 'خبر-gta-6-جی-تی-ای-6-خواب-وزن';
export const GTA6_WEAPONS_NPC_SLUG = 'خبر-gta-6-اسلحه-npc';
export const GTA6_UNLOCK_TIMES_SLUG =
  'خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست';
export const GTA6_HEAT_SLUG = 'خبر-gta-6-heat-پلیس';
export const GTA6_MIAMI_SIGN_SLUG = 'خبر-gta-6-تابلو-vice-city-میامی';
export const GTA6_ALBUM_SLUG = 'خبر-gta-6-آلبوم-the-album';
export const GTA6_POSTER_SLUG = 'خبر-gta-6-پوستر-فروشگاه';
export const GTA6_PRELOAD_PRICE_SLUG = 'خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه';
export const GTA6_PC_STREAM_SLUG = 'خبر-gta-6-pc-استریم-انحصاری-نیست';
export const GTA6_LOVE_MAGAZINE_SLUG = 'خبر-gta-6-مصاحبه-love-جیسون-لوسیا';
export const GTA6_LAUNCH_TRAILER_SLUG = 'خبر-gta-6-تریلر-لانچ';
export const GTA6_TV_AD_SLUG = 'خبر-gta-6-تبلیغ-تلویزیون';
export const GTA6_EDGE_PREVIEW_SLUG = 'خبر-gta-6-جزئیات-edge-بنزین-پلیس';
export const GTA6_CODE_INBOX_SLUG = 'خبر-gta-6-جعبه-کد-دانلود';
export const GTA6_PRELOAD_LIVE_SLUG = 'خبر-gta-6-پیش-لود-شروع-شد';
export const GTA6_PRELOAD_TRAILER_SLUG = 'خبر-gta-6-تریلر-پیش-لود';
export const GTA6_PRESALES_SLUG = 'خبر-gta-6-برآورد-پیش-فروش';
export const GTA6_LEONIDA_MAP_SLUG = 'خبر-gta-6-پوستر-نقشه-leonida';
export const GTA6_KOREA_RATING_SLUG = 'خبر-gta-6-کره-جنوبی-ممنوع-نشد';
export const GTA6_PTO_SURVEY_SLUG = 'خبر-gta-6-نظرسنجی-مرخصی';
export const GTA6_KURTAJ_PLEA_SLUG = 'خبر-gta-6-اقرار-هکر-لیک-لندن';
export const GTA6_METASCORE_SLUG = 'خبر-gta-6-امتیاز-99-متاکریتیک';
export const GTA6_WEEKEND_SALES_SLUG = 'خبر-gta-6-برآورد-فروش-آخر-هفته';
export const GTA6_PS_LAUNCH_SLUG = 'خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن';
export const GTA6_PATCH_SLUG = 'خبر-gta-6-آپدیت-اول-کرش-wanted';
export const GTA6_XBOX_LEAK_SLUG = 'خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود';
export const GTA6_WEEK1_SALES_SLUG = 'خبر-gta-6-فروش-53-میلیون-هفته-اول';
export const GTA6_PC_FAKE_60FPS_SLUG = 'خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم';
export const GTA6_USER_SCORE_SLUG = 'خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6';
export const GTA6_PATCH3_SLUG = 'خبر-gta-6-آپدیت-سوم-ماموریت';
export const GTA6_ONLINE_2027_SLUG = 'خبر-gta-6-آنلاین-تابستان-2027';
export const GTA6_IRAQ_BAN_SLUG = 'خبر-gta-6-ممنوعیت-عراق';
export const FC27_EARLY_ACCESS_SLUG = 'خبر-fc-27-ارلی-اکسس-امتیاز';
export const FC27_LITE_SLUG = 'خبر-fc-27-lite-رایگان';
export const FC27_REVIEWS_SLUG = 'خبر-fc-27-امتیاز-متاکریتیک-نقد';
export const FC27_UPDATE_SLUG = 'خبر-fc-27-آپدیت-v1-0-4-فصل-دوم';
export const FC27_GROUNDS_RESET_SLUG = 'خبر-fc-27-ریست-امتیاز-grounds';
export const FC27_BALANCE_UPDATE_SLUG = 'خبر-fc-27-آپدیت-بالانس-v1-2';
export const MW4_LAUNCH_SLUG = 'خبر-modern-warfare-4-لانچ';
export const MW4_POSSESSION_UPDATE_SLUG = 'خبر-modern-warfare-4-آپدیت-possession';
export const MW4_ITAEWON_SLUG = 'خبر-modern-warfare-4-حذف-تصاویر-itaewon';
export const DUNE_SOLO_SLUG = 'خبر-dune-awakening-تک-نفره';
export const DAWNWALKER_MILLION_SLUG =
  'خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد';
export const BF6_RAPID_ROYALE_SLUG =
  'خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است';
export const AION2_LAUNCH_SLUG = 'خبر-aion-2-رایگان-استیم';

export const SEO_NEWS_ORIGINAL_SLUGS = new Set([
  'khabar-gta-6-gameplay-netflix',
  'khabar-gta-6-netflix-pasfarda',
  'khabar-gta-6-netflix-saat-iran',
  'khabar-gta-6-cyberleek-lik-rockstar',
  'khabar-gta-6-merkhasi-artesh-amerika',
  'khabar-gta-6-lucia-katesin',
  'khabar-gta-6-taaviz-lucia-jason',
  'khabar-gta-6-faaliat-janebi',
  GTA6_SLEEP_WEIGHT_SLUG,
  GTA6_WEAPONS_NPC_SLUG,
  GTA6_UNLOCK_TIMES_SLUG,
  GTA6_HEAT_SLUG,
  GTA6_MIAMI_SIGN_SLUG,
  GTA6_ALBUM_SLUG,
  GTA6_POSTER_SLUG,
  GTA6_PRELOAD_PRICE_SLUG,
  GTA6_PC_STREAM_SLUG,
  GTA6_LOVE_MAGAZINE_SLUG,
  GTA6_LAUNCH_TRAILER_SLUG,
  GTA6_TV_AD_SLUG,
  GTA6_EDGE_PREVIEW_SLUG,
  GTA6_CODE_INBOX_SLUG,
  GTA6_PRELOAD_LIVE_SLUG,
  GTA6_PRELOAD_TRAILER_SLUG,
  GTA6_PRESALES_SLUG,
  GTA6_LEONIDA_MAP_SLUG,
  GTA6_KOREA_RATING_SLUG,
  GTA6_PTO_SURVEY_SLUG,
  GTA6_KURTAJ_PLEA_SLUG,
  GTA6_METASCORE_SLUG,
  GTA6_WEEKEND_SALES_SLUG,
  GTA6_PS_LAUNCH_SLUG,
  GTA6_PATCH_SLUG,
  GTA6_XBOX_LEAK_SLUG,
  GTA6_WEEK1_SALES_SLUG,
  GTA6_PC_FAKE_60FPS_SLUG,
  GTA6_USER_SCORE_SLUG,
  GTA6_PATCH3_SLUG,
  GTA6_ONLINE_2027_SLUG,
  GTA6_IRAQ_BAN_SLUG,
  FC27_EARLY_ACCESS_SLUG,
  FC27_LITE_SLUG,
  FC27_REVIEWS_SLUG,
  FC27_UPDATE_SLUG,
  FC27_GROUNDS_RESET_SLUG,
  FC27_BALANCE_UPDATE_SLUG,
  MW4_LAUNCH_SLUG,
  MW4_POSSESSION_UPDATE_SLUG,
  MW4_ITAEWON_SLUG,
  DUNE_SOLO_SLUG,
  'barrasi-the-blood-of-dawnwalker',
  'khabar-dawnwalker-boss-dadgah',
  'khabar-dawnwalker-infamy-ahkam',
  DAWNWALKER_MILLION_SLUG,
  BF6_RAPID_ROYALE_SLUG,
  AION2_LAUNCH_SLUG,
]);

export function isGta6OriginalNewsSlug(slug) {
  const s = String(slug || '');
  return SEO_NEWS_ORIGINAL_SLUGS.has(s) && /gta-6|gta-vi|جی-تی-ای/i.test(s);
}

export function isDawnwalkerOriginalNewsSlug(slug) {
  const s = String(slug || '');
  return (
    s === 'barrasi-the-blood-of-dawnwalker' ||
    s === 'khabar-dawnwalker-boss-dadgah' ||
    s === 'khabar-dawnwalker-infamy-ahkam' ||
    s === DAWNWALKER_MILLION_SLUG
  );
}

export const SEO_BLOG_SLUGS = new Set([
  'gheymat-account-gta-6',
  'khabar-gta-6-gameplay-netflix',
  'khabar-gta-6-netflix-pasfarda',
  'khabar-gta-6-netflix-saat-iran',
  'khabar-gta-6-cyberleek-lik-rockstar',
  'khabar-gta-6-merkhasi-artesh-amerika',
  'khabar-gta-6-lucia-katesin',
  'khabar-gta-6-taaviz-lucia-jason',
  'khabar-gta-6-faaliat-janebi',
  GTA6_SLEEP_WEIGHT_SLUG,
  GTA6_WEAPONS_NPC_SLUG,
  GTA6_UNLOCK_TIMES_SLUG,
  GTA6_HEAT_SLUG,
  GTA6_MIAMI_SIGN_SLUG,
  GTA6_ALBUM_SLUG,
  GTA6_POSTER_SLUG,
  GTA6_PRELOAD_PRICE_SLUG,
  GTA6_PC_STREAM_SLUG,
  GTA6_LOVE_MAGAZINE_SLUG,
  GTA6_LAUNCH_TRAILER_SLUG,
  GTA6_TV_AD_SLUG,
  GTA6_EDGE_PREVIEW_SLUG,
  GTA6_CODE_INBOX_SLUG,
  GTA6_PRELOAD_LIVE_SLUG,
  GTA6_PRELOAD_TRAILER_SLUG,
  GTA6_PRESALES_SLUG,
  GTA6_LEONIDA_MAP_SLUG,
  GTA6_KOREA_RATING_SLUG,
  GTA6_PTO_SURVEY_SLUG,
  GTA6_KURTAJ_PLEA_SLUG,
  GTA6_METASCORE_SLUG,
  GTA6_WEEKEND_SALES_SLUG,
  GTA6_PS_LAUNCH_SLUG,
  GTA6_PATCH_SLUG,
  GTA6_XBOX_LEAK_SLUG,
  GTA6_WEEK1_SALES_SLUG,
  GTA6_PC_FAKE_60FPS_SLUG,
  GTA6_USER_SCORE_SLUG,
  GTA6_PATCH3_SLUG,
  GTA6_ONLINE_2027_SLUG,
  GTA6_IRAQ_BAN_SLUG,
  FC27_EARLY_ACCESS_SLUG,
  FC27_LITE_SLUG,
  FC27_REVIEWS_SLUG,
  FC27_UPDATE_SLUG,
  FC27_GROUNDS_RESET_SLUG,
  FC27_BALANCE_UPDATE_SLUG,
  MW4_LAUNCH_SLUG,
  MW4_POSSESSION_UPDATE_SLUG,
  MW4_ITAEWON_SLUG,
  DUNE_SOLO_SLUG,
  'barrasi-the-blood-of-dawnwalker',
  'khabar-dawnwalker-boss-dadgah',
  'khabar-dawnwalker-infamy-ahkam',
  DAWNWALKER_MILLION_SLUG,
  BF6_RAPID_ROYALE_SLUG,
  AION2_LAUNCH_SLUG,
  'gheymat-account-fc-27',
  'gheymat-account-black-ops-7',
  'gheymat-account-battlefield-6',
  'gheymat-account-ghost-of-yotei',
  'gheymat-account-resident-evil-requiem',
  'gheymat-account-ac-shadows',
  'gheymat-account-mortal-kombat-1',
  'checklist-kharid-account-ghanooni',
  'kharid-account-borderlands-4',
  'kharid-account-spiderman-2',
  'doom-dark-ages-zarfiat-account',
]);

/** Seeded originals shown in «راهنمای خرید اکانت قانونی» (subset of SEO_BLOG_SLUGS). */
export const SEO_BUYING_GUIDE_SLUGS = new Set(
  [...SEO_BLOG_SLUGS].filter((slug) => !SEO_NEWS_ORIGINAL_SLUGS.has(slug)),
);

/** Auto-crawled news slugs end with a short hex suffix (…-a61e725f). */
export function hasWeakBlogSlug(slug) {
  return /-[0-9a-f]{6,}$/i.test(String(slug || ''));
}

/**
 * Whether Google should index this post (robots meta on the article page).
 *
 * Hashed crawl-news slugs are never indexable (protect crawl budget), even if
 * the API marks them isIndexable for catalog matching / on-site news UI.
 */
export function isIndexableBlogPost(post) {
  if (!post) return false;
  const slug = String(post.slug || '').trim();
  if (!slug) return false;
  if (post.isPublished === false) return false;
  if (hasWeakBlogSlug(slug)) return false;

  if (SEO_BLOG_SLUGS.has(slug)) return true;

  if (typeof post.isIndexable === 'boolean') {
    return post.isIndexable;
  }

  const source = post.sourceUrl || post.source_url || '';
  if (isOriginalBlogSource(source)) return true;

  return false;
}

/**
 * Sitemap: seeded SEO posts, plus staff originals the API marks indexable.
 * Home / guides / games are added separately by generate-sitemap.mjs.
 * Hashed crawl news stay out even when the API says indexable.
 */
export function shouldIncludeBlogInSitemap(post) {
  if (!post) return false;
  const slug = String(post.slug || '').trim();
  if (!slug) return false;
  if (post.isPublished === false) return false;
  if (hasWeakBlogSlug(slug)) return false;
  if (SEO_BLOG_SLUGS.has(slug)) return true;
  const source = String(post.sourceUrl || post.source_url || '');
  return post.isIndexable === true && source.startsWith('https://coremega.ir/original/');
}
