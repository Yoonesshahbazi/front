/**
 * Post-build prerender: unique meta + visible #seo-static body + JSON-LD
 * so Google sees real Persian content before SPA JS.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isIndexableBlogPost,
  SEO_BLOG_SLUGS,
  SEO_NEWS_ORIGINAL_SLUGS,
} from '../src/utils/blogIndexability.js';
import { FEATURED_ONLINE_STORES } from '../src/constants/stores.js';
import {
  ALWAYS_INDEX_GAME_IDS,
  GTA6_CANONICAL_GAME_ID,
  FC27_CANONICAL_GAME_ID,
  STORE_HUB_HOT_GAMES,
  gameDetailSeoTitle,
  gta6LegalPathSeoDesc,
  fc27LegalPathSeoDesc,
  dawnwalkerLegalPathSeoDesc,
  isGta6GameId,
  isFc27GameId,
  isDawnwalkerGameId,
  shouldNoindexGamePage,
  storeHubH1,
  storeHubLead,
  storeHubSeoDesc,
  storeHubSeoTitle,
} from '../src/utils/pageSeo.js';
import { gameProductJsonLd, howToJsonLd } from '../src/utils/jsonld.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const SITE = (process.env.SITE_ORIGIN || 'https://coremega.ir').replace(/\/$/, '');
const API = (
  process.env.SITEMAP_API_BASE ||
  // First-party rewrite — Railway API host is gone.
  'https://coremega.ir/api/v1'
).replace(/\/$/, '');

function storeHubStaticPage(store) {
  const name = store.nameFa;
  const opts = { storeId: store.id };
  const others = FEATURED_ONLINE_STORES.filter((s) => s.id !== store.id);
  return {
    path: `/store/${store.id}`,
    title: `${storeHubSeoTitle(name, opts)} | Coremega`,
    description: storeHubSeoDesc(name, opts),
    h1: storeHubH1(name, opts),
    paragraphs: [
      storeHubLead(name, opts),
      'قبل از پرداخت، همان بازی را در جدول قیمت کورمگا با فروشگاه‌های دیگر مقایسه کنید.',
    ],
    links: [
      { href: '/games', label: 'همه بازی‌های آنلاین' },
      ...STORE_HUB_HOT_GAMES.map((g) => ({
        href: g.href,
        label: g.labelFa ? `${g.label} (${g.labelFa})` : g.label,
      })),
      ...others.map((s) => ({ href: `/store/${s.id}`, label: s.nameFa })),
    ],
  };
}

const STORE_HUB_STATIC = FEATURED_ONLINE_STORES.map(storeHubStaticPage);

const STATIC = [
  {
    path: '/',
    title: 'Coremega | شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی',
    description:
      'Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید.',
    h1: 'شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی',
    paragraphs: [
      'Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قیمت و موجودی ظرفیت‌ها را بین فروشگاه‌های آنلاین و حضوری ببینید و با لینک مستقیم به صفحهٔ محصول بروید.',
      'ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین — قبل از خرید نوع ظرفیت را با نیازتان هماهنگ کنید.',
      'درآمد ما از مدل رفرال است؛ رتبهٔ قیمت دستکاری نمی‌شود.',
    ],
    links: [
      { href: '/games', label: 'بازی‌های آنلاین' },
      { href: '/games/physical', label: 'بازی‌های حضوری' },
      { href: '/store/dragonshop', label: 'دراگون شاپ' },
      { href: '/store/hajigame', label: 'حاجی گیم' },
      { href: '/store/halagame', label: 'حالا گیم' },
      { href: '/store/nakhlmarket', label: 'نخل مارکت' },
      { href: '/store/yungcenter', label: 'یانگ سنتر' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/fc-27', label: 'فیفا ۲۷ / FC 27' },
      { href: '/guides/ps-account-capacities', label: 'راهنمای ظرفیت ۱، ۲، ۳' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
      { href: '/landing/gta6', label: 'جی‌تی‌ای ۶ / GTA 6' },
      { href: '/about', label: 'درباره ما' },
      { href: '/blog', label: 'بلاگ' },
    ],
  },
  {
    path: '/games',
    title: 'بازی‌های آنلاین | Coremega',
    description:
      'مقایسه قیمت و موجودی اکانت قانونی پلی‌استیشن و ایکس‌باکس در فروشگاه‌های آنلاین.',
    h1: 'بازی‌های آنلاین — مقایسه قیمت اکانت قانونی',
    paragraphs: [
      'لیست بازی‌های دارای آفر از فروشگاه‌های آنلاین. قیمت ظرفیت‌ها را مقایسه کنید و به فروشگاه بروید.',
      'برای خرید اکانت PS5 اول ظرفیت را مشخص کنید، بعد در همین کاتالوگ قیمت فروشگاه‌های واقعی را ببینید.',
    ],
    links: [
      { href: '/games/physical', label: 'فروشگاه‌های حضوری' },
      { href: '/store/hajigame', label: 'حاجی گیم' },
      { href: '/store/dragonshop', label: 'دراگون شاپ' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/fc-27', label: 'فیفا ۲۷ / FC 27' },
      { href: '/landing/gta6', label: 'جی‌تی‌ای ۶ / GTA 6' },
      { href: '/game/ps-gta6', label: 'قیمت اکانت GTA 6' },
      { href: '/guides/ps-account-capacities', label: 'ظرفیت ۱، ۲، ۳ چیست؟' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
    ],
  },
  {
    path: '/games/physical',
    title: 'بازی‌های حضوری | Coremega',
    description: 'مقایسه قیمت و موجودی اکانت قانونی از فروشگاه‌های حضوری.',
    h1: 'بازی‌های حضوری — قیمت فروشگاه‌های فیزیکی',
    paragraphs: [
      'آفرهای فروشگاه‌های حضوری را یک‌جا ببینید و قبل از مراجعه یا سفارش، قیمت را مقایسه کنید.',
    ],
    links: [{ href: '/games', label: 'بازی‌های آنلاین' }],
  },
  ...STORE_HUB_STATIC,
  {
    path: '/blog',
    title: 'بلاگ | Coremega',
    description: 'اخبار و مطالب بازی به فارسی — بازنویسی از منابع معتبر.',
    h1: 'بلاگ بازی Coremega',
    paragraphs: [
      'مطالب و اخبار بازی به فارسی. برای خرید اکانت قانونی، از کاتالوگ قیمت Coremega استفاده کنید.',
    ],
    links: [{ href: '/games', label: 'مشاهده بازی‌ها' }],
  },
  {
    path: '/about',
    title: 'درباره ما | Coremega',
    description:
      'Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است — روش مقایسه شفاف، ظرفیت‌ها و مدل رفرال.',
    h1: 'درباره Coremega',
    paragraphs: [
      'تیم Coremega روی شفاف کردن قیمت و ظرفیت اکانت قانونی قبل از خرید تمرکز دارد. ما فروشنده نیستیم؛ داده را از فروشگاه‌ها همگام می‌کنیم و شما را به صفحهٔ محصول همان فروشگاه می‌فرستیم.',
      'روش مقایسه: همگام‌سازی دوره‌ای آفرها، مرتب‌سازی بر اساس قیمت واقعی هر ظرفیت، و لینک مستقیم خرید. رتبهٔ قیمت دستکاری نمی‌شود.',
      'ظرفیت ۱ · فقط آفلاین — ظرفیت ۲ · آنلاین و آفلاین — ظرفیت ۳ · فقط آنلاین. درآمد از رفرال است؛ اسپانسر با برچسب شفاف مشخص می‌شود.',
    ],
    links: [
      { href: '/games', label: 'مشاهده بازی‌ها' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/fc-27', label: 'فیفا ۲۷ / FC 27' },
      { href: '/guides/ps-account-capacities', label: 'ظرفیت ۱، ۲، ۳' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی' },
      { href: '/privacy', label: 'حریم خصوصی' },
      { href: '/terms', label: 'قوانین' },
      { href: '/contact', label: 'تماس' },
    ],
  },
  {
    path: '/guides/ps-account-capacities',
    title: 'ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن | Coremega',
    description:
      'راهنمای کامل ظرفیت ۱ (آفلاین)، ظرفیت ۲ (آنلاین و آفلاین) و ظرفیت ۳ (آنلاین) برای اکانت قانونی پلی‌استیشن.',
    h1: 'ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن چیست؟',
    paragraphs: [
      'وقتی برای خرید اکانت قانونی پلی‌استیشن قیمت می‌بینید، معمولاً سه نوع ظرفیت وجود دارد. انتخاب اشتباه یعنی یا پول اضافه می‌دهید یا بازی را آن‌طور که می‌خواهید اجرا نمی‌کنید.',
      'ظرفیت ۱ · فقط آفلاین — مناسب بازی کوتاه‌مدت آفلاین؛ با اتصال اینترنت ممکن است دسترسی محدود شود.',
      'ظرفیت ۲ · آنلاین و آفلاین — پیشنهاد اصلی بیشتر گیمرها؛ هم آفلاین و هم آنلاین.',
      'ظرفیت ۳ · فقط آنلاین — وابسته به اینترنت؛ اغلب اقتصادی‌ترین گزینه برای تجربه آنلاین.',
      'در Coremega بازی را باز کنید، ظرفیت را فیلتر کنید، جدول قیمت فروشگاه‌ها را ببینید و خرید را در سایت همان فروشگاه انجام دهید.',
      'برای جی‌تی‌ای ۶ بعد از انتخاب ظرفیت به جدول قیمت GTA 6 بروید؛ مسیر کامل خرید قانونی در راهنمای جی‌تی‌ای ۶ است.',
    ],
    links: [
      { href: '/games', label: 'مقایسه قیمت بازی‌ها' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
      { href: '/landing/gta6', label: 'خرید قانونی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/about', label: 'درباره Coremega' },
    ],
    faq: [
      {
        q: 'ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن یعنی چه؟',
        a: 'ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین است.',
      },
      {
        q: 'کدام ظرفیت برای بیشتر گیمرها مناسب است؟',
        a: 'معمولاً ظرفیت ۲. اگر فقط آنلاین بازی می‌کنید، ظرفیت ۳ اغلب ارزان‌تر است.',
      },
    ],
  },
  {
    path: '/landing/gta6',
    title: 'انتشار جی‌تی‌ای ۶ | نقد و بررسی و پیش‌فروش GTA 6 | Coremega',
    description:
      'انتشار ۱۹ نوامبر ۲۰۲۶، تریلر لانچ ۱۵ اکتبر، لوسیا و پیش‌فروش GTA 6 / GTA VI — قیمت اکانت رو تو جدول فروشگاه‌های کورمگا ببین.',
    h1: 'خوش آمدید به جی‌تی‌ای ۶',
    image: `${SITE}/banners/gta-6.webp`,
    sections: [
      {
        h2: 'جزئیات بازی',
        p: 'جیسون و لوسیا تو Leonida گیر یه توطئه جنایی می‌افتن. این خلاصه رسمی صفحه فروشگاه Rockstar ـه، نه داستان ساختگی. انتشار ۱۹ نوامبر ۲۰۲۶؛ پیش‌لود از ۱۰ نوامبر باز شده.',
      },
      {
        h2: 'تریلر',
        p: 'تازه‌ترینش تریلر لانچ ۱۵ اکتبر است، بعد از نگاه نتفلیکس. تریلر ۱ و ۲ هم روی یوتیوب رسمی Rockstar ـه.',
      },
      {
        h2: 'تریلر لانچ',
        p: 'تریلر لانچ ۱۵ اکتبر ۲۰۲۶، ویدیوی بعد از نگاه نتفلیکس. فوتیج رسمی PS5 و Xbox. محدودیت سنی داره؛ روی یوتیوب باز می‌شه. اگه یوتیوب فیلتره rockstargames.com/VI/launch-trailer.',
      },
      {
        h2: 'جی‌تی‌ای ۶ کی منتشر می‌شه؟',
        p: 'به گفته Rockstar، جی‌تی‌ای ۶ (GTA 6 / GTA VI) می‌آد ۱۹ نوامبر ۲۰۲۶؛ حدود ۲۸ آبان ۱۴۰۵ روی PlayStation 5 و Xbox Series X|S. نسخه PC همزمان نمیاد.',
      },
      {
        h2: 'پیش‌فروش GTA 6 و پاداش Rockstar',
        p: 'پیش‌فروش رسمی Rockstar تا ۲۰ نوامبر ۲۰۲۶ بسته Vintage Vice City Pack می‌ده. پیش‌فروش اکانت قانونی ایران رو از جدول قیمت چک کن؛ تا آفر نباشه عدد تومان نساز.',
      },
      {
        h2: 'لوسیا در جی‌تی‌ای ۶',
        p: 'لوسیا (Lucia) یکی از دو شخصیت اصلی رسمی GTA 6 ـه، کنار Jason. تریلرهای Rockstar و نگاه تمدیدشده این رو تأیید کردن. تعویض Lucia و Jason رو تو خبر جدا بخون.',
      },
      {
        h2: 'نقد و بررسی جی‌تی‌ای ۶',
        p: 'نقد و بررسی جی‌تی‌ای ۶ از فوتیج رسمی نگاه تمدیدشده تو مطلب جداست. فهرست تصویری فعالیت‌های جانبی همون فوتیج صفحه دیگه‌ست.',
      },
    ],
    paragraphs: [
      'مسیر خرید قانونی GTA 6 در ایران چهار قدمه: ادیشن استاندارد یا Ultimate، ظرفیت ۱/۲/۳، جدول قیمت فروشگاه‌ها، خرید تو سایت فروشگاه.',
      'Rockstar دو نسخه اعلام کرده: استاندارد ۷۹.۹۹ دلار و Ultimate Edition با ۹۹.۹۹ دلار. ارتقا حدود ۲۰ دلاره. قیمت دلار رسمی با تومان فروشگاه‌های ایران یکی نیست.',
      'لانچ ۱۹ نوامبر ۲۰۲۶ فقط PS5 و Xbox Series ـه؛ نسخه PC همزمان نمیاد. تریلر لانچ ۱۵ اکتبر بعد از نگاه نتفلیکس آمده و از یوتیوب Rockstar یا صفحهٔ رسمی راکستار دیده می‌شه.',
      'کورمگا فروشنده نیست؛ تو صفحه قیمت GTA 6 فروشگاه‌ها رو مقایسه می‌کنی و با مشاهده در فروشگاه خرید رو اون‌جا تمام می‌کنی.',
      'قبل از پرداخت ظرفیت ۱/۲/۳، اسم ادیشن و شرایط فروشگاه رو چک کن. مقاله کمپین جی‌تی‌ای، خبر نت‌فلیکس و راهنمای اکانت قانونی رو از لینک‌های زیر ببین.',
    ],
    links: [
      { href: '/game/ps-gta6', label: 'قیمت اکانت GTA 6' },
      { href: 'https://store.rockstargames.com/game/buy-gta-vi', label: 'فروشگاه رسمی Rockstar' },
      { href: 'https://www.rockstargames.com/VI', label: 'صفحه رسمی GTA VI' },
      { href: '/blog/khabar-gta-6-taaviz-lucia-jason', label: 'تعویض Lucia و Jason در GTA 6' },
      { href: '/blog/khabar-gta-6-faaliat-janebi', label: 'فعالیت‌های جانبی GTA 6' },
      { href: '/blog/خبر-gta-6-اسلحه-npc', label: 'اسلحه و واکنش مردم در GTA 6' },
      { href: '/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست', label: 'ساعت لانچ GTA 6 دور دنیا یکی نیست' },
      { href: '/blog/خبر-gta-6-heat-پلیس', label: 'بعد از فرار تموم نمی‌شه؛ پلیس ولت نمی‌کنه' },
      { href: '/blog/خبر-gta-6-تابلو-vice-city-میامی', label: 'تابلوی Vice City رفت روی سقف سالن Heat میامی' },
      { href: '/blog/خبر-gta-6-آلبوم-the-album', label: 'لیست آهنگ GTA 6؛ پخش آهنگ GTA 6 این‌جاست' },
      { href: '/blog/خبر-gta-6-پوستر-فروشگاه', label: 'پوستر GTA 6 رفت روی دیوار فروشگاه بریتانیا' },
      { href: '/blog/خبر-gta-6-اقرار-هکر-لیک-لندن', label: 'هکر لیک ۲۰۲۲ GTA 6 در دادگاه لندن اقرار کرد' },
      { href: '/blog/خبر-gta-6-نظرسنجی-مرخصی', label: '۱۲٫۵ میلیون گیمر برای GTA 6 مرخصی می‌خواهند' },
      { href: '/blog/خبر-gta-6-کره-جنوبی-ممنوع-نشد', label: 'GTA 6 در کره جنوبی ممنوع نشد' },
      { href: '/blog/خبر-gta-6-پوستر-نقشه-leonida', label: 'پوستر نقشه Leonida از ویترین لو رفت' },
      { href: '/blog/خبر-gta-6-برآورد-پیش-فروش', label: 'برآورد یک میلیارد پیش‌فروش تأیید نشد' },
      { href: '/blog/خبر-gta-6-تریلر-پیش-لود', label: 'تریلر پیش‌لود GTA 6؛ فوتیج تازه' },
      { href: '/blog/خبر-gta-6-پیش-لود-شروع-شد', label: 'پیش‌لود GTA 6 باز شد؛ ۲۱۲ گیگ' },
      { href: '/blog/خبر-gta-6-جعبه-کد-دانلود', label: 'جعبه فیزیکی GTA 6 فقط کد دانلود' },
      { href: '/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه', label: 'پیش‌لود ۱۲ نوامبر، قیمت و کد داخل جعبه' },
      { href: '/blog/خبر-gta-6-pc-استریم-انحصاری-نیست', label: 'GTA 6 روی PC نمیاد؛ استریم Xbox انحصاری نیست' },
      { href: '/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا', label: 'راکستار از Jason و Lucia گفت؛ LOVE Magazine' },
      { href: '/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس', label: 'جزئیات تازه GTA 6؛ بنزین، قطار و پلیس دقیق‌تر' },
      { href: '/blog/khabar-gta-6-gameplay-netflix', label: 'نقد و بررسی جی‌تی‌ای ۶' },
      { href: '/blog/khabar-gta-6-cyberleek-lik-rockstar', label: 'خبر لیک سایبرلیک GTA 6' },
      { href: '/blog/khabar-gta-6-merkhasi-artesh-amerika', label: 'خبر مرخصی جی‌تی‌ای ۶ ارتش آمریکا' },
      { href: '/blog/gheymat-account-gta-6', label: 'مقاله کمپین جی‌تی‌ای ۶' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
      { href: '/guides/ps-account-capacities', label: 'ظرفیت ۱، ۲ و ۳' },
    ],
    faq: [
      {
        q: 'جی‌تی‌ای ۶ کی منتشر می‌شه؟',
        a: 'به گفته Rockstar می‌آد ۱۹ نوامبر ۲۰۲۶؛ حدود ۲۸ آبان ۱۴۰۵ روی PS5 و Xbox Series X|S. شایعه تأخیر زیاده، ولی تاریخ رسمی عوض نشده. خلاصه مبنای خرید نذار.',
      },
      {
        q: 'روز لانچ GTA Online هم هست؟',
        a: 'خیر؛ Rockstar لانچ رو استوری تک‌نفره نوشته. آنلاین جدید GTA 6 برای ۱۹ نوامبر اعلام نشده.',
      },
      {
        q: 'GTA 6 شصت فریمه؟',
        a: 'خیر؛ Rockstar فریم‌ریت رسمی نزده. Nelson گفته تو این مرحله توسعه کنسول‌ها ۳۰ فریم اجرا می‌شن و ۶۰ فریم هنوز قطعی نیست. خلاصه عدد توییتر رو قطعی نگیر.',
      },
      {
        q: 'نسخه PC کی می‌آد؟',
        a: 'با کنسول‌ها نمیاد. Rockstar هنوز تاریخ PC نداده.',
      },
      {
        q: 'پیش‌فروش GTA 6 شروع شده؟',
        a: 'آره؛ تا ۲۰ نوامبر ۲۰۲۶ اگه پیش‌خرید یا خرید کنی، Rockstar بسته Vintage Vice City Pack می‌ده. پیش‌فروش اکانت قانونی رو از جدول قیمت چک کن.',
      },
      {
        q: 'استاندارد بگیرم یا Ultimate؟',
        a: 'استاندارد ۷۹.۹۹ دلاره و Ultimate ۹۹.۹۹ دلار. محتویات یکی نیست؛ اسم ادیشن رو تو آفر فروشگاه بخون.',
      },
      {
        q: 'دیسک فیزیکی داره؟',
        a: 'خیر؛ نسخه فیزیکی کد دانلوده داخل جعبه، نه دیسک کامل بازی. پیش‌لود از ۱۰ نوامبر ۲۰۲۶ شروع شده.',
      },
      {
        q: 'اسلحه از هوا درمیاد؟',
        a: 'خیر؛ Nelson به TGG گفته اسلحه از جیب نامرئی درنمیاد و مردم به سلاح دیده واکنش می‌دن.',
      },
      {
        q: 'وسط تعقیب می‌شه Lucia و Jason رو عوض کرد؟',
        a: 'آره؛ Gamespot از مصاحبه Dazed نوشته وسط تعقیب هم می‌شه بین Lucia و Jason پرید.',
      },
      {
        q: 'قیمت اکانت قانونی GTA 6 از کجا ببینم؟',
        a: 'تو صفحه مقایسه قیمت کورمگا برای GTA 6 فروشگاه‌ها رو یه جا می‌بینی.',
      },
    ],
  },
  {
    path: '/blog/khabar-gta-6-gameplay-netflix',
    title: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6 | Coremega',
    description:
      'نقد و بررسی جی‌تی‌ای ۶ (GTA 6 / GTA VI) از نگاه تمدیدشده نت‌فلیکس: حدود ۲۶ دقیقه از PS5 و سیستم‌هایی که نسبت به GTA 5 عوض شده‌اند.',
    h1: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6',
    image: `${SITE}/media/blog-media/gta6-netflix-cover.jpg`,
    paragraphs: [
      'راکستار ویدیوی رسمی Grand Theft Auto VI: An Extended Look را ۲۷ اوت ۲۰۲۶ اول روی نت‌فلیکس گذاشت. حدود ۲۶ دقیقه است. ضبط از PS5.',
      'هشت سیستم: جفت Jason و Lucia، دنیای زنده، Wanted شش‌ستاره، دزدی ماشین با Waink، Combat و Focus، Criminal Profile، فعالیت فرعی، و Vice City زنده.',
      'مسیر خرید عوض نشده. ادیشن و ظرفیت را مشخص کن، بعد قیمت فروشگاه را در Coremega مقایسه کن. کورمگا فروشنده نیست.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/khabar-gta-6-faaliat-janebi', label: 'فعالیت‌های جانبی GTA 6' },
      { href: '/blog/gheymat-account-gta-6', label: 'مقاله کمپین جی‌تی‌ای ۶' },
    ],
    faq: [
      {
        q: 'نقد و بررسی جی‌تی‌ای ۶ از کجا بخوانم؟',
        a: 'همین مطلب نقد و بررسی جی‌تی‌ای ۶ (GTA 6 / GTA VI) از فوتیج رسمی نگاه تمدیدشده است. فعالیت‌های جانبی همان فوتیج صفحه جدا دارد.',
      },
    ],
  },
  {
    path: '/blog/khabar-gta-6-faaliat-janebi',
    title: 'فعالیت‌های جانبی GTA 6 که نگاه تمدیدشده نشون داد | Coremega',
    description:
      'فعالیت‌های جانبی GTA 6 از فوتیج رسمی نگاه تمدیدشده: چتر، باشگاه، اسکوتر و بقیه. فکت فوتیج را از حدس جدا می‌کنیم.',
    h1: 'فعالیت‌های جانبی GTA 6 که نگاه تمدیدشده نشون داد',
    image: `${SITE}/blog-media/gta6-side-parachute.webp`,
    paragraphs: [
      'نگاه تمدیدشده GTA 6 فقط تعقیب و سرقت نبود. Lucia از برج می‌پرد و چتر باز می‌کند، Jason بسکت می‌زند، اسکوتر برقی از کنار رد می‌شود.',
      'فهرست از فوتیج رسمی نت‌فلیکس است، نه کلیپ لیک. چیزی که در ویدیو دیده شد فکت است؛ حالت ۳ علیه ۳ بسکتبال هنوز حدس است.',
      'مسیر خرید عوض نمی‌شود. ادیشن و ظرفیت را مشخص کن، بعد قیمت اکانت قانونی را در Coremega مقایسه کن.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/khabar-gta-6-gameplay-netflix', label: 'نقد و بررسی جی‌تی‌ای ۶' },
    ],
  },
  {
    path: '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن',
    title: 'GTA 6 واقعی می‌شه؛ خواب و وزن لوسیا و جیسون | Coremega',
    description:
      'اپ سلامت GTA 6 خواب لوسیا و جیسون را می‌سنجه و روی ریکاوری اثر می‌ذاره. وزن و عضله مثل San Andreas است؛ فکت مصاحبه را از شایعه جدا می‌کنیم.',
    h1: 'GTA 6 واقعی می‌شه؛ خواب و وزن لوسیا و جیسون',
    image: `${SITE}/media/blog/cover-8dea976ab4-158b32c384.webp`,
    paragraphs: [
      'گیمزرادار از حرف Rob Nelson به TGG نوشته: تو GTA 6 اپ سلامت خواب Lucia و Jason را می‌سنجد و روی ریکاوری بعضی ویژگی‌ها اثر می‌گذارد.',
      'زیاد خوردن ظاهر را عوض می‌کند؛ عضله اگر نگهش نداری می‌رود. پر کردن یخچال خانه را راکستار آزمایش کرد و برداشت.',
      'این مصاحبه است نه لیک. عدد تومان نمی‌سازیم. مسیر خرید همان جدول قیمت اکانت قانونی است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/khabar-gta-6-faaliat-janebi', label: 'فعالیت‌های جانبی GTA 6' },
    ],
    faq: [
      {
        q: 'بی‌خوابی تو GTA 6 تنبیه دارد؟',
        a: 'Nelson گفته اپ سلامت می‌گوید خسته‌ای یا نه و روی ریکاوری بعضی ویژگی‌ها اثر می‌گذارد. درصد دقیق اعلام نشده.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-اسلحه-npc',
    title: 'GTA 6 شاتگان از هوا درنمیاد؛ مردم فاصله می‌گیرن | Coremega',
    description:
      'گیمزرادار از حرف Rob Nelson به TGG نوشته: تو GTA 6 دو کلت مخفی همراهته؛ سلاح بلند دیده می‌شه و مردم واکنش می‌دن. فکت مصاحبه را از شایعه جدا می‌کنیم.',
    h1: 'GTA 6 شاتگان از هوا درنمیاد؛ مردم فاصله می‌گیرن',
    image: `${SITE}/blog-media/gta6-weapons-npc-cover.webp`,
    paragraphs: [
      'گیمزرادار از حرف Rob Nelson به TGG نوشته: تو GTA 6 شاتگان از هوا درنمی‌آید. آدم‌های شهر اسلحهٔ دیده را می‌بینند و واکنش می‌دهند.',
      'دو کلت مخفی همیشه همراه است. دو سلاح بلند هم می‌شود برداشت؛ یکی روی کمر، دومی باید در دست باشد. روی کمر معمولاً اوکی است؛ تو دست مردم فاصله می‌گیرند.',
      'این مصاحبه است نه لیک. عدد تومان نمی‌سازیم. مسیر خرید همان جدول قیمت اکانت قانونی است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن', label: 'خواب و وزن لوسیا و جیسون' },
    ],
    faq: [
      {
        q: 'تو GTA 6 چند تا اسلحه همراه داری؟',
        a: 'Nelson گفته دو کلت مخفی همیشه همراه است. دو سلاح بلند هم می‌شود برداشت؛ یکی روی کمر، دومی باید در دست باشد.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
    title: 'ساعت لانچ GTA 6 دور دنیا یکی نیست | Coremega',
    description:
      'GTA 6 می‌آد ۱۹ نوامبر؛ ولی PS5 و Xbox یه ساعت جهانی باز نمی‌شن. ریجن اکانت مشخص می‌کنه کی دستت می‌رسه.',
    h1: 'ساعت لانچ GTA 6 دور دنیا یکی نیست',
    image: `${SITE}/media/blog/cover-67903972b7-f50f6b7bb6.webp`,
    paragraphs: [
      'Eurogamer از جدول استور نوشته برای PlayStation حدود ۱۵ منطقه جدا هست. ساعت باز شدن مال ریجن اکانت است، نه جایی که نشستی.',
      'طرفدارها فاصله حدود ۱۹ ساعته درآوردن. نیوزیلند معمولاً اوله؛ مکزیک و چند کشور آمریکای مرکزی آخر. روی Xbox می‌شه ریجن سیستم را عوض کرد.',
      'شایعه ساعت جهانی واحد نیست. عدد تومان نمی‌سازیم. مسیر خرید همان جدول قیمت اکانت قانونی است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-اسلحه-npc', label: 'اسلحه و واکنش مردم در GTA 6' },
    ],
    faq: [
      {
        q: 'ساعت لانچ GTA 6 دنیا یکی‌ئه؟',
        a: 'خیر؛ Eurogamer از جدول استور نوشته PS5 چند ریجن جدا داره. ریجن اکانت مشخص می‌کنه کی باز می‌شه.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-heat-پلیس',
    title: 'بعد از فرار تموم نمی‌شه؛ پلیس ولت نمی‌کنه | Coremega',
    description:
      'راب نلسون به Famitsu گفته تو GTA 6 تعقیب که قطع شد، Heat می‌مونه. لباس عوض کنی یا اسلحه بیندازی، سوءظن پایین می‌آد.',
    h1: 'بعد از فرار تموم نمی‌شه؛ پلیس ولت نمی‌کنه',
    image: `${SITE}/blog-media/gta6-heat-cover.webp`,
    paragraphs: [
      'تو GTA 5 معمولاً پلیس را که جا می‌ذاشتی کار تموم بود. تو GTA 6 راب نلسون به Famitsu گفته پرونده هنوز باز است. اسم این وضعیت Heat است.',
      'اگه از ماشین پیاده شی آیکون ماشین می‌رود؛ ولی اگر گزارش گفته باشد اسلحه دستت بوده، هنوز مظنون حساب می‌شوی. لباس عوض کنی یا اسلحه بیندازی، سوءظن پایین می‌آید.',
      'پلیس Heat Area را می‌گردد. تا داخلش باشی Heat پاک نمی‌شود. از در پشتی و ابزار قفل هم می‌شود فروشگاه را بی‌صدا زد.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-اسلحه-npc', label: 'اسلحه و واکنش مردم در GTA 6' },
    ],
    faq: [
      {
        q: 'راب نلسون کیست؟',
        a: 'Rob Nelson مسئول توسعه و هم‌رئیس استودیوی Rockstar North است؛ همان استودیوی ادینبورگ که GTA 6 را می‌سازد.',
      },
      {
        q: 'بعد از فرار از پلیس، کار تمام است؟',
        a: 'خیر؛ نلسون گفته تعقیب قطع می‌شود ولی Heat می‌ماند تا از منطقه بزنی بیرون، لباس عوض کنی، یا اسلحهٔ گزارش‌شده را بیندازی.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-تابلو-vice-city-میامی',
    title: 'تابلوی Vice City رفت روی سقف سالن Heat میامی | Coremega',
    description:
      'میامی-دید با راکستار قرارداد ۹۷۵ هزار دلاری بسته و ۲۲ سپتامبر تابلوی Welcome to Vice City را با هلیکوپتر روی Kaseya Center گذاشته.',
    h1: 'تابلوی Vice City رفت روی سقف سالن Heat میامی',
    image: `${SITE}/blog-media/gta6-miami-vice-city-sign.webp`,
    paragraphs: [
      'میامی هرالد نوشته شهرستان Miami-Dade با راکستار قرارداد ۹۷۵ هزار دلاری بسته و ۲۲ سپتامبر هلیکوپتر حروف Welcome to Vice City را روی سقف Kaseya Center گذاشته.',
      'شهردار قرارداد را ۱۰ سپتامبر امضا کرده. کمیسر و کلانتر گفته‌اند شهرستان نباید از بازی‌ای که خشونت به پلیس را نشان می‌دهد پول دربیاورد.',
      'گیت فرودگاه و دریچهٔ خیابان فقط پیشنهاد ارائه بوده. فوربس نوشته فرودگاه رد شده؛ هرالد این رد را در گزارش قرارداد نیاورده.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-heat-پلیس', label: 'بعد از فرار تموم نمی‌شه؛ پلیس ولت نمی‌کنه' },
    ],
    faq: [
      {
        q: 'تابلوی Welcome to Vice City واقعاً نصب شده؟',
        a: 'آره؛ میامی هرالد نوشته ۲۲ سپتامبر ۲۰۲۶ هلیکوپتر حروف را روی سقف Kaseya Center گذاشته.',
      },
      {
        q: 'فرودگاه میامی هم تابلو خورده؟',
        a: 'خیر؛ گیت فرودگاه و دریچهٔ خیابان فقط تو ارائهٔ دفتر شهردار بوده.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-پوستر-فروشگاه',
    title: 'پوستر GTA 6 رفت روی دیوار فروشگاه بریتانیا | Coremega',
    description:
      'RockstarINTEL نوشته ۲۳ سپتامبر پوستر A1 بازی GTA 6 در فروشگاه‌هایی مثل Smyths دیده شده. ۶۷٫۹۹ پوند مال همان قفسه است، نه ایران.',
    h1: 'پوستر GTA 6 رفت روی دیوار فروشگاه بریتانیا',
    image: `${SITE}/blog-media/gta6-retail-case.webp`,
    paragraphs: [
      'RockstarINTEL ۲۳ سپتامبر ۲۰۲۶ نوشته پوستر A1 در فروشگاه‌هایی مثل Smyths دیده شده. ردهٔ PEGI 18 روی پوستر موقت است.',
      'پیش‌خرید کد داخل جعبه آنجا ۶۷٫۹۹ پوند است و از ۱۲ نوامبر تحویل می‌شود. این قیمت ایران نیست. عرضهٔ بازی ۱۹ نوامبر ۲۰۲۶ است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-تابلو-vice-city-میامی', label: 'تابلوی Vice City روی سقف میامی' },
    ],
    faq: [
      {
        q: 'پوستر GTA 6 واقعاً تو فروشگاه بوده؟',
        a: 'آره؛ RockstarINTEL ۲۳ سپتامبر ۲۰۲۶ نوشته پوستر A1 در فروشگاه‌هایی مثل Smyths دیده شده.',
      },
      {
        q: '۶۷٫۹۹ پوند قیمت ایران است؟',
        a: 'خیر؛ این پیش‌خرید کد داخل جعبه در Smyths است. قیمت اکانت ایران را همان روز از جدول مقایسه ببین.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-جعبه-کد-دانلود',
    title: 'جعبه فیزیکی GTA 6 دیسک ندارد؛ فقط کد دانلود | Coremega',
    description:
      'جعبه فیزیکی GTA 6 دیسک ندارد. از حدود ۱۲ نوامبر کد داخل جعبه را فعال کن تا پیش‌لود باز شود.',
    h1: 'جعبه فیزیکی GTA 6 دیسک ندارد؛ فقط کد دانلود',
    image: `${SITE}/blog-media/gta6-code-inbox-cover.webp`,
    paragraphs: [
      'جعبه فیزیکی GTA 6 دیسک ندارد و داخلش کد دانلود است. از حدود ۱۲ نوامبر در خرده‌فروشی‌ها دیده می‌شود.',
      'بعد از فعال‌سازی کد، پیش‌لود دیجیتال باز می‌شود. روز عرضه هنوز ۱۹ نوامبر ۲۰۲۶ است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-پیش-لود-شروع-شد', label: 'پیش‌لود شروع شد' },
    ],
    faq: [
      {
        q: 'جعبه فیزیکی GTA 6 دیسک دارد؟',
        a: 'خیر؛ داخل جعبه کد دانلود است، نه دیسک کامل بازی.',
      },
      {
        q: 'با کد داخل جعبه می‌شود پیش‌لود کرد؟',
        a: 'آره؛ بعد از فعال‌سازی کد، همان مسیر پیش‌لود دیجیتال باز می‌شود.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-پیش-لود-شروع-شد',
    title: 'پیش‌لود GTA 6 باز شد؛ حدود ۲۱۲ گیگ جا بگذار | Coremega',
    description:
      'از ۱۰ نوامبر پیش‌لود GTA 6 روی PS5 و Xbox Series X|S باز است. حدود ۲۱۲ گیگ جا می‌خواهد و بازی ۱۹ نوامبر آنلاک می‌شود.',
    h1: 'پیش‌لود GTA 6 باز شد؛ حدود ۲۱۲ گیگ جا بگذار',
    image: `${SITE}/blog-media/gta6-side-club.webp`,
    paragraphs: [
      'PlayStation Blog و Xbox Wire ۱۰ نوامبر نوشته‌اند پیش‌لود GTA 6 برای پیش‌خرید دیجیتال باز است.',
      'حدود ۲۱۲ گیگابایت جا می‌خواهد. آنلاک همان ۱۹ نوامبر است؛ پیش‌لود فقط دانلود را جلو می‌اندازد.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-تریلر-پیش-لود', label: 'تریلر Pre-Load Now' },
    ],
    faq: [
      {
        q: 'پیش‌لود GTA 6 شروع شده؟',
        a: 'آره؛ از ۱۰ نوامبر ۲۰۲۶ روی PS5 و Xbox Series X|S برای پیش‌خرید دیجیتال باز است.',
      },
      {
        q: 'با پیش‌لود زودتر از ۱۹ نوامبر بازی باز می‌شود؟',
        a: 'خیر؛ پیش‌لود فقط دانلود را جلو می‌اندازد. آنلاک همان ۱۹ نوامبر است.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-تریلر-پیش-لود',
    title: 'تریلر پیش‌لود GTA 6 آمد؛ فوتیج تازه ۳۰ ثانیه‌ای | Coremega',
    description:
      'راکستار ۱۰ نوامبر تریلر Pre-Load Now را داد. حدود ۳۰ ثانیه است، فوتیج تازه دارد و آهنگ Blood in Your Eyes از Tove Lo روی آن است.',
    h1: 'تریلر پیش‌لود GTA 6 آمد؛ فوتیج تازه ۳۰ ثانیه‌ای',
    image: `${SITE}/blog-media/gta6-preload-trailer-poster.webp`,
    paragraphs: [
      'راکستار ۱۰ نوامبر تریلر Pre-Load Now را منتشر کرد. حدود ۳۰ ثانیه است و فوتیج تازه‌اش SWAT و کلاب را نشان می‌دهد.',
      'آهنگ Blood in Your Eyes از Tove Lo است. این اسپات کوتاه پیش‌لود است، نه تریلر لانچ ۱۵ اکتبر.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-پیش-لود-شروع-شد', label: 'پیش‌لود شروع شد' },
    ],
    faq: [
      {
        q: 'تریلر Pre-Load Now آمده؟',
        a: 'آره؛ راکستار ۱۰ نوامبر ۲۰۲۶، ۱۹ آبان، منتشرش کرد.',
      },
      {
        q: 'این همان تریلر لانچ ۱۵ اکتبر است؟',
        a: 'خیر؛ اسپات کوتاه پیش‌لود است. تریلر لانچ جدا بود.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه',
    title: 'GTA 6: پیش‌لود ۱۲ نوامبر، قیمت ۷۹٫۹۹ دلار، کد داخل جعبه | Coremega',
    description:
      'Game Informer نوشته GTA 6 روز ۱۹ نوامبر می‌آد و پیش‌لود از ۱۲ نوامبر باز می‌شه. Standard ۷۹٫۹۹ دلار، Ultimate ۹۹٫۹۹ دلار، و جعبهٔ فیزیکی فقط کد دانلود داره.',
    h1: 'GTA 6: پیش‌لود ۱۲ نوامبر، قیمت ۷۹٫۹۹ دلار، کد داخل جعبه',
    image: `${SITE}/blog-media/gta6-official-cover.webp`,
    paragraphs: [
      'GTA 6 روز ۱۹ نوامبر ۲۰۲۶ روی PS5 و Xbox Series X|S می‌آد. پیش‌لود دیجیتال و کد داخل جعبهٔ فیزیکی از ۱۲ نوامبر فعال می‌شه.',
      'Standard ۷۹٫۹۹ و Ultimate ۹۹٫۹۹ دلار است. نسخهٔ فیزیکی دیسک نداره و فقط کد دانلود داخل جعبه است. PC تاریخ نداره.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-pc-استریم-انحصاری-نیست', label: 'GTA 6 روی PC نمیاد' },
    ],
    faq: [
      {
        q: 'GTA 6 همان ۱۹ نوامبر می‌آد؟',
        a: 'آره؛ راکستار تو بیانیهٔ ۲۶ اوت هم همان ۱۹ نوامبر ۲۰۲۶ رو تأیید کرد.',
      },
      {
        q: 'نسخهٔ فیزیکی دیسک داره؟',
        a: 'خیر؛ Game Informer نوشته داخل جعبه فقط کد دانلوده.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-pc-استریم-انحصاری-نیست',
    title: 'GTA 6 روی PC نمیاد؛ استریم Xbox هم انحصاری نیست | Coremega',
    description:
      'Matthew Ball از Xbox گفته GTA 6 استریم انحصاری نمی‌گیره و روی PC هم استریم نمی‌شه. راکستار هنوز برای PC تاریخی نداده.',
    h1: 'GTA 6 روی PC نمیاد؛ استریم Xbox هم انحصاری نیست',
    image: `${SITE}/blog-media/gta6-jason-lucia-chase.webp`,
    paragraphs: [
      'Matthew Ball از Xbox ۷ اکتبر گفت GTA 6 ۱۹ نوامبر روی Xbox می‌آد، ولی استریم انحصاری نمی‌شه و روی PC هم استریم نمی‌شه.',
      'راکستار تا ۷ اکتبر درباره نسخهٔ PC چیزی اعلام نکرده. برای ۱۹ نوامبر مسیر PS5 یا Xbox Series X|S است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه', label: 'پیش‌لود، قیمت و کد داخل جعبه' },
    ],
    faq: [
      {
        q: 'GTA 6 روز اول روی PC می‌آد؟',
        a: 'خیر؛ بازی ۱۹ نوامبر فقط روی PS5 و Xbox Series X|S عرضه می‌شه و برای PC تاریخی اعلام نشده.',
      },
      {
        q: 'Xbox استریم انحصاری GTA 6 رو گرفته؟',
        a: 'خیر؛ Matthew Ball ۷ اکتبر گفت بازی استریم انحصاری نمی‌شه.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا',
    title: 'راکستار از Jason و Lucia گفت؛ رؤیای آمریکایی‌شون کوچیکه | Coremega',
    description:
      'مصاحبهٔ LOVE Magazine با نویسنده‌ها و مدیرهای راکستار: Lucia موتور رابطه است، Jason ترمز، و Raul مربی‌شونه. رؤیای این دو نفر یه خونه و وام صفره.',
    h1: 'راکستار از Jason و Lucia گفت؛ رؤیای آمریکایی‌شون کوچیکه',
    image: `${SITE}/blog-media/gta6-jason-lucia-sunset.webp`,
    paragraphs: [
      'GTAVice نوشته Rob Nelson، Aaron Garbut، Rupert Humphries و چند نویسندهٔ راکستار برای شمارهٔ ۲۷ مجلهٔ LOVE درباره GTA 6 حرف زدن.',
      'Humphries گفته رؤیای آمریکایی امروز متواضع‌تره: یه خونه برای خانواده و وام‌های پرداخت‌شده. Lucia موتور رابطه است و Jason ترمزش. Raul مربی این دو نفره.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-اسلحه-npc', label: 'اسلحه و واکنش NPCها' },
    ],
    faq: [
      {
        q: 'Lucia تو GTA 6 اهل Liberty City است؟',
        a: "آره؛ Alexa D'Agostino تو مصاحبهٔ LOVE گفته زادگاه Lucia، Liberty City است.",
      },
      {
        q: 'Jason و Lucia دنبال پول زیادن؟',
        a: 'خیر؛ Humphries گفته رؤیای آمریکایی امروز متواضع‌تره: یه خونه برای خانواده و وام‌های پرداخت‌شده.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-تریلر-لانچ',
    title: 'تریلر لانچ GTA 6 اومد؛ مو بلند Jason و پابند Lucia | Coremega',
    description:
      'راکستار ۱۵ اکتبر تریلر لانچ GTA 6 را داد. آهنگ Flower in a Hurricane روی آلبوم رسمی می‌آید و بازی همان ۱۹ نوامبر است.',
    h1: 'تریلر لانچ GTA 6 اومد؛ مو بلند Jason و پابند Lucia',
    image: `${SITE}/blog-media/gta6-launch-keyart.webp`,
    paragraphs: [
      'راکستار ۱۵ اکتبر ۲۰۲۶ تریلر لانچ GTA 6 را داد. GamesRadar نوشته آهنگ تازه Flower in a Hurricane است و روی آلبوم رسمی می‌آید.',
      'Jason مو بلند دارد و از خروج از ارتش حرف می‌زند. Lucia پابند الکترونیکی دارد. تریلر روی PS5 ضبط شده و بازی ۱۹ نوامبر روی PS5 و Xbox Series X|S است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا', label: 'مصاحبهٔ LOVE' },
    ],
    faq: [
      {
        q: 'تریلر لانچ GTA 6 اومده؟',
        a: 'آره؛ راکستار ۱۵ اکتبر ۲۰۲۶، ۲۳ مهر، داده.',
      },
      {
        q: 'تاریخ انتشار عوض شد؟',
        a: 'خیر؛ همان ۱۹ نوامبر ۲۰۲۶ روی PS5 و Xbox Series X|S است.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-تبلیغ-تلویزیون',
    title: 'تبلیغ تلویزیونی GTA 6 آمد؛ همان تریلر با فریم اضافه | Coremega',
    description:
      'از ۲۰ اکتبر تبلیغ تلویزیونی GTA 6 وسط بازی‌های NBA پخش شد. دو کات از تریلر لانچ است و تاریخ ۱۹ نوامبر سر جاست.',
    h1: 'تبلیغ تلویزیونی GTA 6 آمد؛ همان تریلر با فریم اضافه',
    image: `${SITE}/blog-media/gta6-tv-billboard.webp`,
    paragraphs: [
      'از ۲۰ اکتبر تبلیغ تلویزیونی GTA 6 وسط بازی‌های NBA پخش شد. Polygon نوشته این همان تریلر لانچ است، در دو کات.',
      'کات کوتاه صحنه‌های دوش را بریده. کات بلندتر آن‌ها را نگه داشته و لوگوی Xbox ندارد. بازی همان ۱۹ نوامبر است.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-تریلر-لانچ', label: 'تریلر لانچ ۱۵ اکتبر' },
    ],
    faq: [
      {
        q: 'تبلیغ تلویزیونی همان تریلر لانچ است؟',
        a: 'آره؛ دو کات از تریلر ۱۵ اکتبر است، نه یک ویدیوی تازه.',
      },
      {
        q: 'تاریخ ۱۹ نوامبر عوض شد؟',
        a: 'خیر؛ همان ۱۹ نوامبر ۲۰۲۶ روی PS5 و Xbox Series X|S است.',
      },
    ],
  },
  {
    path: '/blog/خبر-fc-27-ریست-امتیاز-grounds',
    title: 'امتیاز The Grounds فیفا ۲۷ ریست شد؛ سطح سر جاست | Coremega',
    description:
      'EA ۱۹ اکتبر گفت هزینهٔ بعضی امتیازهای The Grounds غلط بوده. امتیاز خرج‌شده تا ظهر ۳۰ مهر ریست می‌شود و سطح می‌ماند.',
    h1: 'امتیاز The Grounds فیفا ۲۷ ریست شد؛ سطح سر جاست',
    image: `${SITE}/blog-media/fc27-grounds-archetypes.webp`,
    paragraphs: [
      'EA ۱۹ اکتبر گفته هزینهٔ بعضی امتیازهای The Grounds غلط بوده. ریست تا ۳۰ مهر، حدود ۱۲:۳۰ ظهر به وقت تهران است.',
      'سطح و کل امتیاز هر آرکیتایپ می‌ماند. اگر قبلاً Pro ساخته باشی، ۵٬۰۰۰ Club Coin و یک ضریب ۱٫۷۵ برای ۶ بازی می‌گیری.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'جدول قیمت اکانت FC 27' },
      { href: '/guides/fc-27', label: 'راهنمای فیفا ۲۷' },
    ],
    faq: [
      {
        q: 'امتیازهای خرج‌شده پاک می‌شود؟',
        a: 'آره؛ باید دوباره پخش‌شان کنی. سطح و کل امتیاز هر آرکیتایپ می‌ماند.',
      },
      {
        q: 'باید Pro را از اول بسازم؟',
        a: 'خیر؛ همان Pro می‌ماند و فقط چینش امتیاز عوض می‌شود.',
      },
    ],
  },
  {
    path: '/blog/خبر-modern-warfare-4-لانچ',
    title: 'Modern Warfare 4 آمد؛ کمپین و DMZ از ۲۳ اکتبر | Coremega',
    description:
      'Activision ۲۳ اکتبر Modern Warfare 4 را منتشر کرد. روی PS5 و Xbox Series و PC و Switch 2 است و روز اول Game Pass نیست.',
    h1: 'Modern Warfare 4 آمد؛ کمپین و DMZ از ۲۳ اکتبر',
    image: `${SITE}/blog-media/mw4-launch-tout.webp`,
    paragraphs: [
      'Activision ۲۳ اکتبر گفته Modern Warfare 4 منتشر شده. کمپین، ۲۰ نقشهٔ مولتی‌پلیر و حالت DMZ در Hajin همان روز باز است.',
      'پلتفرم‌ها PS5، Xbox Series X|S، PC و Switch 2 است. تا تعطیلات ۲۰۲۷ روی Game Pass نمی‌آید.',
    ],
    links: [
      { href: '/game/ps-call-of-duty-modern-warfare-4-2026', label: 'جدول قیمت Modern Warfare 4' },
    ],
    faq: [
      {
        q: 'Modern Warfare 4 آمده؟',
        a: 'آره؛ Activision ۲۳ اکتبر ۲۰۲۶، ۱ آبان، گفته بازی منتشر شده.',
      },
      {
        q: 'روز اول روی Game Pass است؟',
        a: 'خیر؛ تا تعطیلات ۲۰۲۷ روی Game Pass نمی‌آید.',
      },
    ],
  },
  {
    path: '/blog/خبر-aion-2-رایگان-استیم',
    title: 'Aion 2 رایگان اومد؛ روز اول بالای ۴۰۰ هزار نفر | Coremega',
    description:
      'Aion 2 از ۵ اکتبر روی استیم رایگان شد و NC گفته روز اول بالای ۴۰۰ هزار نفر همزمان بودن. فقط PC است.',
    h1: 'Aion 2 رایگان اومد؛ روز اول بالای ۴۰۰ هزار نفر',
    image: `${SITE}/blog-media/aion2-boss.webp`,
    paragraphs: [
      'NC گفته Aion 2 روز اول لانچ رسمی بالای ۴۰۰ هزار نفر همزمان داشته. ارلی‌اکسس از ۳۰ سپتامبر باز بود و پیکش از ۱۷۰ هزار رد شد.',
      'بازی MMORPG رایگان روی PC است. پرواز محور جنگ است و زیر آب هم می‌شود رفت. استیم نوشته بعضی آیکون‌ها و کارت‌های Arcana با هوش مصنوعی ساخته شده‌اند.',
    ],
    links: [{ href: 'https://store.steampowered.com/app/3393110/AION_2/', label: 'صفحهٔ استیم Aion 2' }],
    faq: [
      {
        q: 'Aion 2 رایگانه؟',
        a: 'آره؛ دانلود از استیم رایگان است. خرید داخل بازی دارد.',
      },
      {
        q: 'روی PlayStation هست؟',
        a: 'خیر؛ صفحهٔ استیم فقط ویندوز را نوشته.',
      },
    ],
  },
  {
    path: '/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد',
    title: 'FC 27 نمرهٔ ۷۵ گرفت؛ منتقدها راضی، کاربرها نه | Coremega',
    description:
      'متاکریتیک ۷۵ از ۵۸ نقد داده، اما نمرهٔ کاربرها ۲٫۳ است و ۸۰٪ منفی. ایراد اصلی: The Grounds کم‌عمق، باگ و مونتایزیشن.',
    h1: 'FC 27 نمرهٔ ۷۵ گرفت؛ منتقدها راضی، کاربرها نه',
    image: `${SITE}/blog-media/fc27-standard-keyart.webp`,
    paragraphs: [
      'متاکریتیک تا ۷ اکتبر ۲۰۲۶ برای FC 27 نمرهٔ ۷۵ از ۵۸ نقد ثبت کرده. نمرهٔ کاربر ۲٫۳ از ۱۰ است و ۸۰٪ از ۱۷۹ رای منفیه.',
      'منتقدها گیم‌پلی و Ultimate Team رو ستودن؛ ایراد اصلی The Grounds کم‌عمق، باگ‌ها و مونتایزیشن بوده. عدد فروش و بازیکن Steam تخمین سایت Raijin است.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'جدول قیمت اکانت FC 27' },
      { href: '/guides/fc-27', label: 'راهنمای فیفا ۲۷' },
      { href: '/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم', label: 'آپدیت v1.0.4 و فصل دوم' },
    ],
    faq: [
      {
        q: 'کاربرها هم از FC 27 راضی‌ان؟',
        a: 'خیر؛ نمرهٔ کاربر متاکریتیک ۲٫۳ از ۱۰ است و ۸۰٪ از ۱۷۹ رای منفیه.',
      },
      {
        q: 'فروش Steam رسمی اعلام شده؟',
        a: 'خیر؛ ۱٫۵ میلیون نسخه تخمین سایت Raijin است، نه آمار EA.',
      },
    ],
  },
  {
    path: '/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم',
    title: 'آپدیت v1.0.4 فیفا ۲۷ اومد؛ فصل دوم ۲۲ اکتبر شروع می‌شه | Coremega',
    description:
      'EA ۷ اکتبر v1.0.4 رو داد؛ بدون تغییر بالانس، فقط باگ Ultimate Team و Career و The Grounds. فصل اول ۲۲ اکتبر تموم می‌شه و فصل دوم تا ۳ دسامبر می‌آد.',
    h1: 'آپدیت v1.0.4 فیفا ۲۷ اومد؛ فصل دوم ۲۲ اکتبر شروع می‌شه',
    image: `${SITE}/blog-media/fc27-title-update.webp`,
    paragraphs: [
      'EA روز ۷ اکتبر آپدیت v1.0.4 رو برای FC 27 داد و نوشته هیچ تغییر بالانس و تنظیم گیم‌پلی نداره. باگ Ultimate Team، The Grounds و Career درست شده.',
      'فصل اول Ones to Watch تا ۲۲ اکتبر ادامه داره. فصل دوم ۲۲ اکتبر شروع می‌شه و تا ۳ دسامبر می‌ره.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'جدول قیمت اکانت FC 27' },
      { href: '/guides/fc-27', label: 'راهنمای فیفا ۲۷' },
      { href: '/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد', label: 'امتیاز متاکریتیک و نقد کاربرها' },
    ],
    faq: [
      {
        q: 'آپدیت v1.0.4 بالانس بازی رو عوض کرده؟',
        a: 'خیر؛ EA صریح نوشته این آپدیت هیچ تغییر بالانس و تنظیم گیم‌پلی نداره.',
      },
      {
        q: 'فصل دوم ۲۲ اکتبر شروع می‌شه؟',
        a: 'آره؛ فصل اول تا ۲۲ اکتبر ۲۰۲۶ است و فصل دوم از همان روز تا ۳ دسامبر ادامه داره.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-آلبوم-the-album',
    title: 'لیست آهنگ GTA 6؛ پخش آهنگ GTA 6 این‌جاست | Coremega',
    description:
      'لیست آهنگ GTA 6 و پخش آهنگ GTA 6 همین صفحه است. فایل دانلود آهنگ‌های GTA 6 این‌جا نیست؛ اسم‌ها و دکمهٔ پخش هست.',
    h1: 'لیست آهنگ GTA 6؛ پخش آهنگ GTA 6 این‌جاست',
    image: `${SITE}/blog-media/gta6-the-album-cover.webp`,
    paragraphs: [
      'لیست آهنگ GTA 6 و پخش آهنگ GTA 6 همین صفحه است. فایل دانلود آهنگ‌های GTA 6 این‌جا نیست.',
      'هفتاد و هشت اسم از Hot Together تا HUSTLER FREESTYLE 1 آمده. راکستار این لیست را به‌عنوان رادیو بازی نداده.',
    ],
    links: [
      { href: '/landing/gta6', label: 'خوشه اصلی جی‌تی‌ای ۶' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-تابلو-vice-city-میامی', label: 'تابلوی Vice City روی سقف میامی' },
    ],
    faq: [
      {
        q: 'دانلود آهنگ‌های GTA 6 اینجاست؟',
        a: 'خیر؛ فایل دانلود این صفحه نیست. لیست آهنگ GTA 6 و پخش آهنگ GTA 6 همین‌جاست.',
      },
      {
        q: 'Hot Together تو تریلر بوده؟',
        a: 'آره؛ تریلر دوم GTA 6 با The Pointer Sisters همین آهنگ را پخش کرده.',
      },
    ],
  },
  {
    path: '/blog/خبر-dune-awakening-تک-نفره',
    title: 'Dune: Awakening تک‌نفره می‌شه؛ Last of Us نیست | Coremega',
    description:
      'گیمزرادار از حرف Joel Bylos در Gamescom نوشته: حالت تک‌نفره Dune: Awakening برای بقای تنها خوب است، نه جایگزینی The Last of Us.',
    h1: 'Dune: Awakening تک‌نفره می‌شه؛ Last of Us نیست',
    image: `${SITE}/media/blog/cover-2f68af42a8-6e2cedeb36.webp`,
    paragraphs: [
      'Funcom حالت تک‌نفره Dune: Awakening را کنار عرضه کنسول می‌آورد. Bylos گفته اگر دنبال بقای تنها باشی اوکی است.',
      'اگر انتظار The Last of Us داشته باشی ژانر را قاطی کرده‌ای. ساخت تجربه لوکال از جهان سرورمحور سخت بوده.',
      'این مصاحبه است نه لیک. عدد تومان نمی‌سازیم. قیمت اکانت را از جدول مقایسه ببین.',
    ],
    links: [
      { href: '/game/ps-dune-awakening', label: 'جدول قیمت Dune: Awakening' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
    ],
    faq: [
      {
        q: 'حالت تک‌نفره مثل The Last of Us است؟',
        a: 'نه. Bylos به روایت گیمزرادار گفته اگر دنبال بقای تنها باشی اوکی است؛ Last of Us نیست.',
      },
    ],
  },
  {
    path: '/blog/خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد',
    title: 'Dawnwalker زد یک میلیون؛ نویسنده برای بعدی | Coremega',
    description:
      'The Blood of Dawnwalker چند روز بعد از عرضه از یک میلیون نسخه رد شد. Rebel Wolves داره برای فصل بعد نویسنده ارشد می‌گیره؛ تاریخ سیکوئل نیومده.',
    h1: 'Dawnwalker زد یک میلیون؛ نویسنده برای بعدی',
    image: `${SITE}/media/blog/cover-8bac9efbd3-839259998f.webp`,
    paragraphs: [
      'تا ۵ سپتامبر Rebel Wolves گفت فروش از یک میلیون نسخه رد شده. GamesRadar نوشته همین استودیو دنبال نویسنده ارشد برای فصل بعد است.',
      'این استخدامه، نه تریلر سیکوئل و نه تاریخ عرضه بازی دوم. آگهی شغل داستان قسمت بعد را لو نداده.',
      'عدد تومان نمی‌سازیم. مسیر خرید همان جدول قیمت اکانت قانونی است.',
    ],
    links: [
      { href: '/game/ps-the-blood-of-dawnwalker', label: 'جدول قیمت Dawnwalker' },
      { href: '/blog/barrasi-the-blood-of-dawnwalker', label: 'نقد The Blood of Dawnwalker' },
    ],
    faq: [
      {
        q: 'سیکوئل تاریخ خورده؟',
        a: 'خیر؛ فقط آگهی نویسنده ارشد برای فصل بعد است. سال و اسم بازی دوم اعلام نشده.',
      },
    ],
  },
  {
    path: '/blog/خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است',
    title: 'Battlefield 6 مود سریع Redsec می‌آره | Coremega',
    description:
      'Battlefield 6 تو Redsec مود Rapid Royale می‌آره؛ استودیو گفته نسخه سریع و کوچک Resurgence وارزون است. تاریخ فصل پنج هنوز نیومده.',
    h1: 'Battlefield 6 مود سریع Redsec می‌آره',
    image: `${SITE}/media/blog/cover-e4893b442e-14d396a11d.webp`,
    paragraphs: [
      'Eurogamer نوشته Rapid Royale نسخه Redsec از ایده Resurgence وارزون است: نقشه کوچک‌تر، دایره سریع‌تر، مسابقه کوتاه‌تر.',
      'تاریخ فصل پنج قطعی نیست؛ فقط زمستان ۲۰۲۶. ۱۵ سپتامبر مرحله آخر فصل چهار است، نه این مود.',
      'عدد تومان نمی‌سازیم. مسیر خرید همان جدول قیمت اکانت قانونی است.',
    ],
    links: [
      { href: '/game/ps-battlefield-6', label: 'جدول قیمت Battlefield 6' },
      { href: '/blog/gheymat-account-battlefield-6', label: 'راهنمای قیمت Battlefield 6' },
    ],
    faq: [
      {
        q: 'تاریخ فصل پنج Battlefield 6 قطعیه؟',
        a: 'خیر؛ Eurogamer نوشته فقط زمستان ۲۰۲۶ گفته‌ن. روز دقیق نیومده.',
      },
    ],
  },
  {
    path: '/blog/خبر-fc-27-ارلی-اکسس-امتیاز',
    title: 'فیفا ۲۷ ارلی‌اکسس ۱۸ سپتامبر؛ رای امتیاز تا ۱۰ | Coremega',
    description:
      'EA تاریخ زده: ارلی‌اکسس Ultimate از ۱۸ سپتامبر، لانچ ۲۵ سپتامبر. رای Destined for Glory تا ۱۰ سپتامبر باز است. تاریخ وب‌اپ را حدس نمی‌زنیم.',
    h1: 'فیفا ۲۷ ارلی‌اکسس ۱۸ سپتامبر؛ رای امتیاز تا ۱۰',
    image: `${SITE}/blog-media/fc27-early-access-cover.webp`,
    paragraphs: [
      'صفحهٔ ادیشن EA نوشته ارلی‌اکسس Ultimate و Ultimate Plus از ۱۸ سپتامبر شروع می‌شود. لانچ جهانی ۲۵ سپتامبر ۲۰۲۶ است.',
      'رای Destined for Glory تا ۱۰ سپتامبر ساعت ۸ صبح به وقت پسیفیک باز است. آپدیت نهایی امتیاز را EA برای سپتامبر گفته؛ روز دقیق نمی‌سازیم.',
      'استاندارد ارلی‌اکسس ندارد. تاریخ وب‌اپ حدس است. عدد تومان نمی‌سازیم. مسیر خرید همان جدول قیمت اکانت قانونی است.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'جدول قیمت اکانت FC 27' },
      { href: '/guides/fc-27', label: 'راهنمای فیفا ۲۷' },
      { href: '/blog/gheymat-account-fc-27', label: 'راهنمای خرید اکانت FC 27' },
    ],
    faq: [
      {
        q: 'ارلی‌اکسس فیفا ۲۷ کی است؟',
        a: 'به گفته EA از ۱۸ سپتامبر برای Ultimate و Ultimate Plus، تا هفت روز. لانچ همه ادیشن‌ها ۲۵ سپتامبر است.',
      },
    ],
  },
  {
    path: '/blog/خبر-fc-27-lite-رایگان',
    title: 'فیفا ۲۷ Lite رایگانه؛ Kick-Off است نه کل بازی | Coremega',
    description:
      'EA نسخهٔ رایگان FC 27 Lite را روز لانچ ۲۵ سپتامبر ساعت ۱۶ UTC می‌آورد. Kick-Off هست؛ بازی کامل نیست.',
    h1: 'فیفا ۲۷ Lite رایگانه؛ Kick-Off است نه کل بازی',
    image: `${SITE}/blog-media/fc27-lite-cover.webp`,
    paragraphs: [
      'صفحهٔ ادیشن EA نوشته FC 27 Lite دانلود رایگان روز لانچ است. چند مود انتخابی مثل Kick-Off را می‌شود زد و بعد ارتقا داد.',
      '۲۵ سپتامبر ساعت ۱۶ UTC روی پلی‌استیشن، Xbox و فروشگاه‌های PC می‌آید. Switch تو لیست Lite نیست. ارلی‌اکسس ۱۸ سپتامبر مال Ultimate است، نه Lite.',
      'Lite با تریال ۱۰ ساعته EA Play یکی نیست. Ultimate Team را EA برای Lite ننوشته.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'جدول قیمت اکانت FC 27' },
      { href: '/guides/fc-27', label: 'راهنمای فیفا ۲۷' },
      { href: '/blog/خبر-fc-27-ارلی-اکسس-امتیاز', label: 'ارلی‌اکسس ۱۸ سپتامبر' },
    ],
    faq: [
      {
        q: 'فیفا ۲۷ رایگان می‌شود؟',
        a: 'آره؛ Lite رایگان دانلود می‌شود. بازی کامل نیست.',
      },
      {
        q: 'از ۱۸ سپتامبر Lite باز می‌شود؟',
        a: 'خیر؛ EA نوشته ۲۵ سپتامبر ساعت ۱۶ UTC.',
      },
    ],
  },
  {
    path: '/blog/barrasi-the-blood-of-dawnwalker',
    title: 'The Blood of Dawnwalker؛ روز انسان، شب خون | Coremega',
    description:
      'نقد گیمرانه The Blood of Dawnwalker با اسکرین خود بازی: روز انسان، شب خون‌آشام، سی روز برای خانواده. قیمت ساختگی نمی‌نویسیم.',
    h1: 'The Blood of Dawnwalker؛ روز انسان، شب خون',
    image: `${SITE}/blog-media/dawnwalker-town.webp`,
    paragraphs: [
      'The Blood of Dawnwalker از Rebel Wolves و Bandai Namco است. نقش Coen را می‌گیری: روز انسان، شب خون‌آشام. ساعت حدود سی روز جلو می‌رود.',
      'این مطلب ترجمهٔ نقد خارجی نیست. اسکرین‌ها از خود بازی‌اند. نمره OpenCritic اوایل سپتامبر حدود ۸۴ بود؛ نسخه PC لانچ ناهموارتری داشت.',
      'Coremega فروشنده نیست. عدد تومان ثابت نمی‌نویسیم. قیمت اکانت قانونی را همان روز در جدول مقایسه کن.',
    ],
    links: [
      { href: '/game/ps-the-blood-of-dawnwalker', label: 'جدول قیمت Dawnwalker' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
    ],
    faq: [
      {
        q: 'قیمت اکانت قانونی Dawnwalker چقدر است؟',
        a: 'یک عدد ثابت نمی‌نویسیم. همان روز جدول فروشگاه‌ها را در صفحه بازی مقایسه کن.',
      },
    ],
  },
  {
    path: '/blog/khabar-dawnwalker-boss-dadgah',
    title: 'باس‌های دادگاه در The Blood of Dawnwalker | Coremega',
    description:
      'آمبروس، باکیر و زانته در دادگاه Dawnwalker. ترتیب و ترفند بدون اسپویل. قیمت اکانت را از جدول مقایسه کن.',
    h1: 'باس‌های دادگاه در The Blood of Dawnwalker',
    image: `${SITE}/blog-media/dawnwalker-court.webp`,
    paragraphs: [
      'دادگاه خون‌آشام چهار رئیس دارد. سه‌تا را وسط کمپین با خراب‌کاری در قلمروشان به خشم می‌کشی؛ برنسیس دیرتر می‌آید.',
      'کورمگا فروشنده نیست. هاب خرید جدول قیمت The Blood of Dawnwalker است.',
    ],
    links: [
      { href: '/game/ps-the-blood-of-dawnwalker', label: 'جدول قیمت Dawnwalker' },
      { href: '/blog/barrasi-the-blood-of-dawnwalker', label: 'نقد گیمرانه Dawnwalker' },
      { href: '/blog/khabar-dawnwalker-infamy-ahkam', label: 'احکام Infamy' },
    ],
  },
  {
    path: '/blog/khabar-dawnwalker-infamy-ahkam',
    title: 'احکام Infamy دادگاه در The Blood of Dawnwalker | Coremega',
    description:
      'Infamy یعنی چقدر عملیات دادگاه را به‌هم زدی. احکام می‌مانند. قیمت اکانت را از جدول Coremega ببین.',
    h1: 'احکام Infamy دادگاه در The Blood of Dawnwalker',
    image: `${SITE}/blog-media/dawnwalker-nightform.webp`,
    paragraphs: [
      'هر سطح Infamy یک حکم ماندگار می‌آورد — شبیه Wanted، فقط جریمه دائمی است.',
      'کورمگا فروشنده نیست. هاب خرید جدول قیمت The Blood of Dawnwalker است.',
    ],
    links: [
      { href: '/game/ps-the-blood-of-dawnwalker', label: 'جدول قیمت Dawnwalker' },
      { href: '/blog/barrasi-the-blood-of-dawnwalker', label: 'نقد گیمرانه Dawnwalker' },
      { href: '/blog/khabar-dawnwalker-boss-dadgah', label: 'باس‌های دادگاه' },
    ],
  },
  {
    path: '/guides/fc-27',
    title: 'راهنمای فیفا ۲۷ (FC 27 / FIFA 27) | Coremega',
    description:
      'ظرفیت، ادیشن و اشتباهات رایج قبل از خرید اکانت قانونی فیفا ۲۷ — بعد قیمت را در جدول فروشگاه‌های Coremega مقایسه کنید.',
    image: `${SITE}/covers/ps-ea-fc-27-v2.webp`,
    canonicalPath: '/game/ps-ea-fc-27',
    h1: 'فیفا ۲۷ (FC 27 / FIFA 27)',
    paragraphs: [
      'اگر فیفا، فیفا ۲۷، FC 27 یا FIFA 27 را سرچ کردید، برای خرید و قیمت به صفحه مقایسه قیمت EA Sports FC 27 بروید؛ این راهنما ظرفیت و ادیشن را روشن می‌کند.',
      'Coremega فروشنده نیست. در صفحهٔ قیمت EA Sports FC 27 ظرفیت را فیلتر کنید، جدول فروشگاه‌ها را ببینید و خرید را در سایت فروشگاه تمام کنید.',
      'فیفا ۲۵ و ۲۶ همان فیفا ۲۷ نیستند. اگر در عنوان آفر عدد ۲۵ یا ۲۶ دیدی، همان را نخر.',
      'برای Ultimate Team ظرفیت ۱ (فقط آفلاین) معمولاً مناسب نیست. ادیشن استاندارد و Ultimate را قاطی نکنید.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'قیمت اکانت فیفا ۲۷' },
      { href: '/blog/خبر-fc-27-ارلی-اکسس-امتیاز', label: 'ارلی‌اکسس و رای امتیاز' },
      { href: '/blog/خبر-fc-27-lite-رایگان', label: 'فیفا ۲۷ Lite رایگان روز لانچ' },
      { href: '/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد', label: 'امتیاز متاکریتیک و نقد کاربرها' },
      { href: '/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم', label: 'آپدیت v1.0.4 و فصل دوم' },
      { href: '/blog/gheymat-account-fc-27', label: 'راهنمای خرید FC 27' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
      { href: '/guides/ps-account-capacities', label: 'ظرفیت ۱، ۲ و ۳' },
    ],
    faq: [
      {
        q: 'فیفا ۲۷ همان FC 27 است؟',
        a: 'بله. EA Sports FC 27 همان بازی‌ای است که در ایران فیفا ۲۷ یا FIFA 27 گفته می‌شود.',
      },
      {
        q: 'قیمت اکانت فیفا ۲۷ را از کجا ببینم؟',
        a: 'در صفحه مقایسه قیمت Coremega برای EA Sports FC 27.',
      },
      {
        q: 'برای Ultimate Team کدام ظرفیت بهتر است؟',
        a: 'معمولاً ظرفیت ۲ یا ۳. ظرفیت ۱ فقط آفلاین است.',
      },
      {
        q: 'فیفا ۲۵ یا ۲۶ را با فیفا ۲۷ قاطی نکنم؟',
        a: 'نه. FC 25 و FC 26 بازی‌های سال‌های قبل‌اند. قیمت فیفا ۲۷ فقط برای EA Sports FC 27 است.',
      },
    ],
  },
  {
    path: '/guides/legal-ps-accounts',
    title: 'اکانت قانونی چیست | خرید و مقایسه قیمت | Coremega',
    description:
      'اکانت قانونی یعنی مسیر خرید شفاف از فروشگاه واقعی. در Coremega قیمت و ظرفیت اکانت قانونی پلی‌استیشن و ایکس‌باکس را قبل از خرید مقایسه کنید.',
    h1: 'اکانت قانونی چیست؟',
    paragraphs: [
      'وقتی «اکانت قانونی» را سرچ می‌کنید، دنبال مسیر شفاف خرید هستید — نه ارزان‌ترین عدد مبهم. اینجا یعنی فروشگاه واقعی، ظرفیت مشخص، و مقایسهٔ قیمت قبل از پرداخت.',
      'Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قیمت و موجودی را بین فروشگاه‌ها می‌بینید و خرید را در سایت همان فروشگاه انجام می‌دهید.',
      'رتبهٔ قیمت دستکاری نمی‌شود. درآمد از مدل رفرال است. قبل از پرداخت، ظرفیت و شرایط همان فروشگاه را دوباره چک کنید.',
      'مسیر پیشنهادی: ظرفیت را بشناسید، در کاتالوگ قیمت را مقایسه کنید، سپس در فروشگاه بخرید.',
      'برای جی‌تی‌ای ۶: ادیشن و ظرفیت در راهنمای GTA 6، بعد جدول قیمت اکانت قانونی، خرید در فروشگاه آنلاین.',
    ],
    links: [
      { href: '/games', label: 'مقایسه قیمت اکانت قانونی' },
      { href: '/guides/kharid-account-ps5', label: 'خرید اکانت PS5' },
      { href: '/guides/ps-account-capacities', label: 'ظرفیت ۱، ۲ و ۳' },
      { href: '/landing/gta6', label: 'راهنمای GTA 6' },
      { href: '/game/ps-gta6', label: 'جدول قیمت اکانت قانونی GTA 6' },
      { href: '/blog', label: 'راهنمای خرید در بلاگ' },
      { href: '/about', label: 'درباره Coremega' },
    ],
    faq: [
      {
        q: 'اکانت قانونی چیست؟',
        a: 'اکانتی با مسیر فروشگاه معتبر و ظرفیت شفاف؛ در مقابل گزینه‌های مبهم با ریسک قطع دسترسی.',
      },
      {
        q: 'Coremega اکانت می‌فروشد؟',
        a: 'خیر. شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است؛ خرید در سایت فروشگاه انجام می‌شود.',
      },
      {
        q: 'قبل از خرید چه چیزی را چک کنم؟',
        a: 'نوع ظرفیت، موجودی، شرایط فروشگاه و قیمت نهایی را در صفحهٔ محصول همان فروشگاه دوباره بررسی کنید.',
      },
    ],
  },
  {
    path: '/guides/kharid-account-ps5',
    title: 'خرید اکانت PS5 | مقایسه قیمت قانونی | Coremega',
    description:
      'خرید اکانت PS5 را قبل از پرداخت مقایسه کنید: قیمت اکانت قانونی پلی‌استیشن ۵، ظرفیت ۱ و ۲ و ۳، و لینک فروشگاه‌های واقعی در Coremega.',
    h1: 'خرید اکانت PS5',
    paragraphs: [
      'اگر دنبال خرید اکانت PS5 هستید، اول قیمت و ظرفیت را مقایسه کنید بعد بخرید. Coremega فروشگاه نیست؛ قیمت اکانت قانونی پلی‌استیشن ۵ را بین فروشگاه‌های واقعی یک‌جا نشان می‌دهد.',
      'خرید اکانت قانونی PS5 یعنی اکانت با ظرفیت مشخص از فروشگاه واقعی — نه دیسک و نه گزینهٔ هکی مبهم. ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین است.',
      'مسیر پیشنهادی: ظرفیت را انتخاب کنید، در کاتالوگ قیمت را مقایسه کنید، سپس با لینک مشاهده در فروشگاه خرید را آنجا تمام کنید. رتبهٔ قیمت دستکاری نمی‌شود.',
      'برای بازی‌های پرطرفدار مثل جی‌تی‌ای ۶، اسپایدرمن ۲، Battlefield 6 و Borderlands 4 صفحهٔ همان بازی را باز کنید و جدول فروشگاه را ببینید.',
    ],
    links: [
      { href: '/games', label: 'مقایسه قیمت بازی‌های PS5' },
      { href: '/guides/ps-account-capacities', label: 'ظرفیت ۱، ۲ و ۳' },
      { href: '/guides/legal-ps-accounts', label: 'اکانت قانونی چیست؟' },
      { href: '/game/ps-gta6', label: 'قیمت اکانت GTA 6' },
      { href: '/game/ps-spiderman2', label: 'اسپایدرمن ۲' },
      { href: '/blog/checklist-kharid-account-ghanooni', label: 'چک‌لیست خرید اکانت قانونی' },
    ],
    faq: [
      {
        q: 'خرید اکانت PS5 یعنی چه؟',
        a: 'تهیهٔ اکانت قانونی بازی پلی‌استیشن ۵ از فروشگاه واقعی با ظرفیت مشخص. در Coremega قیمت را مقایسه می‌کنید و خرید را در سایت فروشگاه تمام می‌کنید.',
      },
      {
        q: 'Coremega اکانت PS5 می‌فروشد؟',
        a: 'خیر. شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است؛ خرید در سایت همان فروشگاه انجام می‌شود.',
      },
      {
        q: 'برای خرید اکانت PS5 کدام ظرفیت را بگیرم؟',
        a: 'ظرفیت ۲ برای بیشتر گیمرها مناسب است. ظرفیت ۱ فقط آفلاین و ظرفیت ۳ فقط آنلاین است.',
      },
    ],
  },
  {
    path: '/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    title: 'جزئیات تازه GTA 6؛ بنزین، قطار و پلیس دقیق‌تر | Coremega',
    description:
      'نمایش ۹۰ دقیقه‌ای GTA 6 برای Edge از بنزین خودرو، حمل‌ونقل عمومی، ردیابی پلیس و رابطهٔ چهارمرحله‌ای Jason و Lucia پرده برداشت.',
    h1: 'جزئیات تازه GTA 6؛ بنزین، قطار و پلیس دقیق‌تر',
    image: `${SITE}/blog-media/gta6-edge-robbery.webp`,
    paragraphs: [
      'نمایش حدود ۹۰ دقیقه‌ای GTA 6 برای Edge از درجهٔ بنزین و سلامت موتور، تحویل خودرو با Scooter Bros و نگه‌داری اسلحه در صندوق پرده برداشت.',
      'پلیس ظاهر، لباس، سلاح، خودرو و دوربین مداربسته را به‌عنوان سرنخ نگه می‌دارد. اتوبوس و قطار هم قابل‌استفاده‌اند و رابطهٔ Jason و Lucia چهار سطح دارد.',
    ],
    links: [
      { href: '/landing/gta6', label: 'راهنمای GTA 6' },
      { href: '/game/ps-gta6', label: 'جدول قیمت GTA 6' },
      { href: '/blog/خبر-gta-6-تبلیغ-تلویزیون', label: 'تبلیغ تلویزیونی GTA 6' },
    ],
    faq: [
      {
        q: 'ماشین‌ها در GTA 6 بنزین تمام می‌کنند؟',
        a: 'آره؛ درجهٔ بنزین دارند، ولی طبق نمایش Edge دیر خالی می‌شوند و سوخت‌گیری سریع است.',
      },
      {
        q: 'قطار و اتوبوس قابل‌استفاده‌اند؟',
        a: 'آره؛ مسیر دارند و می‌شود با آن‌ها در Leonida جابه‌جا شد.',
      },
    ],
  },
  {
    path: '/blog/خبر-fc-27-آپدیت-بالانس-v1-2',
    title: 'آپدیت FC 27 آفساید و دفاع شروع بازی را اصلاح می‌کند | Coremega',
    description:
      'EA گفته آپدیت v1.2 در میانهٔ نوامبر اولین بالانس گیم‌پلی FC 27 را با اصلاح فول‌بک، فرار آفساید، هوش حمله و دفاع شروع بازی می‌آورد.',
    h1: 'آپدیت FC 27 آفساید و دفاع شروع بازی را اصلاح می‌کند',
    image: `${SITE}/blog-media/fc27-balance-runs.webp`,
    paragraphs: [
      'EA گفته آپدیت v1.2 در میانهٔ نوامبر اولین بالانس اصلی گیم‌پلی FC 27 را می‌آورد.',
      'فول‌بک‌ها منظم‌تر خط را نگه می‌دارند، مهاجم‌ها کمتر بی‌دلیل آفساید می‌شوند و دفاع بعد از Kick-Off بالاتر می‌ایستد.',
    ],
    links: [
      { href: '/game/ps-ea-fc-27', label: 'جدول قیمت اکانت FC 27' },
      { href: '/guides/fc-27', label: 'راهنمای فیفا ۲۷' },
      {
        href: '/blog/خبر-fc-27-ریست-امتیاز-grounds',
        label: 'ریست امتیاز The Grounds',
      },
    ],
    faq: [
      {
        q: 'آپدیت v1.2 FC 27 منتشر شده؟',
        a: 'خیر؛ EA بازهٔ میانهٔ نوامبر را اعلام کرده و تاریخ دقیق نداده.',
      },
      {
        q: 'فرارهای آفساید کمتر می‌شود؟',
        a: 'آره؛ EA گفته مهاجم‌های AI خط دفاع را بهتر می‌خوانند.',
      },
    ],
  },
  {
    path: '/blog/خبر-modern-warfare-4-آپدیت-possession',
    title: 'آپدیت Modern Warfare 4 مود Possession را اضافه کرد | Coremega',
    description:
      'آپدیت ۲۹ اکتبر MW4 مود هالووینی Possession، XP بیشتر در مولتی‌پلیر و اصلاح درآمد مأموریت‌ها و باگ‌های DMZ را اضافه کرده است.',
    h1: 'آپدیت Modern Warfare 4 مود Possession را اضافه کرد',
    image: `${SITE}/blog-media/mw4-possession-patch.webp`,
    paragraphs: [
      'آپدیت ۲۹ اکتبر مود هالووینی Possession را به پلی‌لیست Multiplayer اضافه کرده و نرخ XP چند حالت را بالا برده است.',
      'پاداش Dynamic Ops، Side Ops و تکرار Story Mission در DMZ بیشتر شده و چند باگ Hajin و خروج اصلاح شده‌اند.',
    ],
    links: [
      {
        href: '/game/ps-call-of-duty-modern-warfare-4-2026',
        label: 'جدول قیمت Modern Warfare 4',
      },
      { href: '/blog/خبر-modern-warfare-4-لانچ', label: 'خبر لانچ MW4' },
    ],
    faq: [
      {
        q: 'مود Possession به MW4 اضافه شده؟',
        a: 'آره؛ در آپدیت ۲۹ اکتبر به پلی‌لیست Multiplayer اضافه شده.',
      },
      {
        q: 'این آپدیت Season 1 است؟',
        a: 'خیر؛ این یک آپدیت پچ و پلی‌لیست است، نه معرفی کامل Season 1.',
      },
    ],
  },
  {
    path: '/blog/خبر-modern-warfare-4-حذف-تصاویر-itaewon',
    title: 'تصاویر فاجعه Itaewon از Modern Warfare 4 حذف می‌شود | Coremega',
    description:
      'Activision بابت استفاده از سه ثانیه تصویر واقعی فاجعهٔ Itaewon در MW4 عذرخواهی کرده و حذف کامل آن را برای آپدیت ۱۲ نوامبر وعده داده است.',
    h1: 'تصاویر فاجعه Itaewon از Modern Warfare 4 حذف می‌شود',
    image: `${SITE}/blog-media/mw4-itaewon-cinematic.webp`,
    paragraphs: [
      'Activision بابت استفاده از حدود سه ثانیه تصویر واقعی فاجعهٔ Itaewon در سینماتیک Modern Warfare 4 عذرخواهی کرده است.',
      'شرکت گفته تصاویر واقعی در آپدیت ۱۲ نوامبر کامل حذف می‌شوند؛ خبری از حذف مرحله یا تغییر کامل داستان نیست.',
    ],
    links: [
      {
        href: '/game/ps-call-of-duty-modern-warfare-4-2026',
        label: 'جدول قیمت Modern Warfare 4',
      },
      {
        href: '/blog/خبر-modern-warfare-4-آپدیت-possession',
        label: 'آپدیت Possession و DMZ',
      },
    ],
    faq: [
      {
        q: 'Activision عذرخواهی کرده؟',
        a: 'آره؛ ۳۰ اکتبر از خانواده‌ها و قربانیان عذرخواهی کرده.',
      },
      {
        q: 'تصاویر همین حالا حذف شده‌اند؟',
        a: 'خیر؛ حذف کامل برای آپدیت ۱۲ نوامبر اعلام شده.',
      },
    ],
  },
  {
    path: '/privacy',
    title: 'حریم خصوصی | Coremega',
    description: 'نحوهٔ جمع‌آوری و استفاده از اطلاعات در Coremega.',
    h1: 'حریم خصوصی',
    paragraphs: [
      'اطلاعات حساب (در صورت ثبت‌نام)، رویدادهای استفاده از سایت و شناسهٔ محلی مرورگر ممکن است جمع شوند. خرید در فروشگاه ثالث تحت حریم خصوصی همان فروشگاه است.',
    ],
    links: [{ href: '/contact', label: 'تماس با ما' }],
  },
  {
    path: '/terms',
    title: 'قوانین استفاده | Coremega',
    description: 'شرایط استفاده از کورمگا، شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی.',
    h1: 'قوانین استفاده',
    paragraphs: [
      'Coremega فروشندهٔ اکانت نیست. قیمت‌ها ممکن است تغییر کنند؛ قبل از پرداخت در فروشگاه جزئیات را بررسی کنید. مدل درآمد رفرال است.',
    ],
    links: [{ href: '/about', label: 'درباره ما' }],
  },
  {
    path: '/contact',
    title: 'تماس با ما | Coremega',
    description: 'راه ارتباط با تیم Coremega برای پشتیبانی و همکاری فروشگاه‌ها.',
    h1: 'تماس با ما',
    paragraphs: [
      'برای پشتیبانی از تلگرام Coremega و برای همکاری فروشگاه از صفحهٔ همکاری استفاده کنید.',
    ],
    links: [
      { href: '/partners', label: 'همکاری فروشگاه' },
      { href: '/about', label: 'درباره ما' },
    ],
  },
];

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatToman(n) {
  if (n == null || Number.isNaN(Number(n))) return null;
  try {
    return `${Number(n).toLocaleString('fa-IR')} تومان`;
  } catch {
    return `${n} تومان`;
  }
}

function jsonLdScript(obj) {
  if (!obj) return '';
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
}

function faqLd(items) {
  if (!items?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

function staticBodyHtml(page) {
  const sections = (page.sections || [])
    .map(
      (s) =>
        `<section><h2>${escapeHtml(s.h2)}</h2><p>${escapeHtml(s.p)}</p></section>`,
    )
    .join('\n');
  const paras = (page.paragraphs || [])
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('\n');
  const links = (page.links || [])
    .map(
      (l) =>
        `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`,
    )
    .join('\n');
  const faq = (page.faq || [])
    .map(
      (item) =>
        `<div><h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p></div>`,
    )
    .join('\n');
  return `
    <div id="seo-static" data-seo-static="1" style="max-width:42rem;margin:1.5rem auto;padding:0 1rem;font-family:Tahoma,Vazirmatn,sans-serif;line-height:1.8;color:#f3f3f6;background:#1b1b1d;position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%)">
      <h1 style="font-size:1.5rem;margin:0 0 1rem">${escapeHtml(page.h1 || page.title)}</h1>
      ${sections}
      ${paras}
      ${faq ? `<h2>سوالات پرتکرار</h2>${faq}` : ''}
      ${links ? `<ul>${links}</ul>` : ''}
      <p><a href="${SITE}/">Coremega</a> — مقایسه قیمت اکانت قانونی</p>
    </div>`;
}

const CAP_LABEL = {
  1: 'ظرفیت ۱ · آفلاین',
  2: 'ظرفیت ۲ · آنلاین/آفلاین',
  3: 'ظرفیت ۳ · آنلاین',
};

function offersTableHtml(g) {
  const offers = [...(g.offers || [])].sort(
    (a, b) => (Number(a.price) || 0) - (Number(b.price) || 0),
  );
  if (!offers.length) return '';
  const bestId = g.bestOffer?.storeId;
  const rows = offers
    .slice(0, 24)
    .map((o) => {
      const store =
        o.store?.nameFa || o.store?.name || o.storeId || 'فروشگاه';
      const best = o.storeId === bestId ? ' (بهترین)' : '';
      const stock = o.inStock === false ? 'ناموجود' : 'موجود';
      const href = o.productUrl || o.product_url || '';
      const shop = href
        ? `<a href="${escapeHtml(href)}">مشاهده در فروشگاه</a>`
        : '—';
      return `<tr><td>${escapeHtml(store)}${best}</td><td>${escapeHtml(
        CAP_LABEL[o.capacity] || `ظرفیت ${o.capacity}`,
      )}</td><td>${escapeHtml(formatToman(o.price) || '—')}</td><td>${stock}</td><td>${shop}</td></tr>`;
    })
    .join('');
  return `
    <h2>جدول مقایسه قیمت فروشگاه‌ها</h2>
    <table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:0.9rem">
      <thead><tr><th>فروشگاه</th><th>ظرفیت</th><th>قیمت</th><th>موجودی</th><th>خرید</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function catalogSeoName(g) {
  const id = g?.id || '';
  if (
    id === 'ps-gta6' ||
    id === 'ps-gta-vi' ||
    id === 'ps-gta-vi-standard-edition' ||
    id === 'ps-gta-vi-ultimate-edition'
  ) {
    return 'جی‌تی‌ای ۶ (GTA 6 / GTA VI)';
  }
  if (id === 'ps-ea-fc-27') {
    return 'فیفا ۲۷ (FC 27 / FIFA 27)';
  }
  return g?.titleFa || g?.title || g?.id || 'بازی';
}

function onlineOffersOnly(g) {
  const offers = (g.offers || []).filter((o) => {
    const kind = o?.store?.storeKind || o?.store?.store_kind || o?.storeKind;
    return kind !== 'physical';
  });
  const bestKind =
    g.bestOffer?.store?.storeKind ||
    g.bestOffer?.store?.store_kind ||
    g.bestOffer?.storeKind;
  const bestOffer = bestKind === 'physical' ? null : g.bestOffer || null;
  return { ...g, offers, bestOffer };
}

function gta6HowToLd() {
  return howToJsonLd({
    name: 'مسیر خرید قانونی GTA 6 در ایران',
    description:
      'ادیشن، ظرفیت، جدول قیمت فروشگاه‌های آنلاین، خرید در سایت فروشگاه.',
    path: '/game/ps-gta6',
    steps: [
      {
        name: 'ادیشن',
        text: 'استاندارد ۷۹.۹۹ یا Ultimate ۹۹.۹۹ دلار؛ اسم ادیشن را با آفر فروشگاه یکی کن.',
        url: '/landing/gta6#gta6-editions-heading',
      },
      {
        name: 'ظرفیت',
        text: 'ظرفیت ۱، ۲ یا ۳ را با نیاز آنلاین/آفلاین هماهنگ کن.',
        url: '/guides/ps-account-capacities',
      },
      {
        name: 'جدول قیمت',
        text: 'قیمت اکانت قانونی آنلاین را در /game/ps-gta6 مقایسه کن. آگهی تلگرام مسیر جداست.',
        url: '/game/ps-gta6',
      },
      {
        name: 'خرید در فروشگاه',
        text: 'Coremega فروشنده نیست. پرداخت را در سایت فروشگاه تمام کن.',
        url: '/guides/legal-ps-accounts',
      },
    ],
  });
}

function gameBodyHtml(g) {
  const name = catalogSeoName(g);
  const gta = isGta6GameId(g.id);
  const priced = gta ? onlineOffersOnly(g) : g;
  const desc = (priced.description || '').trim();
  const price = formatToman(
    priced.bestOffer?.price ?? priced.bestOffer?.finalPrice,
  );
  const store =
    priced.bestOffer?.store?.nameFa ||
    priced.bestOffer?.store?.name ||
    priced.bestOffer?.storeNameFa ||
    '';
  const shopHref =
    priced.bestOffer?.productUrl || priced.bestOffer?.product_url || '';
  const priceLine = price
    ? `<p>بهترین قیمت فعلی${store ? ` از ${escapeHtml(store)}` : ''}: <strong>${escapeHtml(price)}</strong>${
        shopHref
          ? ` — <a href="${escapeHtml(shopHref)}">مشاهده در فروشگاه</a>`
          : ''
      }</p>`
    : '';
  const gtaPath = gta
    ? `
      <h2>مسیر خرید قانونی GTA 6 در ایران</h2>
      <ol>
        <li>ادیشن استاندارد ۷۹.۹۹ یا Ultimate ۹۹.۹۹ دلار را مشخص کن.</li>
        <li>ظرفیت ۱، ۲ یا ۳ را انتخاب کن.</li>
        <li>جدول قیمت فروشگاه‌های <strong>آنلاین</strong> همین صفحه را ببین.</li>
        <li>خرید را در سایت فروشگاه تمام کن. Coremega فروشنده نیست.</li>
      </ol>
      <p>آگهی تلگرام و حضوری مسیر جدا است — پیش‌فرض این صفحه جدول قانونی آنلاین است.</p>`
    : '';
  return `
    <div id="seo-static" data-seo-static="1" style="max-width:48rem;margin:1.5rem auto;padding:0 1rem;font-family:Tahoma,Vazirmatn,sans-serif;line-height:1.8;color:#f3f3f6;background:#1b1b1d;position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%)">
      <h1 style="font-size:1.5rem;margin:0 0 1rem">قیمت اکانت قانونی ${escapeHtml(name)}</h1>
      ${gtaPath}
      <p>اگر دنبال <strong>قیمت اکانت قانونی ${escapeHtml(name)}</strong> یا خرید اکانت قانونی این بازی هستید، در Coremega قیمت فروشگاه‌ها را مقایسه کنید. ما فروشگاه نیستیم؛ شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی هستیم.</p>
      ${priceLine}
      ${priced.syncedAt ? `<p>آخرین به‌روزرسانی قیمت: ${escapeHtml(String(priced.syncedAt))}</p>` : ''}
      ${offersTableHtml(priced)}
      ${desc ? `<p>${escapeHtml(desc.slice(0, 500))}${desc.length > 500 ? '…' : ''}</p>` : ''}
      <p>ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین — <a href="${SITE}/guides/ps-account-capacities">راهنمای ظرفیت‌ها</a>.</p>
      <ul>
        <li><a href="${SITE}/games">همه بازی‌های آنلاین</a></li>
        <li><a href="${SITE}/guides/kharid-account-ps5">خرید اکانت PS5</a></li>
        ${g.id === 'ps-ea-fc-27' ? `<li><a href="${SITE}/guides/fc-27">فیفا ۲۷ / FC 27 / FIFA 27</a></li>` : ''}
        ${gta ? `<li><a href="${SITE}/landing/gta6">جی‌تی‌ای ۶ / GTA 6</a></li>` : ''}
        <li><a href="${SITE}/guides/legal-ps-accounts">اکانت قانونی چیست؟</a></li>
        <li><a href="${SITE}/about">درباره Coremega</a></li>
        <li><a href="${SITE}/blog">بلاگ</a></li>
      </ul>
    </div>`;
}

function postBodyHtml(p) {
  const title = p.titleFa || p.title || p.slug;
  const excerpt = (p.excerptFa || p.excerpt || '').slice(0, 400);
  const original = String(p.sourceUrl || '').startsWith(`${SITE}/original/`);
  const byline = original
    ? 'نویسنده: تیم محتوای کورمگا — راهنمای خرید و مقایسه قیمت.'
    : `منبع: ${escapeHtml(p.siteNameFa || p.siteName || 'سایت معتبر')} — بازنشر در بلاگ Coremega.`;
  return `
    <div id="seo-static" data-seo-static="1" style="max-width:42rem;margin:1.5rem auto;padding:0 1rem;font-family:Tahoma,Vazirmatn,sans-serif;line-height:1.8;color:#f3f3f6;background:#1b1b1d;position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%)">
      <h1 style="font-size:1.5rem;margin:0 0 1rem">${escapeHtml(title)}</h1>
      ${excerpt ? `<p>${escapeHtml(excerpt)}</p>` : ''}
      <p>${byline}</p>
      <p><a href="${SITE}/games">مقایسه قیمت اکانت قانونی بازی‌ها</a> · <a href="${SITE}/guides/kharid-account-ps5">خرید اکانت PS5</a> · <a href="${SITE}/landing/gta6">جی‌تی‌ای ۶</a> · <a href="${SITE}/guides/legal-ps-accounts">اکانت قانونی</a></p>
    </div>`;
}

function inject(html, page, { bodyHtml, jsonLd } = {}) {
  const canonPath = page.canonicalPath || page.path;
  const url = `${SITE}${canonPath === '/' ? '/' : canonPath}`;
  const rawImg = page.image || `${SITE}/logo.png`;
  const img = /^https?:\/\//i.test(rawImg)
    ? rawImg
    : `${SITE}${rawImg.startsWith('/') ? rawImg : `/${rawImg}`}`;
  const desc = (page.description || '').slice(0, 160);
  const t = escapeHtml(page.title);
  const d = escapeHtml(desc);
  const u = escapeHtml(url);
  const i = escapeHtml(img);

  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${t}</title>`);
  out = out.replace(/<meta\s+name="description"[^>]*>/gi, '');
  out = out.replace(/<meta\s+name="robots"[^>]*>/gi, '');
  out = out.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  out = out.replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '');
  out = out.replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '');
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/gi,
    '',
  );

  const robots = page.noindex ? 'noindex, nofollow' : 'index, follow';
  // Home uses the city video fold (no still GTA banner). A dark fold shell
  // matches local boot / HomeFold until React hydrates and seeks HOME_FOLD_START.
  const lcpPreload =
    page.path === '/blog'
      ? `
    <link rel="preload" as="image" href="/covers/ps-ea-fc-27-v2-400.webp" type="image/webp" imagesrcset="/covers/ps-ea-fc-27-v2-400.webp 400w" imagesizes="(max-width: 899px) 50vw, 25vw" fetchpriority="high" />`
      : '';
  const lcpShell =
    page.path === '/'
      ? `
    <div id="lcp-home-fold" aria-hidden="true" style="position:absolute;top:72px;left:0;right:0;z-index:0;pointer-events:none;width:100vw;min-height:calc(100svh - 72px);background:#0c0b10"></div>`
      : page.path === '/blog'
        ? `
    <div id="lcp-blog-guide" style="position:absolute;top:72px;left:0;right:0;z-index:0;padding:1.25rem 1rem;pointer-events:none;max-width:1120px;margin:0 auto;box-sizing:border-box">
      <img src="/covers/ps-ea-fc-27-v2-400.webp" alt="فیفا ۲۷" width="400" height="500" fetchpriority="high" loading="eager" decoding="sync" style="display:block;width:min(48%,280px);aspect-ratio:4/5;height:auto;object-fit:cover;border-radius:22px;background:#111"/>
    </div>`
        : '';
  const metaBlock = `
    <meta name="description" content="${d}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${u}" />
    <meta property="og:type" content="${escapeHtml(page.ogType || 'website')}" />
    <meta property="og:locale" content="fa_IR" />
    <meta property="og:site_name" content="Coremega" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${u}" />
    <meta property="og:image" content="${i}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${i}" />
    ${(jsonLd || []).map(jsonLdScript).join('\n    ')}`;

  out = out.replace('</head>', `${metaBlock}${lcpPreload}\n  </head>`);

  const body = bodyHtml || staticBodyHtml(page);
  const rootWithLcp = `${lcpShell}\n    <div id="root"></div>`;
  if (out.includes('<div id="root"></div>')) {
    out = out.replace('<div id="root"></div>', rootWithLcp);
  }
  if (out.includes('id="seo-static"')) {
    out = out.replace(
      /<div id="seo-static"[\s\S]*?<\/div>/i,
      body.trim(),
    );
  } else {
    out = out.replace(
      '</body>',
      `${body}\n  </body>`,
    );
  }
  return out;
}

function writeRoute(baseHtml, page, extras) {
  const rel = page.path === '/' ? '' : page.path.replace(/^\//, '');
  const dir = rel ? join(DIST, rel) : DIST;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), inject(baseHtml, page, extras), 'utf8');
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
}

function orgLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Coremega',
    url: SITE,
    logo: `${SITE}/logo.png`,
  };
}

function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Coremega',
    url: SITE,
    inLanguage: 'fa-IR',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

function productLd(g) {
  const priced = isGta6GameId(g.id) ? onlineOffersOnly(g) : g;
  const name = catalogSeoName(priced);
  return gameProductJsonLd({
    ...priced,
    titleFa: name,
    description: isGta6GameId(priced.id)
      ? gta6LegalPathSeoDesc()
      : priced.description || `قیمت اکانت قانونی ${name}`,
  });
}

async function mapPool(items, concurrency, fn) {
  const out = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i;
      i += 1;
      out[idx] = await fn(items[idx], idx);
    }
  }
  const n = Math.min(concurrency, items.length || 1);
  await Promise.all(Array.from({ length: n }, () => worker()));
  return out;
}

function articleLd(p) {
  const isNews = SEO_NEWS_ORIGINAL_SLUGS.has(String(p.slug || ''));
  return {
    '@context': 'https://schema.org',
    '@type': isNews ? 'NewsArticle' : 'Article',
    inLanguage: 'fa-IR',
    headline: p.titleFa || p.title,
    description: (p.excerptFa || p.excerpt || '').slice(0, 200),
    datePublished: p.publishedAt || undefined,
    dateModified: p.updatedAt || p.publishedAt || undefined,
    image: p.coverImage || undefined,
    mainEntityOfPage: `${SITE}/blog/${p.slug}`,
    publisher: { '@type': 'Organization', name: 'Coremega' },
  };
}

async function fetchGames() {
  const map = new Map();
  for (const storeKind of ['online', 'physical']) {
    let page = 1;
    while (page <= 30) {
      const data = await fetchJson(
        `${API}/games/?page=${page}&page_size=100&store_kind=${storeKind}`,
      );
      for (const g of data?.results || []) {
        if (!g?.id) continue;
        const id = String(g.id);
        // Default /game/:id is the online legal table — do not let physical
        // listing overwrite online (or inject Telegram as "best price").
        if (storeKind === 'physical' && map.has(id)) continue;
        map.set(id, g);
      }
      if (!data?.next) break;
      page += 1;
    }
  }
  for (const id of ALWAYS_INDEX_GAME_IDS) {
    if (!map.has(id)) map.set(id, { id });
  }
  return [...map.values()];
}

async function fetchPosts() {
  const bySlug = new Map();
  let page = 1;
  while (page <= 30) {
    const data = await fetchJson(`${API}/blog/?page=${page}&page_size=100`);
    const list = Array.isArray(data) ? data : data?.results || [];
    let added = 0;
    for (const p of list) {
      if (p?.slug && p?.isPublished !== false && !bySlug.has(p.slug)) {
        bySlug.set(p.slug, p);
        added += 1;
      }
    }
    if (!data?.next || list.length === 0 || added === 0) break;
    page += 1;
  }
  for (const slug of SEO_BLOG_SLUGS) {
    if (bySlug.has(slug)) continue;
    try {
      const p = await fetchJson(`${API}/blog/${encodeURIComponent(slug)}/`);
      if (p?.slug) bySlug.set(p.slug, p);
    } catch {
      /* optional */
    }
  }
  return [...bySlug.values()];
}

async function main() {
  const indexPath = join(DIST, 'index.html');
  if (!existsSync(indexPath)) {
    throw new Error('dist/index.html missing — run vite build first');
  }
  const base = readFileSync(indexPath, 'utf8');
  let n = 0;

  for (const page of STATIC) {
    const ld = [orgLd(), websiteLd()];
    const faq = faqLd(page.faq);
    if (faq) ld.push(faq);
    writeRoute(base, page, { jsonLd: ld });
    n += 1;
  }

  try {
    const listed = await fetchGames();
    console.log(`prerender: fetching details for ${listed.length} games…`);
    const games = await mapPool(listed, 8, async (g) => {
      try {
        const detail = await fetchJson(
          `${API}/games/${encodeURIComponent(g.id)}/?store_kind=online`,
        );
        return {
          ...g,
          ...detail,
          offers: detail.offers || [],
          bestOffer: detail.bestOffer ?? null,
        };
      } catch {
        return { ...g, offers: [], bestOffer: null };
      }
    });
    for (const g of games) {
      if (!g?.id) continue;
      if (isGta6GameId(g.id) && g.id !== GTA6_CANONICAL_GAME_ID) continue;
      if (isFc27GameId(g.id) && g.id !== FC27_CANONICAL_GAME_ID) continue;
      const name = catalogSeoName(g);
      const hide = shouldNoindexGamePage(g);
      const page = {
        path: `/game/${g.id}`,
        title: `${gameDetailSeoTitle({ id: g.id, seoTitle: name })} | Coremega`,
        description: (
          isGta6GameId(g.id)
            ? gta6LegalPathSeoDesc()
            : isFc27GameId(g.id)
              ? fc27LegalPathSeoDesc()
              : isDawnwalkerGameId(g.id)
                ? dawnwalkerLegalPathSeoDesc()
                : g.description ||
                  `خرید و مقایسه قیمت اکانت قانونی ${name} بین فروشگاه‌ها در Coremega.`
        ).slice(0, 160),
        noindex: hide,
        ...(g.id === 'ps-ea-fc-27'
          ? { image: `${SITE}/covers/ps-ea-fc-27-v2.webp` }
          : g.id === 'ps-gta6'
            ? { image: `${SITE}/banners/gta-6.webp` }
            : {}),
      };
      const jsonLd = hide
        ? [orgLd()]
        : [productLd(g), orgLd(), ...(isGta6GameId(g.id) ? [gta6HowToLd()] : [])].filter(
            Boolean,
          );
      writeRoute(base, page, {
        bodyHtml: gameBodyHtml(g),
        jsonLd,
      });
      n += 1;
    }
    const withOffers = games.filter((g) => (g.offers || []).length > 0).length;
    console.log(`prerender: ${games.length} games (${withOffers} with offer tables)`);
  } catch (e) {
    console.warn('prerender: games failed —', e.message);
  }

  try {
    const posts = await fetchPosts();
    let indexable = 0;
    let noindex = 0;
    for (const p of posts) {
      const keep = isIndexableBlogPost({
        ...p,
        sourceUrl: p.sourceUrl || p.source_url,
        isPublished: p.isPublished ?? p.is_published,
        isIndexable: p.isIndexable ?? p.is_indexable,
      });
      if (keep) indexable += 1;
      else noindex += 1;
      const page = {
        path: `/blog/${p.slug}`,
        title: `${p.titleFa || p.title || p.slug} | Coremega`,
        description: (p.excerptFa || p.excerpt || p.titleFa || '').slice(0, 160),
        noindex: !keep,
        ogType: 'article',
        image: p.coverImage || p.cover_image || undefined,
      };
      writeRoute(base, page, {
        bodyHtml: postBodyHtml(p),
        // Skip Article JSON-LD on noindex news so it does not compete in rich results.
        jsonLd: keep ? [articleLd(p), orgLd()] : [orgLd()],
      });
      n += 1;
    }
    console.log(
      `prerender: ${posts.length} posts (${indexable} indexable, ${noindex} noindex)`,
    );
  } catch (e) {
    console.warn('prerender: blog failed —', e.message);
  }

  console.log(`prerender: wrote ${n} HTML shells under dist/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
