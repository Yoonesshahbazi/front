import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../../utils/jsonld';

const PATH = '/guides/fc-27';
/** Buy-intent SERP consolidates onto the legal price table. */
const CANONICAL_PATH = '/game/ps-ea-fc-27';

const FAQ = [
  {
    q: 'فیفا ۲۷ همان FC 27 است؟',
    a: 'بله. EA Sports FC 27 همان بازی فوتبال امسال است. در ایران معمولاً فیفا، فیفا ۲۷ یا FIFA 27 گفته می‌شود؛ FC 27 و fc27 هم به همین بازی اشاره دارند.',
  },
  {
    q: 'قیمت اکانت فیفا ۲۷ را از کجا ببینم؟',
    a: 'در صفحهٔ مقایسه قیمت Coremega برای EA Sports FC 27 فروشگاه‌های همگام‌شده را یک‌جا می‌بینید. خرید در سایت همان فروشگاه انجام می‌شود.',
  },
  {
    q: 'برای Ultimate Team کدام ظرفیت بهتر است؟',
    a: 'ظرفیت ۱ فقط آفلاین است و برای UT مناسب نیست. معمولاً ظرفیت ۲ (آنلاین و آفلاین) یا ۳ (فقط آنلاین) انتخاب درست است.',
  },
  {
    q: 'Coremega اکانت فیفا ۲۷ می‌فروشد؟',
    a: 'خیر. شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است؛ رتبهٔ قیمت دستکاری نمی‌شود و خرید در فروشگاه انجام می‌شود.',
  },
  {
    q: 'استاندارد بگیرم یا Ultimate؟',
    a: 'اگر امتیاز UT یا محتوای اضافه می‌خواهید Ultimate را چک کنید؛ وگرنه استاندارد معمولاً کافی است. اسم دقیق ادیشن را در آفر فروشگاه بخوانید.',
  },
  {
    q: 'فیفا ۲۵ یا ۲۶ را با فیفا ۲۷ قاطی نکنم؟',
    a: 'نه. FC 25 و FC 26 بازی‌های سال‌های قبل‌اند. قیمت و آفر فیفا ۲۷ فقط برای EA Sports FC 27 است؛ نسخه را در عنوان آفر بخوان.',
  },
];

const KEYWORD_CARDS = [
  {
    title: 'قیمت اکانت فیفا ۲۷',
    body: 'جدول فروشگاه‌ها، ظرفیت و موجودی FC 27 را یک‌جا ببینید؛ بعد با لینک مشاهده در فروشگاه بخرید.',
    to: '/game/ps-ea-fc-27',
    cta: 'مقایسه قیمت FC 27',
  },
  {
    title: 'فیفا ۲۷ Lite رایگان',
    body: 'روز لانچ ۲۵ سپتامبر دانلود رایگان Kick-Off؛ بازی کامل نیست. ارلی‌اکسس ندارد.',
    to: '/blog/خبر-fc-27-lite-رایگان',
    cta: 'خبر Lite',
  },
  {
    title: 'امتیاز متاکریتیک و نقد کاربرها',
    body: 'متاکریتیک ۷۵ داده؛ نمرهٔ کاربر ۲٫۳. The Grounds و مونتایزیشن بحث اصلی نقدهاست.',
    to: '/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد',
    cta: 'خبر امتیاز',
  },
  {
    title: 'آپدیت v1.0.4 و فصل دوم',
    body: '۷ اکتبر بدون تغییر بالانس اومد. فصل اول ۲۲ اکتبر تموم می‌شه و فصل دوم تا ۳ دسامبر می‌آد.',
    to: '/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم',
    cta: 'خبر آپدیت',
  },
  {
    title: 'ارلی‌اکسس و رای امتیاز',
    body: '۱۸ سپتامبر ارلی‌اکسس Ultimate، ۲۵ سپتامبر لانچ. رای Destined for Glory تا ۱۰ سپتامبر.',
    to: '/blog/خبر-fc-27-ارلی-اکسس-امتیاز',
    cta: 'خواندن خبر',
  },
  {
    title: 'راهنمای خرید FC 27',
    body: 'ادیشن، Ultimate Team، ظرفیت ۱/۲/۳ و اشتباهات رایج قبل از پرداخت.',
    to: '/blog/gheymat-account-fc-27',
    cta: 'خواندن راهنما',
  },
  {
    title: 'ظرفیت مناسب فوتبال آنلاین',
    body: 'برای UT و بازی آنلاین معمولاً ظرفیت ۲ یا ۳ لازم است؛ جزئیات در راهنمای ظرفیت.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
];

export default function Fc27Guide() {
  return (
    <div className="page about-page guide-landing">
      <Seo
        title="راهنمای فیفا ۲۷ (FC 27 / FIFA 27)"
        description="ظرفیت، ادیشن و اشتباهات رایج قبل از خرید اکانت قانونی فیفا ۲۷ — بعد قیمت را در جدول فروشگاه‌های Coremega مقایسه کنید."
        path={PATH}
        canonicalPath={CANONICAL_PATH}
        image="/covers/ps-ea-fc-27-v2.webp"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'فیفا ۲۷', url: CANONICAL_PATH },
          ]),
          faqJsonLd(FAQ),
        ]}
      />

      <header className="guide-hero">
        <p className="guide-kicker">فوتبال · FC 27 / FIFA 27</p>
        <h1>فیفا ۲۷ (FC 27 / FIFA 27)</h1>
        <p className="lead guide-hero-lead">
          اگر «<strong>فیفا</strong>»، «<strong>فیفا ۲۷</strong>»، «<strong>FC 27</strong>» یا{' '}
          «<strong>FIFA 27</strong>» را سرچ کردید، برای خرید و قیمت به{' '}
          <Link to={CANONICAL_PATH}>صفحهٔ مقایسه قیمت FC 27</Link> بروید؛ این صفحه راهنمای
          ظرفیت و ادیشن است.
        </p>
        <div className="guide-hero-actions">
          <Link to="/game/ps-ea-fc-27" className="btn-accent">
            قیمت اکانت فیفا ۲۷
          </Link>
          <Link to="/blog/gheymat-account-fc-27" className="btn-plain">
            راهنمای خرید FC 27
          </Link>
          <Link to="/guides/kharid-account-ps5" className="btn-plain">
            خرید اکانت PS5
          </Link>
        </div>
      </header>

      <section className="about-section guide-pillars" aria-label="کلمات کلیدی فیفا ۲۷">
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
        <h2>فیفا، FC 27 و FIFA 27 یکی هستند؟</h2>
        <p>
          بله. از FC 24 به بعد نام رسمی بازی <strong>EA Sports FC</strong> است، ولی در ایران
          هنوز «فیفا» گفته می‌شود. <strong>فیفا ۲۷</strong>، <strong>FC 27</strong>،{' '}
          <strong>fc27</strong> و <strong>FIFA 27</strong> همه به{' '}
          <Link to="/game/ps-ea-fc-27" className="link-accent">
            EA Sports FC 27
          </Link>{' '}
          اشاره دارند — نسخهٔ ۲۵ یا ۲۶ را با ۲۷ قاطی نکنید.
        </p>
      </section>

      <section className="about-section">
        <h2>فیفا ۲۵ و ۲۶ همان فیفا ۲۷ نیستند</h2>
        <p>
          سرچ «فیفا» هنوز خیلی‌ها را به نسخهٔ پارسال می‌رساند. <strong>FC 25</strong> و{' '}
          <strong>FC 26</strong> بازی جدا هستند؛ Ultimate Team، ادیشن و قیمت‌شان به{' '}
          <strong>FC 27</strong> ربطی ندارد. اگر در عنوان آفر عدد ۲۵ یا ۲۶ دیدی، همان را
          نخر — برو{' '}
          <Link to="/game/ps-ea-fc-27" className="link-accent">
            جدول قیمت فیفا ۲۷
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>قیمت اکانت قانونی فیفا ۲۷ را چطور ببینیم؟</h2>
        <p>
          Coremega فروشنده نیست. در صفحهٔ{' '}
          <Link to="/game/ps-ea-fc-27" className="link-accent">
            قیمت اکانت فیفا ۲۷
          </Link>{' '}
          ظرفیت را فیلتر کنید، جدول فروشگاه‌های واقعی را ببینید و با «مشاهده در فروشگاه»
          خرید را آنجا تمام کنید. نزدیک رویداد Ultimate Team قیمت سریع عوض می‌شود — به
          اسکرین قدیمی اعتماد نکنید.
        </p>
        <ul className="about-list">
          <li>
            اگر Ultimate Team بازی می‌کنید، ظرفیت ۱ (فقط آفلاین) معمولاً به درد نمی‌خورد.
          </li>
          <li>
            ادیشن استاندارد و Ultimate محتویات یکسانی ندارند؛ اسم دقیق را در آفر بخوانید.
          </li>
          <li>
            جزئیات ظرفیت:{' '}
            <Link to="/guides/ps-account-capacities" className="link-accent">
              ظرفیت ۱، ۲ و ۳
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>فیفا ۲۷ کی می‌آید؟</h2>
        <p>
          عرضه جهانی <strong>۲۵ سپتامبر ۲۰۲۶</strong> است. Ultimate و Ultimate Plus از{' '}
          <strong>۱۸ سپتامبر</strong> ارلی‌اکسس می‌دهند. رای Destined for Glory تا{' '}
          <strong>۱۰ سپتامبر</strong> باز است. جزئیات تقویم در{' '}
          <Link to="/blog/خبر-fc-27-ارلی-اکسس-امتیاز" className="link-accent">
            خبر ارلی‌اکسس و امتیاز فیفا ۲۷
          </Link>
          . نسخهٔ رایگان روز لانچ در{' '}
          <Link to="/blog/خبر-fc-27-lite-رایگان" className="link-accent">
            خبر FC 27 Lite
          </Link>
          ؛ امتیاز و نقدها در{' '}
          <Link to="/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد" className="link-accent">
            خبر متاکریتیک FC 27
          </Link>
          ؛ آپدیت و فصل دوم در{' '}
          <Link to="/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم" className="link-accent">
            خبر آپدیت v1.0.4
          </Link>
          ؛ ادیشن و ظرفیت در{' '}
          <Link to="/blog/gheymat-account-fc-27" className="link-accent">
            مقاله قیمت و ظرفیت FC 27
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>راهنمای کامل‌تر</h2>
        <ul className="about-list">
          <li>
            <Link to="/blog/خبر-fc-27-ارلی-اکسس-امتیاز" className="link-accent">
              ارلی‌اکسس ۱۸ سپتامبر و رای امتیاز فیفا ۲۷
            </Link>
          </li>
          <li>
            <Link to="/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد" className="link-accent">
              نمرهٔ متاکریتیک و نقد کاربرها
            </Link>
          </li>
          <li>
            <Link to="/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم" className="link-accent">
              آپدیت v1.0.4 و شروع فصل دوم
            </Link>
          </li>
          <li>
            <Link to="/blog/gheymat-account-fc-27" className="link-accent">
              قیمت اکانت قانونی FC 27 — ظرفیت، ادیشن و مقایسه فروشگاه
            </Link>
          </li>
          <li>
            <Link to="/blog/checklist-kharid-account-ghanooni" className="link-accent">
              چک‌لیست خرید اکانت قانونی
            </Link>
          </li>
          <li>
            <Link to="/guides/legal-ps-accounts" className="link-accent">
              اکانت قانونی چیست؟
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
          اول ظرفیت و ادیشن را مشخص کنید، بعد همان روز قیمت فروشگاه‌ها را مقایسه کنید.
        </p>
        <div className="guide-hero-actions">
          <Link to="/game/ps-ea-fc-27" className="btn-accent">
            رفتن به قیمت فیفا ۲۷
          </Link>
          <Link to="/blog/gheymat-account-fc-27" className="btn-plain">
            راهنمای FC 27
          </Link>
          <Link to="/games" className="btn-plain">
            کاتالوگ بازی‌ها
          </Link>
        </div>
      </section>
    </div>
  );
}
