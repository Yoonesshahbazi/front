import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../../utils/jsonld';

const FAQ = [
  {
    q: 'ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن یعنی چه؟',
    a: 'ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین است. قبل از خرید نوع ظرفیت را با سبک بازی‌تان هماهنگ کنید.',
  },
  {
    q: 'کدام ظرفیت برای بیشتر گیمرها مناسب است؟',
    a: 'معمولاً ظرفیت ۲ (آنلاین و آفلاین) پیشنهاد اصلی است. اگر فقط آنلاین بازی می‌کنید، ظرفیت ۳ اغلب ارزان‌تر است.',
  },
  {
    q: 'آیا ظرفیت ارزان‌تر همیشه بهتر است؟',
    a: 'خیر. قیمت پایین‌تر بدون توجه به نوع ظرفیت ممکن است تجربهٔ بازی را محدود کند. اول نیازتان را مشخص کنید، بعد قیمت را مقایسه کنید.',
  },
  {
    q: 'در Coremega ظرفیت‌ها را چطور ببینم؟',
    a: 'در صفحهٔ هر بازی ظرفیت‌های موجود را فیلتر کنید و جدول قیمت فروشگاه‌ها را مقایسه کنید؛ خرید در سایت همان فروشگاه انجام می‌شود.',
  },
];

export default function PsAccountCapacities() {
  return (
    <div className="page about-page">
      <Seo
        title="ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن"
        description="راهنمای کامل ظرفیت ۱ (آفلاین)، ظرفیت ۲ (آنلاین و آفلاین) و ظرفیت ۳ (آنلاین) برای اکانت قانونی پلی‌استیشن — قبل از خرید مقایسه کنید."
        path="/guides/ps-account-capacities"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'ظرفیت اکانت پلی‌استیشن', url: '/guides/ps-account-capacities' },
          ]),
          faqJsonLd(FAQ),
        ]}
      />
      <h1>ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن چیست؟</h1>
      <p className="lead">
        وقتی برای خرید <strong>اکانت قانونی پلی‌استیشن</strong> قیمت می‌بینید،
        معمولاً سه نوع ظرفیت وجود دارد. انتخاب اشتباه یعنی یا پول اضافه می‌دهید
        یا بازی را آن‌طور که می‌خواهید اجرا نمی‌کنید. این صفحه راهنمای کوتاه و
        شفاف همان ظرفیت‌هاست.
      </p>

      <section className="about-section">
        <h2>ظرفیت ۱ · فقط آفلاین</h2>
        <p>
          برای اجرای بازی بدون اتصال پایدار اینترنت طراحی شده است. مناسب بازی
          کوتاه‌مدت یا زمانی که بیشتر آفلاین هستید. با اتصال اینترنت ممکن است
          دسترسی محدود شود؛ جزئیات هر فروشگاه را قبل از پرداخت بخوانید.
        </p>
      </section>

      <section className="about-section">
        <h2>ظرفیت ۲ · آنلاین و آفلاین</h2>
        <p>
          پیشنهاد اصلی بیشتر گیمرهاست: هم آفلاین و هم آنلاین. اگر تک‌نفره و
          چندنفره را با هم می‌خواهید و نمی‌خواهید مدام نگران قطع اینترنت باشید،
          معمولاً ظرفیت ۲ انتخاب منطقی است — حتی اگر کمی گران‌تر از ظرفیت ۳
          باشد.
        </p>
      </section>

      <section className="about-section">
        <h2>ظرفیت ۳ · فقط آنلاین</h2>
        <p>
          اجرای بازی وابسته به اینترنت است. برای کسانی که همیشه آنلاین‌اند و
          می‌خواهند اقتصادی‌ترین گزینهٔ تجربه آنلاین را بگیرند، اغلب بهترین
          نسبت قیمت به کاربرد را دارد. بدون اینترنت پایدار، این ظرفیت گزینهٔ
          مناسبی نیست.
        </p>
      </section>

      <section className="about-section">
        <h2>ظرفیت جی‌تی‌ای ۶</h2>
        <p>
          برای <strong>GTA 6</strong> اگر بیشتر استوری آفلاین می‌خواهید ظرفیت ۱ معمولاً
          کافی است؛ برای آنلاین و GTA Online معمولاً ۲ یا ۳. بعد از انتخاب ظرفیت بروید به{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت GTA 6
          </Link>
          . مسیر کامل:{' '}
          <Link to="/landing/gta6" className="link-accent">
            خرید قانونی جی‌تی‌ای ۶
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>چطور در Coremega انتخاب کنید</h2>
        <ol className="about-list">
          <li>بازی را در کاتالوگ باز کنید و ظرفیت مورد نظر را فیلتر کنید.</li>
          <li>جدول قیمت فروشگاه‌ها را ببینید (ارزان‌ترین واقعی بالا می‌آید).</li>
          <li>
            با «مشاهده در فروشگاه» به صفحهٔ محصول همان فروشگاه بروید و خرید را
            آنجا تکمیل کنید.
          </li>
        </ol>
        <p>
          Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. دربارهٔ مدل شفافیت رفرال در{' '}
          <Link to="/about" className="link-accent">
            درباره ما
          </Link>{' '}
          بخوانید.
        </p>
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

      <section className="about-section">
        <h2>ادامه مسیر</h2>
        <p>
          <Link to="/games" className="link-accent">
            مقایسه قیمت بازی‌ها
          </Link>
          {' · '}
          <Link to="/guides/kharid-account-ps5" className="link-accent">
            خرید اکانت PS5
          </Link>
          {' · '}
          <Link to="/guides/legal-ps-accounts" className="link-accent">
            اکانت قانونی چیست؟
          </Link>
          {' · '}
          <Link to="/landing/gta6" className="link-accent">
            جی‌تی‌ای ۶
          </Link>
          {' · '}
          <Link to="/blog" className="link-accent">
            بلاگ
          </Link>
        </p>
      </section>
    </div>
  );
}
