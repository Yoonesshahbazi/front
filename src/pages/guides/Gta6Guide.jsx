import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../../utils/jsonld';

const FAQ = [
  {
    q: 'جی‌تی‌ای ۶ کی منتشر می‌شود؟',
    a: 'طبق اعلام رسمی Rockstar، تاریخ انتشار ۱۹ نوامبر ۲۰۲۶ (حدود ۲۸ آبان ۱۴۰۵) روی PS5 و Xbox Series X|S است.',
  },
  {
    q: 'قیمت اکانت قانونی GTA 6 را از کجا ببینم؟',
    a: 'در صفحهٔ مقایسه قیمت Coremega برای Grand Theft Auto VI / GTA VI فروشگاه‌های همگام‌شده را یک‌جا می‌بینید. خرید در سایت همان فروشگاه انجام می‌شود.',
  },
  {
    q: 'GTA 6 و GTA VI و جی‌تی‌ای ۶ یکی هستند؟',
    a: 'بله. هر سه به یک بازی اشاره دارند: Grand Theft Auto VI. در فارسی معمولاً «جی‌تی‌ای ۶» یا «GTA 6» گفته می‌شود.',
  },
  {
    q: 'Coremega اکانت GTA 6 می‌فروشد؟',
    a: 'خیر. Coremega مقایسه‌گر قیمت است؛ رتبهٔ قیمت دستکاری نمی‌شود و خرید در فروشگاه انجام می‌شود.',
  },
  {
    q: 'قبل از خرید اکانت قانونی GTA 6 چه چیزی را چک کنم؟',
    a: 'نوع ظرفیت (۱/۲/۳ در پلی‌استیشن)، موجودی، ادیشن (استاندارد/آلتیمیت اگر اعلام شد) و شرایط فروشگاه را قبل از پرداخت دوباره ببینید.',
  },
];

const KEYWORD_CARDS = [
  {
    title: 'لیک سایبرلیک و تعقیب راکستار',
    body: 'کلیپ گیم‌پلی GTA 6، تهدید انتشار کل بازی، و احضاریه مایکروسافت و دیسکورد.',
    to: '/blog/khabar-gta-6-cyberleek-lik-rakstar',
    cta: 'خواندن خبر',
  },
  {
    title: 'خبر مرخصی جی‌تی‌ای ۶ — ارتش آمریکا',
    body: 'یگان فورت استوارت برای تمدید خدمت چهار روز مرخصی داده؛ جزئیات و واکنش شبکه‌ها.',
    to: '/blog/khabar-gta-6-merkhasi-artesh-amerika',
    cta: 'خبر ارتش',
  },
  {
    title: 'قیمت اکانت قانونی GTA 6',
    body: 'جدول فروشگاه‌ها را ببینید؛ وقتی آفرها فعال شوند، ظرفیت و قیمت را فیلتر کنید.',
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

export default function Gta6Guide() {
  return (
    <div className="page about-page guide-landing">
      <Seo
        title="جی‌تی‌ای ۶ (GTA 6 / GTA VI) | قیمت اکانت قانونی و زمان انتشار"
        description="همه‌چیز درباره جی‌تی‌ای ۶ (GTA 6 / Grand Theft Auto VI): زمان انتشار پاییز ۲۰۲۶، قیمت اکانت قانونی، ظرفیت و مقایسه فروشگاه‌ها در Coremega."
        path="/guides/gta-6"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'جی‌تی‌ای ۶', url: '/guides/gta-6' },
          ]),
          faqJsonLd(FAQ),
        ]}
      />

      <header className="guide-hero">
        <p className="guide-kicker">خوشهٔ ویژه · تا انتشار آبان</p>
        <h1>جی‌تی‌ای ۶ (GTA 6 / GTA VI)</h1>
        <p className="lead guide-hero-lead">
          برای سرچ‌های <strong>جی‌تی‌ای ۶</strong>، <strong>GTA 6</strong> و{' '}
          <strong>GTA VI</strong> اینجا نقطهٔ شروع Coremega است: زمان انتشار مورد انتظار،
          مسیر خرید اکانت قانونی، و لینک مستقیم به مقایسه قیمت وقتی آفرها فعال شوند.
        </p>
        <div className="guide-hero-actions">
          <Link to="/game/ps-gta6" className="btn-accent">
            قیمت اکانت GTA 6
          </Link>
          <Link to="/guides/kharid-account-ps5" className="btn-plain">
            خرید اکانت PS5
          </Link>
          <Link to="/guides/legal-ps-accounts" className="btn-plain">
            اکانت قانونی چیست؟
          </Link>
        </div>
      </header>

      <section className="about-section guide-pillars" aria-label="کلمات کلیدی GTA 6">
        <h2 className="visually-hidden">مسیرهای خرید و قیمت</h2>
        <div className="guide-pillar-grid">
          {KEYWORD_CARDS.map((item) => (
            <article key={item.title} className="guide-pillar-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link to={item.to} className="link-accent">
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>زمان انتشار GTA 6</h2>
        <p>
          طبق اعلام Rockstar، تاریخ رسمی <strong>Grand Theft Auto VI</strong>{' '}
          <strong>۱۹ نوامبر ۲۰۲۶</strong> است — حدود <strong>۲۸ آبان ۱۴۰۵</strong> روی
          پلی‌استیشن ۵ و ایکس‌باکس Series. جزئیات خبر و مسیر خرید را در{' '}
          <Link to="/blog/gheymat-account-gta-6" className="link-accent">
            مقاله کمپین جی‌تی‌ای
          </Link>{' '}
          ببینید.
        </p>
      </section>

      <section className="about-section">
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
        <ul className="about-list">
          <li>
            بازی اصلی کاتالوگ: <Link to="/game/ps-gta6">ps-gta6</Link> — Grand Theft Auto
            VI / جی‌تی‌ای ۶
          </li>
          <li>
            اگر ادیشن جدا (استاندارد / آلتیمیت) در کاتالوگ باشد، از همان صفحه یا جستجو
            پیدا کنید و قیمت را جدا مقایسه کنید.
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

      <section className="about-section">
        <h2>مقاله کمپین</h2>
        <ul className="about-list">
          <li>
            <Link to="/blog/khabar-gta-6-cyberleek-lik-rakstar" className="link-accent">
              خبر لیک سایبرلیک — راکستار دنبال اسمشه
            </Link>
          </li>
          <li>
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              جی‌تی‌ای ۶ — اخبار، قیمت اکانت قانونی و مسیر خرید
            </Link>
          </li>
          <li>
            <Link to="/blog/checklist-kharid-account-ghanooni" className="link-accent">
              چک‌لیست خرید اکانت قانونی
            </Link>
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>سوالات پرتکرار</h2>
        <dl className="about-faq">
          {FAQ.map((item) => (
            <div key={item.q} className="about-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-section guide-closing">
        <h2>ادامه مسیر</h2>
        <p className="guide-closing-lead">
          از الان صفحه قیمت را بوکمارک کنید؛ نزدیک انتشار، مقایسه فروشگاه‌ها داغ می‌شود.
        </p>
        <div className="guide-hero-actions">
          <Link to="/game/ps-gta6" className="btn-accent">
            رفتن به قیمت GTA 6
          </Link>
          <Link to="/blog" className="btn-plain">
            همه راهنماهای خرید
          </Link>
          <Link to="/games" className="btn-plain">
            کاتالوگ بازی‌ها
          </Link>
        </div>
      </section>
    </div>
  );
}
