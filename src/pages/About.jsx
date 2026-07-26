import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../utils/jsonld';

const ABOUT_FAQ = [
  {
    q: 'Coremega فروشگاه است؟',
    a: 'خیر. مقایسه‌گر قیمت اکانت قانونی است؛ خرید را در سایت فروشگاه انجام می‌دهید.',
  },
  {
    q: 'ظرفیت ۱، ۲ و ۳ یعنی چه؟',
    a: 'ظرفیت ۱ فقط آفلاین، ظرفیت ۲ آنلاین و آفلاین، ظرفیت ۳ فقط آنلاین است.',
  },
  {
    q: 'درآمد Coremega از کجاست؟',
    a: 'از مدل رفرال/همکاری با فروشگاه‌ها. رتبهٔ قیمت دستکاری نمی‌شود.',
  },
];

export default function About() {
  return (
    <div className="page about-page">
      <Seo
        title="درباره ما"
        description="Coremega مقایسه‌گر قیمت اکانت قانونی پلی‌استیشن و ایکس‌باکس است — شفافیت ظرفیت‌ها و مدل رفرال."
        path="/about"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'درباره ما', url: '/about' },
          ]),
          faqJsonLd(ABOUT_FAQ),
        ]}
      />
      <h1>درباره Coremega</h1>
      <p className="lead">
        Coremega مقایسه‌گر قیمت اکانت قانونی پلی‌استیشن است. قبل از خرید، قیمت و
        موجودی ظرفیت‌ها را بین فروشگاه‌های واقعی یک‌جا ببینید و به صفحهٔ محصول
        بروید.
      </p>

      <section className="about-section">
        <h2>ما فروشگاه نیستیم</h2>
        <p>
          خرید را در سایت فروشگاه انجام می‌دهید. ما فقط لایهٔ تصمیم قبل از خرید
          هستیم: قیمت، ظرفیت و لینک مستقیم محصول.
        </p>
      </section>

      <section className="about-section">
        <h2>ظرفیت ۱، ۲ و ۳ یعنی چه؟</h2>
        <ul className="about-list">
          <li>
            <strong>ظرفیت ۱ · فقط آفلاین</strong> — مناسب بازی کوتاه‌مدت آفلاین؛
            با اتصال اینترنت ممکن است بازی قفل شود.
          </li>
          <li>
            <strong>ظرفیت ۲ · آنلاین و آفلاین</strong> — پیشنهاد اصلی بیشتر
            گیمرها؛ هم آفلاین و هم آنلاین.
          </li>
          <li>
            <strong>ظرفیت ۳ · فقط آنلاین</strong> — اجرای بازی با اینترنت؛ معمولاً
            اقتصادی‌ترین گزینه برای تجربه آنلاین.
          </li>
        </ul>
        <p>
          راهنمای کامل:{' '}
          <Link to="/guides/ps-account-capacities" className="link-accent">
            ظرفیت ۱، ۲ و ۳ اکانت پلی‌استیشن
          </Link>
          {' · '}
          <Link to="/guides/legal-ps-accounts" className="link-accent">
            اکانت قانونی چیست؟
          </Link>
        </p>
      </section>

      <section className="about-section">
        <h2>شفافیت درآمد</h2>
        <p>
          درآمد Coremega از مدل رفرال / همکاری با فروشگاه‌هاست: وقتی از طریق
          لینک‌های سایت به فروشگاه می‌روید و خرید می‌کنید، ممکن است کمیسیون
          دریافت کنیم.
        </p>
        <p>
          <strong>رتبهٔ قیمت دستکاری نمی‌شود.</strong> ارزان‌ترین قیمت واقعی همیشه
          نشان داده می‌شود. اگر جایگاهی اسپانسری باشد، با برچسب شفاف از رتبهٔ
          قیمت جدا می‌شود.
        </p>
      </section>

      <section className="about-section">
        <h2>سوالات پرتکرار</h2>
        <dl className="about-faq">
          {ABOUT_FAQ.map((item) => (
            <div key={item.q} className="about-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-section">
        <h2>شروع کنید</h2>
        <p>
          <Link to="/games" className="link-accent">
            مشاهده بازی‌ها
          </Link>
          {' · '}
          <Link to="/guides/legal-ps-accounts" className="link-accent">
            اکانت قانونی
          </Link>
          {' · '}
          <Link to="/" className="link-accent">
            صفحه اصلی
          </Link>
        </p>
      </section>
    </div>
  );
}
