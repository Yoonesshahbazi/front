import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import Gta6Countdown from '../../components/Gta6Countdown';
import SolarIconAll from '../../components/SolarIconAll';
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
    q: 'انتشار جی‌تی‌ای ۶ کی است؟',
    a: 'انتشار جی‌تی‌ای ۶ (GTA 6 / GTA VI) طبق اعلام Rockstar روز ۱۹ نوامبر ۲۰۲۶ است؛ حدود ۲۸ آبان ۱۴۰۵ روی PS5 و Xbox Series X|S. نسخه PC همزمان نمی‌آید.',
  },
  {
    q: 'پیش فروش GTA 6 شروع شده؟',
    a: 'راکستار تا ۲۰ نوامبر ۲۰۲۶ برای پیش‌خرید یا خرید، بسته Vintage Vice City Pack می‌دهد. پیش‌فروش اکانت قانونی در فروشگاه‌های ایران را از جدول قیمت چک کن؛ تا آفر نباشد عدد تومان حدس نزن.',
  },
  {
    q: 'لوسیا در جی‌تی‌ای ۶ کیست؟',
    a: 'لوسیا (Lucia) یکی از دو شخصیت اصلی رسمی GTA 6 است، کنار Jason. تریلرهای Rockstar و نگاه تمدیدشده این را تأیید کرده‌اند.',
  },
  {
    q: 'قیمت اکانت قانونی GTA 6 را از کجا ببینم؟',
    a: 'در صفحهٔ مقایسه قیمت Coremega برای Grand Theft Auto VI / GTA VI فروشگاه‌های همگام‌شده را یک‌جا می‌بینید. خرید در سایت همان فروشگاه انجام می‌شود. عدد دلاری ادیشن با قیمت تومان فروشگاه‌ها یکی نیست.',
  },
  {
    q: 'GTA 6 و GTA VI و جی تی ای 6 یکی هستند؟',
    a: 'بله. جی‌تی‌ای ۶، جی تی ای 6، GTA 6 و GTA VI همه به یک بازی اشاره دارند: Grand Theft Auto VI.',
  },
  {
    q: 'استاندارد بگیرم یا Ultimate؟',
    a: 'نسخهٔ استاندارد ۷۹.۹۹ دلار داستان اصلی را دارد. Ultimate Edition با ۹۹.۹۹ دلار محتوای اضافه (خودرو، سلاح، لباس و مأموریت انحصاری) می‌دهد. بعداً می‌شود با حدود ۲۰ دلار ارتقا داد. اسم ادیشن را در آفر فروشگاه بخوان.',
  },
  {
    q: 'نسخه PC بازی GTA 6 کی می‌آید؟',
    a: 'روی تاریخ لانچ کنسول‌ها نمی‌آید. Rockstar هنوز تاریخ PC اعلام نکرده. صفحهٔ قیمت Coremega برای اکانت قانونی پلی‌استیشن است.',
  },
  {
    q: 'نقد و بررسی جی‌تی‌ای ۶ از کجا بخوانم؟',
    a: 'نقد و بررسی جی‌تی‌ای ۶ (GTA 6 / GTA VI) از فوتیج رسمی نگاه تمدیدشده در مطلب نقد گیم‌پلی است. فهرست تصویری فعالیت‌های جانبی همان فوتیج صفحه جدا دارد.',
  },
  {
    q: 'فعالیت‌های جانبی GTA 6 کدام‌اند؟',
    a: 'تو نگاه تمدیدشده قایق هوایی، اسکوتر، بسکتبال، غواصی، باشگاه، چتر نجات، کلاب و میدان تیر دیده شد. فهرست کامل با عکس هر بخش در مطلب فعالیت‌های جانبی است.',
  },
  {
    q: 'Coremega اکانت GTA 6 می‌فروشد؟',
    a: 'خیر. Coremega مقایسه‌گر قیمت است؛ رتبهٔ قیمت دستکاری نمی‌شود و خرید در فروشگاه انجام می‌شود.',
  },
  {
    q: 'قبل از خرید اکانت قانونی GTA 6 چه چیزی را چک کنم؟',
    a: 'نوع ظرفیت (۱/۲/۳ در پلی‌استیشن)، موجودی، اسم ادیشن (استاندارد یا آلتیمیت) و شرایط فروشگاه را قبل از پرداخت دوباره ببینید.',
  },
  {
    q: 'پیش‌لود رسمی GTA 6 کی شروع می‌شود؟',
    a: 'طبق فروشگاه Rockstar، پیش‌لود از ۱۲ نوامبر ۲۰۲۶ شروع می‌شود. نسخه فیزیکی فقط کد دانلود داخل جعبه است، نه دیسک کامل بازی.',
  },
];

const JUMPS = [
  { href: '#gta6-details-heading', label: 'جزئیات بازی' },
  { href: '#gta6-trailers-heading', label: 'تریلر' },
  { href: '#gta6-shots-heading', label: 'اسکرین‌شات' },
  { href: '#gta6-features-heading', label: 'سیستم‌ها' },
  { href: '#gta6-editions-heading', label: 'ادیشن' },
  { href: '#gta6-faq-heading', label: 'سوالات' },
];

const TRAILERS = [
  {
    title: 'Trailer 1',
    body: 'اولین تریلر رسمی Rockstar؛ Vice City و لوسیا.',
    href: 'https://www.rockstargames.com/VI',
  },
  {
    title: 'Trailer 2',
    body: 'تریلر دوم رسمی؛ همان صفحهٔ بازی راکستار.',
    href: 'https://www.rockstargames.com/VI',
  },
  {
    title: 'Extended Look',
    body: 'نگاه تمدیدشده رسمی؛ نقد گیم‌پلی را همین‌جا بخوان.',
    href: '/blog/khabar-gta-6-gameplay-netflix',
    internal: true,
  },
];

const SHOTS = [
  {
    src: '/blog-media/gta6-side-parachute.webp',
    alt: 'اسکرین‌شات گیم‌پلی رسمی: Lucia با چتر نجات بالای Vice City',
  },
  {
    src: '/blog-media/gta6-side-basketball.webp',
    alt: 'اسکرین‌شات گیم‌پلی رسمی: Jason در حال پرتاب بسکتبال جلوی خانه ساحلی',
  },
  {
    src: '/blog-media/gta6-side-gym.webp',
    alt: 'اسکرین‌شات گیم‌پلی رسمی: Lucia در حال وزنه زدن در باشگاه',
  },
  {
    src: '/blog-media/gta6-side-airboat.webp',
    alt: 'اسکرین‌شات گیم‌پلی رسمی: قایق هوایی روی آب باتلاقی Leonida',
  },
];

const FEATURES = [
  {
    icon: 'invite',
    title: 'جفت لوسیا و جیسون',
    body: 'لوسیا و جیسون یک واحد کنترل‌پذیرند، نه دو کمپین جدا. وقتی با هم‌اند تعویض آنی است؛ یکی می‌راند و دیگری شلیک می‌کند.',
  },
  {
    icon: 'navigate',
    title: 'تعامل با دنیا',
    body: 'نگه داشتن تریگر و پرامپت زمینه‌ای، همان لایهٔ Red Dead Redemption 2، این‌بار در Vice City متراکم. NPC اگر زیاد گوش بدهی متوجه می‌شود.',
  },
  {
    icon: 'star',
    title: 'Wanted شش‌ستاره',
    body: 'شش ستاره برگشته. پلیس روی مینی‌مپ پین نیست. هویت زیر ستاره‌ها می‌ماند؛ فرار یعنی عوض کردن شکل، نه فقط گاز دادن تا لبهٔ نقشه.',
  },
  {
    icon: 'shop',
    title: 'دزدی ماشین با Waink',
    body: 'دکمهٔ جادویی برای هر ماشین نیست. اپ Waink قفل، آلارم، ترکر، ارزش فروش و نوع ابزار را می‌گوید. دزدی ماشین تصمیم با ابزار است.',
  },
  {
    icon: 'like',
    title: 'Combat و Focus',
    body: 'Focus زمان را کند می‌کند و نقاط ضعف را نشان می‌دهد. استقامت melee ته می‌کشد. دنیا فقط تو را مسلح نکرده.',
  },
  {
    icon: 'user',
    title: 'Criminal Profile',
    body: 'جدا از سیستم رابطه است. مسیر اجباری خوب و بد ندارد؛ خشونتِ اضافه پروفایل را کج می‌کند و واکنش دنیا عوض می‌شود.',
  },
  {
    icon: 'heart',
    title: 'فعالیت‌های فرعی',
    body: 'مینی‌گیم آمار کاراکتر را تغذیه می‌کند؛ وقت‌کشی خالی نیست. بسکتبال، قایق، باشگاه و بقیه به Focus و رابطه وصل می‌شوند.',
  },
  {
    icon: 'widget',
    title: 'Vice City زنده',
    body: 'ترافیک و کلاب متراکم است. شبکه اجتماعی داخل بازی کار می‌کند؛ شهر پس‌زمینه نیست، لایهٔ اجتماعی دارد.',
  },
];

const HOT_NEWS = [
  {
    title: 'GTA 6 شاتگان از هوا درنمیاد',
    body: 'Nelson به TGG گفته اسلحه دیگر از جیب نامرئی درنمی‌آید؛ مردم به سلاح دیده واکنش می‌دهند. فکت مصاحبه را از شایعه جدا کردیم.',
    to: '/blog/خبر-gta-6-اسلحه-npc',
    cta: 'خبر اسلحه و مردم',
    image: '/blog-media/gta6-weapons-npc-cover.webp',
    imageAlt: 'خیابان شبانه؛ سلاح بلند روی کمر بین عابرها',
    kicker: 'خبر داغ',
    featured: true,
  },
  {
    title: 'نقد و بررسی جی‌تی‌ای ۶ (GTA 6)',
    body: 'نقد و بررسی جی‌تی‌ای ۶ از فوتیج رسمی نت‌فلیکس: تعویض جفت، Wanted شش‌ستاره، Waink، Combat و Focus.',
    to: '/blog/khabar-gta-6-gameplay-netflix',
    cta: 'نقد و بررسی جی‌تی‌ای ۶',
    image: '/media/blog-media/gta6-netflix-cover.jpg',
    imageAlt: 'کاور نگاه تمدیدشده GTA 6 روی نت‌فلیکس',
    kicker: 'خبر داغ',
  },
  {
    title: 'پس‌فردا GTA 6 روی نت‌فلیکس',
    body: '۲۷ اوت نگاه تمدیدشده رسمی؛ ساعت ایران اینجاست.',
    to: '/blog/khabar-gta-6-netflix-pasfarda',
    cta: 'خواندن خبر',
    image: '/media/blog-media/gta6-netflix-cover.jpg',
    imageAlt: 'کاور نگاه تمدیدشده GTA 6 روی نت‌فلیکس',
    kicker: 'ساعت پخش',
  },
  {
    title: 'یوتیوب GTA 6؛ ۴:۳۰ بامداد ایران',
    body: 'نت‌فلیکس ۲۲:۳۰ پنجشنبه؛ نسخه رایگان یوتیوب صبح جمعه. ۲۶ دقیقه گیم‌پلی از PS5.',
    to: '/blog/khabar-gta-6-netflix-saat-iran',
    cta: 'ساعت ایران',
    image: '/blog-media/gta6-netflix-live-breakdown.webp',
    imageAlt: 'کاور نگاه تمدیدشده GTA 6؛ نت‌فلیکس و یوتیوب',
    kicker: 'ساعت پخش',
  },
  {
    title: 'مرخصی ارتش آمریکا برای GTA 6',
    body: 'یک یگان در Fort Stewart چهار روز مرخصی هم‌زمان با عرضه پیشنهاد داده.',
    to: '/blog/khabar-gta-6-merkhasi-artesh-amerika',
    cta: 'خبر ارتش',
    image: '/blog-media/gta6-army-esports.webp',
    imageAlt: 'کاور خبر مرخصی GTA 6 برای سربازان ارتش آمریکا',
    kicker: 'ترند',
  },
  {
    title: 'تعویض Lucia و Jason وسط تعقیب',
    body: 'از مصاحبه Dazed به روایت گیم‌اسپات: وسط تعقیب هم می‌شود بین این دو پرید.',
    to: '/blog/khabar-gta-6-taaviz-lucia-jason',
    cta: 'خبر تعویض',
    image: '/blog-media/gta-6-lucia-jason-bar.webp',
    imageAlt: 'کاور خبر تعویض Lucia و Jason در GTA 6',
    kicker: 'گیم‌پلی',
  },
  {
    title: 'فعالیت‌های جانبی GTA 6',
    body: 'چتر، باشگاه، اسکوتر و بقیه از فوتیج رسمی؛ فکت را از حدس گیمزرادار جدا کردیم.',
    to: '/blog/khabar-gta-6-faaliat-janebi',
    cta: 'لیست فعالیت',
    image: '/blog-media/gta6-side-parachute.webp',
    imageAlt: 'Lucia با چتر نجات بالای Vice City در GTA 6',
    kicker: 'گیم‌پلی',
  },
  {
    title: 'خواب و وزن لوسیا و جیسون',
    body: 'اپ سلامت داخل GTA 6 خواب را می‌سنجه و وزن و عضله را مثل San Andreas جلو می‌برد. فکت مصاحبه را از شایعه جدا کردیم.',
    to: '/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن',
    cta: 'خبر خواب و وزن',
    image: '/media/blog/cover-8dea976ab4-158b32c384.webp',
    imageAlt: 'کاور خبر خواب و وزن Lucia و Jason در GTA 6',
    kicker: 'گیم‌پلی',
  },
];

const BUY_PATH = [
  {
    n: '۱',
    title: 'ادیشن را مشخص کن',
    body: 'استاندارد ۷۹.۹۹ دلار یا Ultimate ۹۹.۹۹ دلار؛ اسم ادیشن را با آفر فروشگاه یکی کن.',
    to: '#gta6-editions-heading',
    cta: 'استاندارد یا آلتیمیت',
  },
  {
    n: '۲',
    title: 'ظرفیت را انتخاب کن',
    body: 'برای استوری آفلاین معمولاً ۱؛ برای آنلاین و GTA Online معمولاً ۲ یا ۳.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
  {
    n: '۳',
    title: 'قیمت فروشگاه‌ها را مقایسه کن',
    body: 'جدول اکانت قانونی را ببین؛ دلار رسمی با تومان فروشگاه یکی نیست.',
    to: '/game/ps-gta6',
    cta: 'مقایسه قیمت فروشگاه‌ها',
  },
  {
    n: '۴',
    title: 'در فروشگاه بخر',
    body: 'Coremega فروشنده نیست. با «مشاهده در فروشگاه» پرداخت را آنجا تمام کن.',
    to: '/guides/legal-ps-accounts',
    cta: 'اکانت قانونی چیست؟',
  },
];

const BUY_CARDS = [
  {
    title: 'قیمت اکانت قانونی GTA 6',
    body: 'ظرفیت را فیلتر کنید و با «مشاهده در فروشگاه» خرید را در سایت همان فروشگاه تمام کنید.',
    to: '/game/ps-gta6',
    cta: 'صفحه قیمت GTA 6',
  },
  {
    title: 'مقاله کمپین جی‌تی‌ای ۶',
    body: 'اخبار، ظرفیت، مسیر خرید و رصد قیمت اکانت قانونی در یک مطلب.',
    to: '/blog/gheymat-account-gta-6',
    cta: 'خواندن مقاله کمپین',
  },
  {
    title: 'ظرفیت مناسب برای GTA VI',
    body: 'برای تجربه آنلاین/آفلاین معمولاً ظرفیت ۲ مطرح است؛ جزئیات را در راهنمای ظرفیت بخوانید.',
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
      'عرضه روی PS5 و Xbox Series X|S',
      'نسخه فیزیکی هم کد دانلود است، نه دیسک کامل بازی',
    ],
  },
  {
    name: 'Ultimate Edition',
    price: '۹۹.۹۹ دلار',
    note: 'محتوای اضافه',
    points: [
      'همان بازی اصلی + خودرو، سلاح، لباس و مأموریت انحصاری',
      '۲۰ دلار گران‌تر از استاندارد',
      'بعد از خرید استاندارد هم می‌شود با حدود ۲۰ دلار ارتقا داد',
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
  const featured = HOT_NEWS.find((item) => item.featured);
  const restNews = HOT_NEWS.filter((item) => item.featured !== true);

  return (
    <div className="page gta6-landing">
      <Seo
        title="انتشار جی‌تی‌ای ۶ | نقد و بررسی و پیش‌فروش GTA 6"
        description="انتشار ۱۹ نوامبر ۲۰۲۶، نقد نگاه تمدیدشده، لوسیا و پیش‌فروش GTA 6 / GTA VI — برای قیمت اکانت به جدول فروشگاه‌های Coremega بروید."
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
              'ادیشن و ظرفیت را مشخص کنید، قیمت فروشگاه‌ها را در Coremega مقایسه کنید، خرید را در سایت فروشگاه تمام کنید.',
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
            {' '}
            (GTA 6 / GTA VI)
          </h1>
          <p className="gta6-hero-lead">
            انتشار جی‌تی‌ای ۶ روز <strong>۱۹ نوامبر ۲۰۲۶</strong> است — حدود{' '}
            <strong>۲۸ آبان ۱۴۰۵</strong> روی PS5 و Xbox Series X|S. پیش‌فروش، لوسیا و
            قیمت اکانت قانونی <strong>GTA 6</strong> را همین‌جا جمع کردیم. Coremega
            فروشنده نیست؛ مقایسه‌گر قیمت است.
          </p>
          <p className="gta6-platforms" aria-label="پلتفرم لانچ">
            <span>PlayStation 5</span>
            <span>Xbox Series X|S</span>
          </p>
          <div className="gta6-hero-actions">
            <Link to="/game/ps-gta6" className="gta6-btn gta6-btn-primary">
              مقایسه قیمت
            </Link>
            <a href="#gta6-features-heading" className="gta6-btn gta6-btn-ghost">
              درباره بازی
            </a>
            <a
              href="https://store.rockstargames.com/game/buy-gta-vi"
              className="gta6-btn gta6-btn-ghost"
              rel="noopener noreferrer"
              target="_blank"
            >
              فروشگاه رسمی Rockstar
            </a>
          </div>
          <p className="gta6-hero-note">
            تا ۲۰ نوامبر Vintage Vice City Pack · پیش‌لود ۱۲ نوامبر ۲۰۲۶
          </p>
        </div>
      </header>

      <nav className="gta6-jump" aria-label="پرش به بخش‌ها">
        {JUMPS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="gta6-timer" data-testid="gta6-guide-countdown">
        <Gta6Countdown />
      </div>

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
          <em>پیش‌لود ۱۲ نوامبر</em>
        </li>
      </ul>

      <section className="gta6-section" aria-labelledby="gta6-details-heading">
        <h2 id="gta6-details-heading">جزئیات بازی</h2>
        <p>
          جیسون و لوسیا همیشه می‌دانستند ورق به نفع‌شان نیست. یک کار به‌ظاهر آسان خراب
          می‌شود و وسط توطئه‌ای جنایی در ایالت <strong>Leonida</strong> گیر می‌افتند —
          مجبورند بیشتر از همیشه به هم تکیه کنند. این خلاصهٔ رسمی صفحهٔ{' '}
          <a
            href="https://store.rockstargames.com/game/buy-gta-vi"
            rel="noopener noreferrer"
            target="_blank"
          >
            فروشگاه Rockstar
          </a>
          {' '}است، نه داستان ساختگی.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-trailers-heading">
        <h2 id="gta6-trailers-heading">تریلر</h2>
        <p>
          تریلر ۱ و ۲ روی سایت رسمی راکستار است. نگاه تمدیدشده را همین‌جا نقد کردیم.
        </p>
        <div className="gta6-trailer-grid">
          {TRAILERS.map((item) =>
            item.internal ? (
              <Link key={item.title} to={item.href} className="gta6-trailer">
                <p className="gta6-news-kicker">{item.title}</p>
                <h3>{item.body}</h3>
              </Link>
            ) : (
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
            ),
          )}
        </div>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-shots-heading">
        <h2 id="gta6-shots-heading">اسکرین‌شات</h2>
        <p>
          فریم‌های رسمی نگاه تمدیدشده، از خود گیم‌پلی؛ نه پوستر نت‌فلیکس و نه کی‌آرت.
        </p>
        <div className="gta6-shots" data-testid="gta6-shots">
          {SHOTS.map((item) => (
            <figure key={item.src} className="gta6-shot">
              <img src={item.src} alt={item.alt} width={720} height={405} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-features-heading">
        <div className="gta6-features-head">
          <h2 id="gta6-features-heading">سیستم‌های GTA VI</h2>
          <p>هشت سیستمی که نگاه تمدیدشده رسمی نت‌فلیکس نشان داد.</p>
        </div>
        <div className="gta6-feat-grid" data-testid="gta6-features">
          {FEATURES.map((item) => (
            <article key={item.title} className="gta6-feat-card">
              <span className="gta6-feat-tab" aria-hidden="true">
                <SolarIconAll name={item.icon} size={18} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <p className="gta6-features-cta">
          نقد و بررسی جی‌تی‌ای ۶ را در{' '}
          <Link to="/blog/khabar-gta-6-gameplay-netflix" className="link-accent">
            نقد و بررسی جی‌تی‌ای ۶
          </Link>{' '}
          بخوان. فهرست تصویری همان فوتیج:{' '}
          <Link to="/blog/khabar-gta-6-faaliat-janebi" className="link-accent">
            فعالیت‌های جانبی GTA 6
          </Link>
          . اسلحه و واکنش مردم:{' '}
          <Link to="/blog/خبر-gta-6-اسلحه-npc" className="link-accent">
            شاتگان از هوا درنمیاد
          </Link>
          .
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-buy-path-heading">
        <h2 id="gta6-buy-path-heading">مسیر خرید قانونی GTA 6 در ایران</h2>
        <p>
          مرجع Coremega فروش آگهی نیست. ادیشن و ظرفیت را همین‌جا مشخص می‌کنید، قیمت را در
          جدول می‌بینید، خرید را در فروشگاه تمام می‌کنید.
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
        <h2 id="gta6-release-heading">انتشار جی‌تی‌ای ۶ کی است؟</h2>
        <p>
          طبق اعلام <strong>Rockstar</strong>، انتشار جی‌تی‌ای ۶ (
          <strong>GTA 6</strong> / <strong>GTA VI</strong>) روز{' '}
          <strong>۱۹ نوامبر ۲۰۲۶</strong> است — حدود <strong>۲۸ آبان ۱۴۰۵</strong> روی
          PlayStation 5 و Xbox Series X|S. تاریخ لانچ کنسول‌ها عوض نشده؛ شایعهٔ تأخیر را
          مبنای خرید نگذار.
        </p>
        <p>
          جزئیات خبر و مسیر خرید را در{' '}
          <Link to="/blog/gheymat-account-gta-6" className="link-accent">
            مقاله کمپین جی‌تی‌ای ۶
          </Link>{' '}
          ببین.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-preorder-heading">
        <h2 id="gta6-preorder-heading">پیش‌فروش GTA 6 و پاداش راکستار</h2>
        <p>
          پیش‌فروش رسمی راکستار تا <strong>۲۰ نوامبر ۲۰۲۶</strong> (۲۹ آبان ۱۴۰۵) بسته{' '}
          <strong>Vintage Vice City Pack</strong> می‌دهد — برای استاندارد و Ultimate.
        </p>
        <p>
          پیش‌فروش اکانت قانونی در فروشگاه‌های ایران را از{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت GTA 6
          </Link>{' '}
          چک کن. تا آفر نباشد، عدد تومان نساز.
        </p>
      </section>

      <section className="gta6-section gta6-split" aria-labelledby="gta6-lucia-heading">
        <div>
          <h2 id="gta6-lucia-heading">لوسیا در جی‌تی‌ای ۶</h2>
          <p>
            <strong>لوسیا</strong> (<strong>Lucia</strong>) یکی از دو شخصیت اصلی رسمی{' '}
            <strong>GTA 6</strong> است، کنار <strong>Jason</strong>. تریلرهای Rockstar این را
            تأیید کرده‌اند؛ فضای Vice City هم از همان‌جا آمده.
          </p>
          <p>
            تعویض Lucia و Jason وسط تعقیب را در{' '}
            <Link to="/blog/khabar-gta-6-taaviz-lucia-jason" className="link-accent">
              خبر تعویض شخصیت
            </Link>{' '}
            ببین. نقد و بررسی جی‌تی‌ای ۶ در{' '}
            <Link to="/blog/khabar-gta-6-gameplay-netflix" className="link-accent">
              نقد و بررسی جی‌تی‌ای ۶
            </Link>{' '}
            است. فعالیت‌های جانبی همان فوتیج:{' '}
            <Link to="/blog/khabar-gta-6-faaliat-janebi" className="link-accent">
              چتر، باشگاه، اسکوتر
            </Link>
            .
          </p>
        </div>
        <GuideArt
          src="/media/blog-media/gta6-netflix-cover.jpg"
          alt="لوسیا و فضای Vice City برای جی‌تی‌ای ۶"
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
              caption="نگاه تمدیدشده نت‌فلیکس — تصویر جلد خبر"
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
          راکستار دو نسخه اعلام کرده. قیمت زیر <strong>دلار رسمی</strong> است، نه قیمت
          تومان فروشگاه‌های ایران. پیش‌لود از <strong>۱۲ نوامبر ۲۰۲۶</strong> شروع
          می‌شود. نسخه فیزیکی فقط کد دانلود داخل جعبه است. اسم ادیشن را در{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت GTA 6
          </Link>{' '}
          با آفر فروشگاه یکی کنید.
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
            پاداش پیش‌فروش / خرید تا ۲۰ نوامبر را در بخش{' '}
            <a href="#gta6-preorder-heading" className="link-accent">
              پیش‌فروش GTA 6
            </a>{' '}
            بخوان.
          </li>
          <li>
            جزئیات خرید و ظرفیت را در{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              مقاله کمپین جی‌تی‌ای ۶
            </Link>{' '}
            ببینید.
          </li>
        </ul>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-pc-heading">
        <h2 id="gta6-pc-heading">نسخه PC همزمان منتشر نمی‌شود</h2>
        <p>
          لانچ ۱۹ نوامبر فقط <strong>PlayStation 5</strong> و{' '}
          <strong>Xbox Series X|S</strong> است. Rockstar هنوز تاریخ PC نداده؛ شایعهٔ ماه
          و سال را مبنای خرید نگذارید. اگر اکانت قانونی پلی‌استیشن می‌خواهید، مسیر همان{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            صفحه قیمت
          </Link>{' '}
          است.
        </p>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-netflix-heading">
        <h2 id="gta6-netflix-heading">تریلر و نگاه تمدیدشده نت‌فلیکس</h2>
        <p>
          رویداد رسمی <strong>Grand Theft Auto VI: An Extended Look</strong> روز{' '}
          <strong>۲۷ آگوست ۲۰۲۶</strong> پخش شد. نقد و بررسی جی‌تی‌ای ۶ را در{' '}
          <Link to="/blog/khabar-gta-6-gameplay-netflix" className="link-accent">
            نقد و بررسی جی‌تی‌ای ۶
          </Link>{' '}
          بخوان. فعالیت‌های جانبی همان فوتیج:{' '}
          <Link to="/blog/khabar-gta-6-faaliat-janebi" className="link-accent">
            از چتر تا اسکوتر
          </Link>
          . خواب و وزن لوسیا و جیسون:{' '}
          <Link to="/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن" className="link-accent">
            اپ سلامت داخل بازی
          </Link>
          . جدول به وقت ایران، مطابق{' '}
          <Link to="/blog/khabar-gta-6-netflix-pasfarda" className="link-accent">
            خبر پس‌فردا نت‌فلیکس
          </Link>
          {' '}و{' '}
          <Link to="/blog/khabar-gta-6-netflix-saat-iran" className="link-accent">
            ساعت یوتیوب به وقت ایران
          </Link>
          . صفحه نت‌فلیکس طول را ۲۶ دقیقه زده است.
        </p>
        <div className="gta6-table-wrap">
          <table className="gta6-table">
            <caption className="visually-hidden">زمان پخش نگاه تمدیدشده GTA 6 به وقت ایران</caption>
            <thead>
              <tr>
                <th scope="col">کجا</th>
                <th scope="col">زمان به وقت ایران</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">نت‌فلیکس (انحصاری حدود ۶ ساعت)</th>
                <td>۲۷ اوت، ۲۲:۳۰ — شب پنجشنبه</td>
              </tr>
              <tr>
                <th scope="row">یوتیوب و سایت راکستار (عمومی)</th>
                <td>۲۸ اوت، ۴:۳۰ — صبح جمعه</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="gta6-list">
          <li>
            تریلرهای رسمی و صفحهٔ بازی:{' '}
            <a
              href="https://www.rockstargames.com/VI"
              rel="noopener noreferrer"
              target="_blank"
            >
              rockstargames.com/VI
            </a>
          </li>
          <li>
            از تریلرها تا الان چه درآمده:{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              مقاله کمپین
            </Link>
          </li>
        </ul>
      </section>

      <section className="gta6-section">
        <h2>قیمت اکانت قانونی GTA VI را چطور ببینیم؟</h2>
        <p>
          Coremega فروشنده نیست. وقتی فروشگاه‌ها آفر اکانت قانونی برای{' '}
          <strong>GTA 6</strong> ثبت کنند، در صفحهٔ{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            قیمت اکانت Grand Theft Auto VI
          </Link>{' '}
          جدول مقایسه را می‌بینید، ظرفیت را فیلتر می‌کنید و با «مشاهده در فروشگاه» خرید را
          آنجا تمام می‌کنید.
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
            اگر آفر جدا برای استاندارد و آلتیمیت آمد، اسم ادیشن را بخوان و قیمت را جدا
            مقایسه کنید — ۷۹.۹۹ و ۹۹.۹۹ دلار قیمت بین‌المللی است، نه تومان فروشگاه.
          </li>
          <li>
            قبل از پرداخت، ظرفیت و شرایط همان فروشگاه را دوباره چک کنید —{' '}
            <Link to="/blog/checklist-kharid-account-ghanooni" className="link-accent">
              چک‌لیست خرید اکانت قانونی
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="gta6-section" aria-labelledby="gta6-faq-heading">
        <h2 id="gta6-faq-heading">سوالات پرتکرار</h2>
        <dl className="gta6-faq">
          {FAQ.map((item) => (
            <div key={item.q} className="gta6-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="gta6-section gta6-closing">
        <h2>ادامه مسیر</h2>
        <p>
          مسیر خرید قانونی GTA 6 در ایران همین است: ادیشن، ظرفیت، جدول قیمت، خرید در
          فروشگاه. صفحه قیمت را بوکمارک کنید.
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
    </div>
  );
}
