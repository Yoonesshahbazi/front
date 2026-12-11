import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import Gta6PriceBar from './Gta6PriceBar';
import { breadcrumbJsonLd, faqJsonLd, howToJsonLd, organizationJsonLd } from '../../utils/jsonld';
import './Gta6Landing.css';

export const GTA6_LANDING_PATH = '/landing/gta6';
export const GTA6_LANDING_ALIASES = [
  '/guides/gta-6',
  '/guides/gta6',
  '/guides/gta-vi',
  '/landing/gta-6',
  '/landing/gta-vi',
];

const FAQ = [
  {
    q: 'جی‌تی‌ای ۶ کی منتشر می‌شه؟',
    a: 'به گفته Rockstar می‌آد ۱۹ نوامبر ۲۰۲۶؛ حدود ۲۸ آبان ۱۴۰۵ روی PS5 و Xbox Series X|S. شایعه تأخیر زیاده، ولی تاریخ رسمی عوض نشده. خلاصه مبنای خرید نذار.',
  },
  {
    q: 'روز لانچ GTA Online هم هست؟',
    a: 'خیر؛ Rockstar لانچ رو استوری تک‌نفره نوشته. آنلاین جدید GTA 6 برای ۱۹ نوامبر اعلام نشده. اگه دیجیتال پیش‌خرید کنی یه ماه GTA+ می‌گیری برای GTA Online فعلی، نه آنلاین جی‌تی‌ای ۶.',
  },
  {
    q: 'GTA 6 شصت فریمه؟',
    a: 'خیر؛ Rockstar فریم‌ریت رسمی نزده. Nelson گفته تو این مرحله توسعه کنسول‌ها ۳۰ فریم اجرا می‌شن و ۶۰ فریم هنوز قطعی نیست. خلاصه عدد توییتر رو قطعی نگیر.',
  },
  {
    q: 'نسخه PC کی می‌آد؟',
    a: 'با کنسول‌ها نمیاد. Rockstar هنوز تاریخ PC نداده. صفحه قیمت کورمگا مال اکانت قانونی PlayStation ـه.',
  },
  {
    q: 'پیش‌فروش GTA 6 شروع شده؟',
    a: 'آره؛ تا ۲۰ نوامبر ۲۰۲۶ اگه پیش‌خرید یا خرید کنی، Rockstar بسته Vintage Vice City Pack می‌ده. پیش‌فروش اکانت قانونی ایران رو از جدول قیمت چک کن؛ تا آفر نباشه عدد تومان نساز.',
  },
  {
    q: 'استاندارد بگیرم یا Ultimate؟',
    a: 'استاندارد ۷۹.۹۹ دلاره و داستان اصلی رو داره. Ultimate با ۹۹.۹۹ دلار خودرو، سلاح، لباس و مأموریت اضافه می‌ده. بعداً هم می‌شه با حدود ۲۰ دلار ارتقا داد. اسم ادیشن رو تو آفر فروشگاه بخون.',
  },
  {
    q: 'دیسک فیزیکی داره؟',
    a: 'خیر؛ نسخه فیزیکی کد دانلوده داخل جعبه، نه دیسک کامل بازی. پیش‌لود از ۱۰ نوامبر ۲۰۲۶ شروع شده.',
  },
  {
    q: 'اسلحه از هوا درمیاد؟',
    a: 'خیر؛ Nelson به TGG گفته اسلحه از جیب نامرئی درنمیاد و مردم به سلاح دیده واکنش می‌دن. این مصاحبه‌ست، نه شایعه. جزئیاتش تو خبر اسلحه همین صفحه‌ست.',
  },
  {
    q: 'وسط تعقیب می‌شه Lucia و Jason رو عوض کرد؟',
    a: 'آره؛ Gamespot از مصاحبه Dazed نوشته وسط تعقیب هم می‌شه بین Lucia و Jason پرید. خبر تعویض رو تو خبر داغ بخون.',
  },
  {
    q: 'قیمت اکانت قانونی GTA 6 از کجا ببینم؟',
    a: 'تو صفحه مقایسه قیمت کورمگا برای GTA 6 فروشگاه‌ها رو یه جا می‌بینی. خرید همون فروشگاه تموم می‌شه. دلار رسمی با تومان فروشگاه‌ها یکی نیست.',
  },
  {
    q: 'کورمگا اکانت GTA 6 می‌فروشه؟',
    a: 'خیر؛ کورمگا شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازیه. رتبه قیمت دستکاری نمی‌شه و خرید تو فروشگاه تموم می‌شه.',
  },
  {
    q: 'قبل خرید اکانت قانونی چی رو چک کنم؟',
    a: 'ظرفیت ۱/۲/۳ PlayStation، موجودی، اسم ادیشن و شرایط همون فروشگاه رو قبل پرداخت دوباره ببین.',
  },
];

const TRAILER_1_WATCH = 'https://www.youtube.com/watch?v=QdBZY2fkU-0';
const TRAILER_2_WATCH = 'https://www.youtube.com/watch?v=VQRLujxTm3c';
const EXTENDED_LOOK_WATCH = 'https://www.youtube.com/watch?v=tJbzMqJGH4k';
const LAUNCH_TRAILER_WATCH = 'https://www.youtube.com/watch?v=rz1B4B2yBZY';
const LAUNCH_TRAILER_POSTER = '/blog-media/gta6-launch-trailer-poster.webp';
const LAUNCH_TRAILER_PAGE = 'https://www.rockstargames.com/VI/launch-trailer';
const EDGE_TRAILER_POST = '/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس';
const ROCKSTAR_VI_URL = 'https://www.rockstargames.com/VI';

const TRAILERS = [
  {
    title: 'Launch Trailer',
    body: '۱۵ اکتبر ۲۰۲۶؛ ویدیوی بعد از نگاه نتفلیکس. عرضه هنوز ۱۹ نوامبر است.',
    href: LAUNCH_TRAILER_WATCH,
  },
  {
    title: 'Trailer 1',
    body: 'اولین نگاه رسمی به لوسیا و Vice City؛ این دو تا باید به هم تکیه کنن.',
    href: TRAILER_1_WATCH,
  },
  {
    title: 'Trailer 2',
    body: 'جیسون میاد دنبال لوسیا؛ کار این پارتنر از همین‌جا شروع می‌شه.',
    href: TRAILER_2_WATCH,
  },
  {
    title: 'Extended Look',
    body: 'حدود ۲۶ دقیقه فوتیج PS5 از شهر، تعقیب و همون جفت لوسیا و جیسون.',
    href: EXTENDED_LOOK_WATCH,
  },
];

const HOT_NEWS = [
  {
    title: 'عراق GTA 6 را ممنوع کرد؛ جریمه حدود ۲۰ هزار دلار',
    body: 'الجزیره ۱۹ آذر نوشته کمیسیون رسانهٔ عراق فروش را ممنوع کرده و جریمهٔ مغازه حدود ۲۰ هزار دلار است. جدول اکانت PS5 سر جاشه.',
    to: '/blog/خبر-gta-6-ممنوعیت-عراق',
    cta: 'خبر ممنوعیت عراق',
    image: '/blog-media/gta6-iraq-ban-cover.webp',
    imageAlt: 'کارت ممنوعیت فروش GTA 6 در عراق و جریمه حدود ۲۰ هزار دلار',
    kicker: 'خبر داغ',
    featured: true,
  },
  {
    title: 'گزارش Kotaku می‌گوید آنلاین GTA 6 تا تابستان ۲۰۲۷ نیست',
    body: 'GameSpot از منابع Kotaku نوشته آنلاین زودتر از تابستان ۲۰۲۷ نمی‌آد. راکستار تاریخی اعلام نکرده.',
    to: '/blog/خبر-gta-6-آنلاین-تابستان-2027',
    cta: 'خبر آنلاین',
    image: '/blog-media/gta6-online-2027-cover.webp',
    imageAlt: 'کارت گزارش تابستان ۲۰۲۷ برای آنلاین GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'آپدیت سوم GTA 6 مأموریت‌های گیرکرده را باز کرد',
    body: 'نوت ۱۷ آذر نسخهٔ ۱٫۰۰۳٫۰۰۱ سه مأموریت، اتوسیو و مه گرمایی را درست کرده. محتوای تازه ندارد.',
    to: '/blog/خبر-gta-6-آپدیت-سوم-ماموریت',
    cta: 'خبر آپدیت سوم',
    image: '/blog-media/gta6-patch-dec8-cover.webp',
    imageAlt: 'کارت آپدیت سوم GTA 6 با نسخه ۱٫۰۰۳',
    kicker: 'خبر داغ',
  },
  {
    title: 'امتیاز کاربران GTA 6 در متاکریتیک ۵٫۶ شد؛ متاسکور ۹۹',
    body: 'Gamekult نوشته با بیش از ۱۰ هزار رأی کاربران میانگین ۵٫۶ شده در حالی که متاسکور منتقدها همچنان ۹۹ است.',
    to: '/blog/خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6',
    cta: 'خبر امتیاز کاربران',
    image: '/blog-media/gta6-metacritic-user-56-cover.webp',
    imageAlt: 'کارت مقایسه متاسکور ۹۹ و میانگین ۵٫۶ کاربران برای GTA 6 در Metacritic',
    kicker: 'خبر داغ',
  },
  {
    title: 'پورت جعلی PC بازی GTA 6 بدافزار بود؛ ۶۰ فریم واقعی نیست',
    body: 'دو ریپوی جعلی GitHub با گزارش Bitdefender حذف شدند. ۶۰ فریم فقط مال یک سینماتیک بوده و گیم‌پلی غیررسمی حدود ۲۱ تا ۲۲ فریم است.',
    to: '/blog/خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم',
    cta: 'خبر پورت جعلی PC',
    image: '/blog-media/gta6-pc-malware-60fps-cover.webp',
    imageAlt: 'کارت هشدار کورمگا درباره ریپوهای بدافزار GitHub و فریم واقعی گیم‌پلی غیررسمی GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'فروش هفته اول GTA 6 به برآورد ۵۳ میلیون نسخه رسید',
    body: 'برآورد Alinea در ۶ آذر ۵۳ میلیون نسخه و ۴٫۷ میلیارد دلار درآمد خام است؛ ۷۵٫۷ درصد PS5 و ۲۴٫۳ درصد Xbox. راکستار این عدد را تأیید نکرده.',
    to: '/blog/خبر-gta-6-فروش-53-میلیون-هفته-اول',
    cta: 'خبر فروش هفته اول',
    image: '/blog-media/gta6-week1-53m-cover.webp',
    imageAlt: 'کارت برآورد ۵۳ میلیون نسخه هفته اول GTA 6 با سهم PS5 و Xbox',
    kicker: 'خبر داغ',
  },
  {
    title: 'بیلد لیک‌شده GTA 6 روی PC هنوز بازی نمی‌شه',
    body: 'GameSpot نوشته بیلد ایکس‌باکس روی PC تا صفحهٔ سیاه می‌آد. راکستار تاریخ PC اعلام نکرده.',
    to: '/blog/خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود',
    cta: 'خبر بیلد روی PC',
    image: '/blog-media/gta6-side-tv.webp',
    imageAlt: 'قاب تلویزیون در یک صحنهٔ رسمی GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'آپدیت اول GTA 6 کرش و Wanted را درست کرد',
    body: 'نوت راکستار هفت درست‌کردن را فهرست کرده: کرش، آب‌وهوا، سیو، تماس، Wanted، ددلیفت و کیسهٔ فروش. محتوای تازه ندارد.',
    to: '/blog/خبر-gta-6-آپدیت-اول-کرش-wanted',
    cta: 'خبر آپدیت اول',
    image: '/blog-media/gta6-side-gym.webp',
    imageAlt: 'باشگاه و میلهٔ ددلیفت در GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'GTA 6 بزرگ‌ترین لانچ تاریخ PlayStation شد',
    body: 'پلی‌استیشن بلاگ ۳۹ میلیون بازیکن یکتا روی PS5 نوشته. این عدد نسخهٔ فروخته‌شده نیست.',
    to: '/blog/خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن',
    cta: 'خبر لانچ پلی‌استیشن',
    image: '/blog-media/gta6-side-club.webp',
    imageAlt: 'فضای داخلی یک کلاب در GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'برآورد آخر هفته GTA 6 به ۴۴٫۹ میلیون نسخه رسید',
    body: 'Alinea این عدد را برآورد کرده. Take-Two ۳۲٫۵ میلیون پیش‌خرید و ۳٫۷۹ میلیارد دلار روز اول را گفته.',
    to: '/blog/خبر-gta-6-برآورد-فروش-آخر-هفته',
    cta: 'خبر برآورد آخر هفته',
    image: '/blog-media/gta6-side-race.webp',
    imageAlt: 'ماشین‌ها در یک مسابقهٔ خیابانی GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'GTA 6 با امتیاز ۹۹ صدر جدول متاکریتیک شد',
    body: 'متاسکور منتقدها ۹۹ است و فهرست همهٔ دوران Metacritic این بازی را اول گذاشته. GTA 5 و Red Dead Redemption 2 هر دو ۹۷ بودند.',
    to: '/blog/خبر-gta-6-امتیاز-99-متاکریتیک',
    cta: 'خبر امتیاز ۹۹',
    image: '/blog-media/gta6-metacritic-99-cover.webp',
    imageAlt: 'کارت ۹۹ برای امتیاز متاکریتیک GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'هکر لیک ۲۰۲۲ GTA 6 در دادگاه لندن اقرار کرد',
    body: 'Arion Kurtaj دوشنبه ۲۵ آبان به همهٔ اتهام‌ها اقرار کرد. حکم یکشنبه ۲ آذر است و لانچ ۲۸ آبان سر جایش می‌ماند.',
    to: '/blog/خبر-gta-6-اقرار-هکر-لیک-لندن',
    cta: 'خبر اقرار در لندن',
    image: '/blog-media/gta6-london-court-cover.webp',
    imageAlt: 'نمای ساختمان Old Bailey، دادگاه جنایی مرکزی لندن',
    kicker: 'خبر داغ',
  },
  {
    title: '۱۲٫۵ میلیون گیمر برای GTA 6 مرخصی می‌خواهند',
    body: '۸ درصد گیمرهای بزرگسال آمریکا در نظرسنجی PCMag گفته‌اند مرخصی می‌گیرند یا ساعت را جابه‌جا می‌کنند. این مرخصی ثبت‌شده نیست.',
    to: '/blog/خبر-gta-6-نظرسنجی-مرخصی',
    cta: 'خبر نظرسنجی مرخصی',
    image: '/blog-media/gta6-pto-controller-cover.webp',
    imageAlt: 'دستهٔ PS5 جلوی کاور GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'GTA 6 در کره جنوبی ممنوع نشد؛ رده بزرگسال گرفت',
    body: '۱۶ اکتبر با ۸ به ۱ رده بزرگسال گرفته و ممنوع نشده. گیر کار برهنگی پس‌زمینه بوده، نه خشونت.',
    to: '/blog/خبر-gta-6-کره-جنوبی-ممنوع-نشد',
    cta: 'خبر رده کره جنوبی',
    image: '/blog-media/gta6-korea-taegeukgi-cover.webp',
    imageAlt: 'پرچم کره جنوبی در یک نشست خبری',
    kicker: 'خبر داغ',
  },
  {
    title: 'پوستر نقشه Leonida از ویترین فروشگاه لو رفت',
    body: 'پوستر چاپی کلکسیون از ویترین Selfridges بیرون آمده. اسم‌ها منطقهٔ تأییدشدهٔ Rockstar نیستند.',
    to: '/blog/خبر-gta-6-پوستر-نقشه-leonida',
    cta: 'خبر پوستر نقشه',
    image: '/blog-media/gta6-leonida-map-leak-cover.webp',
    imageAlt: 'پوستر مصور Leonida با The Sunshine State و Vice City',
    kicker: 'خبر داغ',
  },
  {
    title: 'برآورد یک میلیارد پیش‌فروش GTA 6 تأیید نشد',
    body: 'Zelnick عدد نداده. یک میلیارد دلار برآورد Sensor Tower است، نه حرف Rockstar.',
    to: '/blog/خبر-gta-6-برآورد-پیش-فروش',
    cta: 'خبر برآورد پیش‌فروش',
    image: '/blog-media/gta6-sensor-tower-estimate-cover.webp',
    imageAlt: 'گرافیک مقایسهٔ پیش‌فروش GTA 6 با فروش روز اول GTA 5',
    kicker: 'خبر داغ',
  },
  {
    title: 'جزئیات تازه GTA 6؛ بنزین، قطار و پلیس دقیق‌تر',
    body: 'نمایش ۹۰ دقیقه‌ای Edge از بنزین خودرو، قطار و اتوبوس، سرنخ‌های پلیس و رابطهٔ چهارمرحله‌ای Jason و Lucia پرده برداشت. تریلر لانچ ۱۵ اکتبر داخل همین خبر است.',
    to: '/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس',
    cta: 'جزئیات نمایش Edge',
    image: '/blog-media/gta6-edge-robbery.webp',
    imageAlt: 'Jason کنار خودروی فرار و Lucia بیرون فروشگاه در GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'راکستار از Jason و Lucia گفت؛ رؤیای آمریکایی‌شون کوچیکه',
    body: 'مصاحبهٔ LOVE Magazine با نویسنده‌های راکستار: Lucia موتور رابطه است، Jason ترمز، و Raul مربی‌شونه.',
    to: '/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا',
    cta: 'خبر LOVE Magazine',
    image: '/blog-media/gta6-jason-lucia-sunset.webp',
    imageAlt: 'Jason و Lucia در غروب؛ اسکرین‌شات رسمی GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'تریلر پیش‌لود GTA 6 آمد؛ فوتیج تازه ۳۰ ثانیه‌ای',
    body: 'راکستار ۱۰ نوامبر تریلر Pre-Load Now را داد. حدود ۳۰ ثانیه است و آهنگ Blood in Your Eyes روی آن است.',
    to: '/blog/خبر-gta-6-تریلر-پیش-لود',
    cta: 'تریلر پیش‌لود',
    image: '/blog-media/gta6-preload-trailer-poster.webp',
    imageAlt: 'Jason و Lucia داخل کلاب؛ کاور تریلر پیش‌لود GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'پیش‌لود GTA 6 باز شد؛ حدود ۲۱۲ گیگ جا بگذار',
    body: 'از ۱۰ نوامبر پیش‌لود روی PS5 و Xbox Series X|S باز است. حدود ۲۱۲ گیگ جا می‌خواهد.',
    to: '/blog/خبر-gta-6-پیش-لود-شروع-شد',
    cta: 'خبر پیش‌لود',
    image: '/blog-media/gta6-preload-live-cover.webp',
    imageAlt: 'Jason و Lucia کنار ماشین قرمز؛ فریم خبر پیش‌لود GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'جعبه فیزیکی GTA 6 دیسک ندارد؛ فقط کد دانلود',
    body: 'جعبه فیزیکی دیسک ندارد. پیش‌لود از ۱۰ نوامبر باز شده؛ کد داخل جعبه را فعال کن تا بازی روی کنسول بیاید.',
    to: '/blog/خبر-gta-6-جعبه-کد-دانلود',
    cta: 'خبر جعبه فیزیکی',
    image: '/blog-media/gta6-code-inbox-cover.webp',
    imageAlt: 'رندر جعبه Ultimate Edition بازی GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'GTA 6 روی PC نمیاد؛ استریم Xbox هم انحصاری نیست',
    body: 'Matthew Ball از Xbox گفته بازی استریم انحصاری نمی‌گیره و روی PC هم استریم نمی‌شه. راکستار برای PC تاریخی نداده.',
    to: '/blog/خبر-gta-6-pc-استریم-انحصاری-نیست',
    cta: 'خبر PC و استریم',
    image: '/blog-media/gta6-jason-lucia-chase.webp',
    imageAlt: 'Jason و Lucia وسط تعقیب پلیس در GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'GTA 6: پیش‌لود ۱۲ نوامبر، قیمت ۷۹٫۹۹ دلار، کد داخل جعبه',
    body: 'عرضه ۱۹ نوامبر است و پیش‌لود از ۱۰ نوامبر باز شده. Standard ۷۹٫۹۹ و Ultimate ۹۹٫۹۹ دلار. جعبهٔ فیزیکی فقط کد دانلوده.',
    to: '/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه',
    cta: 'خبر پیش‌لود و قیمت',
    image: '/blog-media/gta6-official-cover.webp',
    imageAlt: 'کاور رسمی هنری GTA 6 با Jason و Lucia',
    kicker: 'خبر داغ',
  },
  {
    title: 'لیست آهنگ GTA 6؛ پخش آهنگ GTA 6 این‌جاست',
    body: 'اسم‌ها همین‌جاست و پخش از تلگرام کورمگا است. فایل دانلود این صفحه نیست.',
    to: '/blog/خبر-gta-6-آلبوم-the-album',
    cta: 'لیست آهنگ‌ها',
    image: '/blog-media/gta6-the-album-cover.webp',
    imageAlt: 'کاور Grand Theft Auto VI: The Album؛ لوسیا و جیسون، فلامینگو و صفحهٔ صورتی',
    kicker: 'خبر داغ',
  },
  {
    title: 'پوستر GTA 6 رفت روی دیوار فروشگاه بریتانیا',
    body: 'RockstarINTEL نوشته ۲۳ سپتامبر پوستر A1 در فروشگاه‌هایی مثل Smyths دیده شده. ۶۷٫۹۹ پوند مال همان قفسه است.',
    to: '/blog/خبر-gta-6-پوستر-فروشگاه',
    cta: 'خبر پوستر فروشگاه',
    image: '/blog-media/gta6-retail-case.webp',
    imageAlt: 'جعبهٔ فیزیکی PS5 از جلو و پشت؛ ۱۹ نوامبر ۲۰۲۶ و PEGI 18 موقت',
    kicker: 'خبر داغ',
  },
  {
    title: 'تابلوی Vice City رفت روی سقف سالن Heat میامی',
    body: 'میامی-دید با راکستار قرارداد ۹۷۵ هزار دلاری بسته. ۲۲ سپتامبر هلیکوپتر حروف Welcome to Vice City را روی Kaseya Center گذاشت.',
    to: '/blog/خبر-gta-6-تابلو-vice-city-میامی',
    cta: 'خبر تابلوی میامی',
    image: '/blog-media/gta6-miami-vice-city-sign.webp',
    imageAlt: 'هلیکوپتر حروف Welcome to Vice City را روی سقف Kaseya Center می‌گذارد',
    kicker: 'خبر داغ',
  },
  {
    title: 'بعد از فرار تموم نمی‌شه؛ پلیس ولت نمی‌کنه',
    body: 'Nelson به فامیتسو گفته تعقیب که قطع شد Heat می‌مونه. لباس عوض کنی یا اسلحه بیندازی، سوءظن پایین می‌آد.',
    to: '/blog/خبر-gta-6-heat-پلیس',
    cta: 'خبر Heat',
    image: '/blog-media/gta6-heat-cover.webp',
    imageAlt: 'لوسیا و جیسون با لباس مشکی وسط خزانه؛ پول در هوا',
    kicker: 'خبر داغ',
  },
  {
    title: 'ساعت لانچ GTA 6 دور دنیا یکی نیست',
    body: 'Eurogamer از جدول استور نوشته PS5 چند ریجن جدا داره. ریجن اکانت مشخص می‌کنه کی باز می‌شه، نه جایی که نشستی.',
    to: '/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست',
    cta: 'خبر ساعت لانچ',
    image: '/media/blog/cover-67903972b7-f50f6b7bb6.webp',
    imageAlt: 'کاور خبر ساعت لانچ GTA 6',
    kicker: 'خبر داغ',
  },
  {
    title: 'GTA 6 شاتگان از هوا درنمیاد',
    body: 'Nelson به TGG گفته اسلحه دیگه از جیب نامرئی درنمیاد؛ مردم به سلاح دیده واکنش می‌دن. این مصاحبه‌ست، نه شایعه.',
    to: '/blog/خبر-gta-6-اسلحه-npc',
    cta: 'خبر اسلحه و مردم',
    image: '/blog-media/gta6-weapons-npc-cover.webp',
    imageAlt: 'خیابان شبانه؛ سلاح بلند روی کمر بین عابرها',
    kicker: 'خبر داغ',
  },
  {
    title: 'نقد و بررسی جی‌تی‌ای ۶ (GTA 6)',
    body: 'از فوتیج رسمی نت‌فلیکس: تعویض جفت، Wanted شش‌ستاره، Waink، Combat و Focus.',
    to: '/blog/khabar-gta-6-gameplay-netflix',
    cta: 'نقد و بررسی جی‌تی‌ای ۶',
    image: '/media/blog-media/gta6-netflix-cover.jpg',
    imageAlt: 'کاور نگاه تمدیدشده GTA 6 روی نت‌فلیکس',
    kicker: 'خبر داغ',
  },
  {
    title: 'مرخصی ارتش آمریکا برای GTA 6',
    body: 'یه یگان تو Fort Stewart چهار روز مرخصی هم‌زمان با عرضه پیشنهاد داده.',
    to: '/blog/khabar-gta-6-merkhasi-artesh-amerika',
    cta: 'خبر ارتش',
    image: '/blog-media/gta6-army-esports.webp',
    imageAlt: 'کاور خبر مرخصی GTA 6 برای سربازان ارتش آمریکا',
    kicker: 'ترند',
  },
  {
    title: 'تعویض Lucia و Jason وسط تعقیب',
    body: 'Gamespot از مصاحبه Dazed نوشته وسط تعقیب هم می‌شه بین این دو پرید.',
    to: '/blog/khabar-gta-6-taaviz-lucia-jason',
    cta: 'خبر تعویض',
    image: '/blog-media/gta-6-lucia-jason-bar.webp',
    imageAlt: 'کاور خبر تعویض Lucia و Jason در GTA 6',
    kicker: 'گیم‌پلی',
  },
  {
    title: 'فعالیت‌های جانبی GTA 6',
    body: 'چتر، باشگاه، اسکوتر و بقیه از فوتیج رسمی؛ فکت رو از حدس گیمزرادار جدا کردیم.',
    to: '/blog/khabar-gta-6-faaliat-janebi',
    cta: 'لیست فعالیت',
    image: '/blog-media/gta6-side-parachute.webp',
    imageAlt: 'Lucia با چتر نجات بالای Vice City در GTA 6',
    kicker: 'گیم‌پلی',
  },
];

const BUY_PATH = [
  {
    n: '۱',
    title: 'ادیشن رو مشخص کن',
    body: 'استاندارد ۷۹.۹۹ دلار یا Ultimate ۹۹.۹۹ دلار؛ اسم ادیشن رو با آفر فروشگاه یکی کن.',
    to: '#gta6-editions-heading',
    cta: 'استاندارد یا آلتیمیت',
  },
  {
    n: '۲',
    title: 'ظرفیت رو انتخاب کن',
    body: 'برای استوری آفلاین معمولاً ۱؛ برای آنلاین و GTA Online معمولاً ۲ یا ۳.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
  {
    n: '۳',
    title: 'قیمت فروشگاه‌ها رو مقایسه کن',
    body: 'جدول اکانت قانونی رو ببین؛ دلار رسمی با تومان فروشگاه یکی نیست.',
    to: '/game/ps-gta6',
    cta: 'مقایسه قیمت فروشگاه‌ها',
  },
  {
    n: '۴',
    title: 'تو فروشگاه بخر',
    body: 'کورمگا فروشنده نیست. با «مشاهده در فروشگاه» پرداخت رو اون‌جا تمام کن.',
    to: '/guides/legal-ps-accounts',
    cta: 'اکانت قانونی چیست؟',
  },
];

const BUY_CARDS = [
  {
    title: 'قیمت اکانت قانونی GTA 6',
    body: 'ظرفیت رو فیلتر کن و با «مشاهده در فروشگاه» خرید رو تو سایت همون فروشگاه تمام کن.',
    to: '/game/ps-gta6',
    cta: 'صفحه قیمت GTA 6',
  },
  {
    title: 'مقاله کمپین جی‌تی‌ای ۶',
    body: 'خبر، ظرفیت، مسیر خرید و رصد قیمت اکانت قانونی تو یه مطلب.',
    to: '/blog/gheymat-account-gta-6',
    cta: 'خواندن مقاله کمپین',
  },
  {
    title: 'ظرفیت مناسب برای GTA VI',
    body: 'برای آنلاین و آفلاین معمولاً ظرفیت ۲ مطرحه؛ جزئیات رو تو راهنمای ظرفیت بخون.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
];

const EDITIONS = [
  {
    name: 'استاندارد',
    price: '۷۹.۹۹ دلار',
    note: 'داستان اصلی',
    points: [
      'کمپین تک‌نفره Grand Theft Auto VI',
      'روی PS5 و Xbox Series X|S می‌آد',
      'نسخه فیزیکی هم کد دانلوده، نه دیسک کامل بازی',
    ],
  },
  {
    name: 'Ultimate Edition',
    price: '۹۹.۹۹ دلار',
    note: 'محتوای اضافه',
    points: [
      'همون بازی اصلی + خودرو، سلاح، لباس و مأموریت انحصاری',
      '۲۰ دلار گرون‌تر از استاندارد',
      'بعد از خرید استاندارد هم می‌شه با حدود ۲۰ دلار ارتقا داد',
    ],
  },
];

function GuideArt({ src, alt, caption, className = '', eager = false }) {
  return (
    <figure className={`gta6-art ${className}`.trim()}>
      {src ? (
        <img
          src={src}
          alt={alt}
          width={1120}
          height={630}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : null}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export default function Gta6Landing() {
  const { hash } = useLocation();
  const featured = HOT_NEWS.find((item) => item.featured);
  const restNews = HOT_NEWS.filter((item) => item.featured !== true);

  useEffect(() => {
    if (!hash || hash.length < 2) return undefined;
    const id = decodeURIComponent(hash.slice(1));
    const el = document.getElementById(id);
    if (!el) return undefined;
    el.scrollIntoView({ block: 'start' });
    return undefined;
  }, [hash]);

  return (
    <div className="page gta6-landing">
      <Seo
        title="انتشار جی‌تی‌ای ۶ | نقد و بررسی و پیش‌فروش GTA 6"
        description="انتشار ۱۹ نوامبر ۲۰۲۶، تریلر لانچ ۱۵ اکتبر، لوسیا و پیش‌فروش GTA 6 / GTA VI — قیمت اکانت رو تو جدول فروشگاه‌های کورمگا ببین."
        path={GTA6_LANDING_PATH}
        image="/banners/gta-6.webp"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'جی‌تی‌ای ۶', url: '/game/ps-gta6' },
            { name: 'راهنما و انتشار', url: GTA6_LANDING_PATH },
          ]),
          faqJsonLd(FAQ),
          howToJsonLd({
            name: 'خرید اکانت قانونی GTA 6 در ایران',
            description:
              'ادیشن و ظرفیت رو مشخص کن، قیمت فروشگاه‌ها رو تو کورمگا مقایسه کن، خرید رو تو سایت فروشگاه تمام کن.',
            path: '/game/ps-gta6',
            steps: BUY_PATH.map((step) => ({
              name: step.title,
              text: step.body,
              url: step.to.startsWith('#')
                ? `${GTA6_LANDING_PATH}${step.to}`
                : step.to,
            })),
          }),
        ]}
      />

      <header className="gta6-hero">
        <GuideArt
          className="gta6-hero-art"
          src="/banners/gta-6.webp"
          alt="بنر جی‌تی‌ای ۶ — وایس سیتی و لوگو GTA VI"
          eager
        />
        <div className="gta6-hero-shade" aria-hidden="true" />
        <div className="gta6-hero-copy">
          <p className="gta6-kicker">Coming soon · به‌زودی</p>
          <p className="gta6-hero-word">Grand Theft Auto VI</p>
          <h1>
            خوش آمدید به{' '}
            <span className="gta6-hero-name">جی‌تی‌ای ۶</span>
          </h1>
          <p className="gta6-hero-lead">
            جی‌تی‌ای هیچ‌وقت بازیِ تمام‌کردن نبود؛ شهری بود که توش می‌ماندی، مسیر را عوض
            می‌کردی و شب را تا صبح می‌گذراندی تا وقتی هیچ قانونی جلوت نیست و هیچ‌کس نگاهت
            نمی‌کند، بالاخره بفهمی با آزادی‌ات چه کار می‌کنی.
          </p>
          <p className="gta6-platforms" aria-label="پلتفرم لانچ">
            <span>PlayStation 5</span>
            <span>Xbox Series X|S</span>
            <span>GTA 6 / GTA VI</span>
          </p>
          <div className="gta6-hero-actions">
            <Link to="/game/ps-gta6" className="gta6-btn gta6-btn-primary">
              مقایسه قیمت
            </Link>
            <a href="#gta6-gameplay-heading" className="gta6-btn gta6-btn-ghost">
              تریلر لانچ
            </a>
            <a href="#gta6-faq-heading" className="gta6-btn gta6-btn-ghost">
              سوالات متداول
            </a>
          </div>
        </div>
      </header>

      <ul className="gta6-stats" aria-label="خلاصه جی‌تی‌ای ۶">
        <li>
          <span>انتشار جی‌تی‌ای ۶</span>
          <strong>۱۹ نوامبر ۲۰۲۶</strong>
          <em>۲۸ آبان ۱۴۰۵</em>
        </li>
        <li>
          <span>پلتفرم لانچ</span>
          <strong>PS5 و Xbox</strong>
          <em>Series X|S · PC بعداً</em>
        </li>
        <li>
          <span>سازنده و ناشر</span>
          <strong>Rockstar Games</strong>
          <em>پیش‌لود ۱۰ نوامبر</em>
        </li>
      </ul>

      <section className="gta6-section" aria-labelledby="gta6-details-heading">
        <h2 id="gta6-details-heading">جزئیات بازی</h2>
        <p>
          جیسون و لوسیا همیشه می‌دونستن ورق به نفع‌شون نیست. یه کار به‌ظاهر آسون خراب
          می‌شه و وسط توطئه جنایی تو ایالت <strong>Leonida</strong> گیر می‌افتن —
          مجبورن بیشتر از همیشه به هم تکیه کنن. این خلاصه رسمی صفحه{' '}
          <a
            href="https://store.rockstargames.com/game/buy-gta-vi"
            rel="noopener noreferrer"
            target="_blank"
          >
            فروشگاه Rockstar
          </a>
          {' '}ـه، نه داستان ساختگی.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-trailers-heading">
        <h2 id="gta6-trailers-heading">تریلر</h2>
        <p>
          تازه‌ترینش تریلر لانچ ۱۵ اکتبر است، بعد از نگاه نتفلیکس. تریلر ۱ و ۲ هم روی یوتیوب رسمی Rockstar ـه.
        </p>
        <div className="gta6-trailer-grid">
          {TRAILERS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="gta6-trailer"
              rel="noopener noreferrer"
              target="_blank"
            >
              <p className="gta6-news-kicker">{item.title}</p>
              <h3>{item.body}</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-gameplay-heading">
        <h2 id="gta6-gameplay-heading">تریلر لانچ</h2>
        <a
          className="gta6-vod"
          data-testid="gta6-vod"
          href={LAUNCH_TRAILER_WATCH}
          rel="noopener noreferrer"
          target="_blank"
          aria-label="تماشای تریلر لانچ GTA 6 روی یوتیوب"
        >
          <img
            src={LAUNCH_TRAILER_POSTER}
            srcSet="/blog-media/gta6-launch-trailer-poster-800.webp 800w, /blog-media/gta6-launch-trailer-poster.webp 1280w"
            sizes="(max-width: 860px) 100vw, 1120px"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
          />
          <span className="gta6-vod-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" focusable="false">
              <path d="M8 5.14v13.72L19.5 12 8 5.14z" fill="currentColor" />
            </svg>
          </span>
        </a>
        <p className="gta6-vod-caption">
          تریلر لانچ ۱۵ اکتبر، ویدیوی بعد از نگاه نتفلیکس. محدودیت سنی داره و روی یوتیوب باز می‌شه. همین ویدیو داخل{' '}
          <Link to={EDGE_TRAILER_POST} className="link-accent">
            خبر جزئیات Edge
          </Link>
          {' '}هست. اگه یوتیوب فیلتره،{' '}
          <a href={LAUNCH_TRAILER_PAGE} rel="noopener noreferrer" target="_blank">
            صفحهٔ رسمی راکستار
          </a>{' '}
          را باز کن.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-buy-path-heading">
        <h2 id="gta6-buy-path-heading">مسیر خرید قانونی GTA 6 در ایران</h2>
        <p>
          کورمگا فروش آگهی نیست. ادیشن و ظرفیت رو همین‌جا مشخص می‌کنی، قیمت رو تو
          جدول می‌بینی، خرید رو تو فروشگاه تمام می‌کنی.
        </p>
        <ol className="gta6-steps">
          {BUY_PATH.map((step) => (
            <li key={step.n} className="gta6-step">
              <span className="gta6-step-n" aria-hidden="true">
                {step.n}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {step.to.startsWith('#') ? (
                  <a href={step.to} className="link-accent">
                    {step.cta}
                  </a>
                ) : (
                  <Link to={step.to} className="link-accent">
                    {step.cta}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-release-heading">
        <h2 id="gta6-release-heading">جی‌تی‌ای ۶ کی منتشر می‌شه؟</h2>
        <p>
          به گفته <strong>Rockstar</strong>، جی‌تی‌ای ۶ (
          <strong>GTA 6</strong> / <strong>GTA VI</strong>) می‌آد{' '}
          <strong>۱۹ نوامبر ۲۰۲۶</strong> — حدود <strong>۲۸ آبان ۱۴۰۵</strong> روی
          PlayStation 5 و Xbox Series X|S. تاریخ لانچ کنسول‌ها عوض نشده؛ شایعه تأخیر رو
          مبنای خرید نذار.
        </p>
        <p>
          جزئیات خبر و مسیر خرید رو تو{' '}
          <Link to="/blog/gheymat-account-gta-6" className="link-accent">
            مقاله کمپین جی‌تی‌ای ۶
          </Link>{' '}
          ببین.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-preorder-heading">
        <h2 id="gta6-preorder-heading">پیش‌فروش GTA 6 و پاداش Rockstar</h2>
        <p>
          پیش‌فروش رسمی Rockstar تا <strong>۲۰ نوامبر ۲۰۲۶</strong> (۲۹ آبان ۱۴۰۵) بسته{' '}
          <strong>Vintage Vice City Pack</strong> می‌ده — برای استاندارد و Ultimate.
        </p>
        <p>
          پیش‌فروش اکانت قانونی فروشگاه‌های ایران رو از{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت GTA 6
          </Link>{' '}
          چک کن. تا آفر نباشه، عدد تومان نساز.
        </p>
      </section>

      <section className="gta6-section gta6-split" aria-labelledby="gta6-lucia-heading">
        <div>
          <h2 id="gta6-lucia-heading">لوسیا در جی‌تی‌ای ۶</h2>
          <p>
            <strong>لوسیا</strong> (<strong>Lucia</strong>) یکی از دو شخصیت اصلی رسمی{' '}
            <strong>GTA 6</strong> ـه، کنار <strong>Jason</strong>. تریلرهای Rockstar این رو
            تأیید کردن؛ فضای Vice City هم از همون‌جا اومده.
          </p>
          <p>
            تعویض Lucia و Jason وسط تعقیب رو تو{' '}
            <Link to="/blog/khabar-gta-6-taaviz-lucia-jason" className="link-accent">
              خبر تعویض شخصیت
            </Link>{' '}
            ببین. نقد همین فوتیج تو{' '}
            <Link to="/blog/khabar-gta-6-gameplay-netflix" className="link-accent">
              نقد و بررسی جی‌تی‌ای ۶
            </Link>{' '}
            ـه. فعالیت‌های جانبی همون فوتیج:{' '}
            <Link to="/blog/khabar-gta-6-faaliat-janebi" className="link-accent">
              چتر، باشگاه، اسکوتر
            </Link>
            .
          </p>
        </div>
        <GuideArt
          src="/banners/gta6-lucia-jason-car.webp"
          alt="لوسیا و Jason داخل ماشین زرد در Vice City"
          caption="لوسیا · Jason · Vice City"
        />
      </section>

      <section className="gta6-section" aria-label="خبرهای GTA 6">
        <h2>خبر داغ</h2>
        {featured ? (
          <Link to={featured.to} className="gta6-news-feature">
            <GuideArt
              src={featured.image}
              alt={featured.imageAlt}
              caption={featured.imageAlt}
            />
            <div>
              <p className="gta6-news-kicker">{featured.kicker}</p>
              <h3>{featured.title}</h3>
              <p>{featured.body}</p>
              <span className="link-accent">{featured.cta}</span>
            </div>
          </Link>
        ) : null}
        <div className="gta6-news-grid">
          {restNews.map((item) => (
            <Link key={item.to} to={item.to} className="gta6-news-card">
              <GuideArt src={item.image} alt={item.imageAlt} />
              <p className="gta6-news-kicker">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="link-accent">{item.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-editions-heading">
        <h2 id="gta6-editions-heading">نسخه استاندارد یا Ultimate؟</h2>
        <p>
          Rockstar دو نسخه اعلام کرده. قیمت زیر <strong>دلار رسمی</strong> ـه، نه قیمت
          تومان فروشگاه‌های ایران. پیش‌لود از <strong>۱۰ نوامبر ۲۰۲۶</strong> شروع
          شده. نسخه فیزیکی فقط کد دانلود داخل جعبه. اسم ادیشن رو تو{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت GTA 6
          </Link>{' '}
          با آفر فروشگاه یکی کن.
        </p>
        <div className="gta6-edition-grid">
          {EDITIONS.map((item) => (
            <article key={item.name} className="gta6-edition">
              <p className="gta6-news-kicker">{item.note}</p>
              <h3>{item.name}</h3>
              <p className="gta6-edition-price">{item.price}</p>
              <ul className="gta6-list">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <ul className="gta6-list">
          <li>
            پاداش پیش‌فروش / خرید تا ۲۰ نوامبر رو تو بخش{' '}
            <a href="#gta6-preorder-heading" className="link-accent">
              پیش‌فروش GTA 6
            </a>{' '}
            بخون.
          </li>
          <li>
            جزئیات خرید و ظرفیت رو تو{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
            مقاله کمپین جی‌تی‌ای ۶
          </Link>{' '}
          ببین.
          </li>
        </ul>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-pc-heading">
        <h2 id="gta6-pc-heading">نسخه PC همزمان نمیاد</h2>
        <p>
          لانچ ۱۹ نوامبر فقط <strong>PlayStation 5</strong> و{' '}
          <strong>Xbox Series X|S</strong> ـه. Rockstar هنوز تاریخ PC نداده؛ شایعه ماه
          و سال رو مبنای خرید نذار. اگه اکانت قانونی PlayStation می‌خوای، مسیر همون{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            صفحه قیمت
          </Link>{' '}
          ـه.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-netflix-heading">
        <h2 id="gta6-netflix-heading">نگاه تمدیدشده نت‌فلیکس</h2>
        <p>
          رویداد رسمی <strong>Grand Theft Auto VI: An Extended Look</strong> روز{' '}
          <strong>۲۷ آگوست ۲۰۲۶</strong> پخش شد. تریلر لانچ ۱۵ اکتبر بعد از همونه و بالاست. نقد فوتیج نت‌فلیکس:{' '}
          <Link to="/blog/khabar-gta-6-gameplay-netflix" className="link-accent">
            نقد و بررسی جی‌تی‌ای ۶
          </Link>
          . فعالیت‌های جانبی همون فوتیج:{' '}
          <Link to="/blog/khabar-gta-6-faaliat-janebi" className="link-accent">
            از چتر تا اسکوتر
          </Link>
          .
        </p>
        <ul className="gta6-list">
          <li>
            تریلرهای رسمی و صفحه بازی:{' '}
            <a href={ROCKSTAR_VI_URL} rel="noopener noreferrer" target="_blank">
              rockstargames.com/VI
            </a>
          </li>
          <li>
            از تریلرها تا الان چی مشخص شده:{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              مقاله کمپین
            </Link>
          </li>
        </ul>
      </section>

      <section className="gta6-section">
        <h2>قیمت اکانت قانونی GTA 6 رو چطور ببینم؟</h2>
        <p>
          کورمگا فروشنده نیست. وقتی فروشگاه‌ها آفر اکانت قانونی برای{' '}
          <strong>GTA 6</strong> ثبت کنن، تو صفحه{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            قیمت اکانت Grand Theft Auto VI
          </Link>{' '}
          جدول مقایسه رو می‌بینی، ظرفیت رو فیلتر می‌کنی و با «مشاهده در فروشگاه» خرید رو
          اون‌جا تمام می‌کنی.
        </p>
        <div className="gta6-buy-grid">
          {BUY_CARDS.map((item) => (
            <article key={item.title} className="gta6-buy-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link to={item.to} className="link-accent">
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
        <ul className="gta6-list">
          <li>
            بازی اصلی کاتالوگ: <Link to="/game/ps-gta6">ps-gta6</Link> — Grand Theft Auto
            VI / جی‌تی‌ای ۶
          </li>
          <li>
            اگه آفر جدا برای استاندارد و آلتیمیت اومد، اسم ادیشن رو بخون و قیمت رو جدا
            مقایسه کن — ۷۹.۹۹ و ۹۹.۹۹ دلار قیمت بین‌المللیه، نه تومان فروشگاه.
          </li>
          <li>
            قبل از پرداخت، ظرفیت و شرایط همون فروشگاه رو دوباره چک کن —{' '}
            <Link to="/blog/checklist-kharid-account-ghanooni" className="link-accent">
              چک‌لیست خرید اکانت قانونی
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-faq-heading">
        <h2 id="gta6-faq-heading">سوالات پرتکرار</h2>
        <div className="gta6-faq" data-testid="gta6-faq">
          {FAQ.map((item) => (
            <details key={item.q} className="gta6-faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="gta6-section gta6-closing">
        <h2>ادامه مسیر</h2>
        <p>
          مسیر خرید قانونی GTA 6 در ایران همینه: ادیشن، ظرفیت، جدول قیمت، خرید تو
          فروشگاه. صفحه قیمت رو بوکمارک کن.
        </p>
        <div className="gta6-hero-actions">
          <Link to="/game/ps-gta6" className="gta6-btn gta6-btn-primary">
            رفتن به قیمت GTA 6
          </Link>
          <Link to="/blog" className="gta6-btn gta6-btn-ghost">
            همه راهنماهای خرید
          </Link>
          <Link to="/games" className="gta6-btn gta6-btn-ghost">
            کاتالوگ بازی‌ها
          </Link>
        </div>
      </section>
      <Gta6PriceBar />
    </div>
  );
}
