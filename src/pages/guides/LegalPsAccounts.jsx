import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../../utils/jsonld';

const FAQ = [
  {
    q: 'اکانت قانونی پلی‌استیشن چیست؟',
    a: 'اکانتی است که از مسیر فروشگاه‌های معتبر و با شرایط شفاف ظرفیت ارائه می‌شود؛ در مقابل نسخه‌های غیررسمی یا مبهم که ریسک قطع دسترسی دارند.',
  },
  {
    q: 'Coremega اکانت می‌فروشد؟',
    a: 'خیر. Coremega مقایسه‌گر قیمت است. قیمت و موجودی را بین فروشگاه‌ها می‌بینید و خرید را در سایت همان فروشگاه انجام می‌دهید.',
  },
  {
    q: 'چرا قیمت اکانت قانونی بین فروشگاه‌ها فرق دارد؟',
    a: 'نوع ظرفیت، موجودی لحظه‌ای، سیاست هر فروشگاه و زمان همگام‌سازی قیمت‌ها باعث اختلاف می‌شود. جدول مقایسه همین اختلاف را شفاف می‌کند.',
  },
  {
    q: 'قبل از خرید چه چیزی را چک کنم؟',
    a: 'نوع ظرفیت (۱/۲/۳)، موجودی، شرایط فروشگاه و قیمت نهایی را در صفحهٔ محصول همان فروشگاه دوباره بررسی کنید.',
  },
];

export default function LegalPsAccounts() {
  return (
    <div className="page about-page">
      <Seo
        title="اکانت قانونی پلی‌استیشن چیست"
        description="اکانت قانونی پلی‌استیشن یعنی چه، چه فرقی با گزینه‌های مبهم دارد، و چطور قبل از خرید قیمت و ظرفیت را در Coremega مقایسه کنید."
        path="/guides/legal-ps-accounts"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'اکانت قانونی پلی‌استیشن', url: '/guides/legal-ps-accounts' },
          ]),
          faqJsonLd(FAQ),
        ]}
      />
      <h1>اکانت قانونی پلی‌استیشن چیست؟</h1>
      <p className="lead">
        خیلی‌ها موقع سرچ «خرید اکانت» با گزینه‌های ارزان و مبهم روبه‌رو می‌شوند.
        <strong> اکانت قانونی</strong> یعنی مسیر خرید شفاف از فروشگاه‌های واقعی،
        با نوع ظرفیت مشخص و شرایط قابل بررسی — نه وعدهٔ مبهم بدون جزئیات.
      </p>

      <section className="about-section">
        <h2>چرا «قانونی» مهم است</h2>
        <p>
          در اکانت قانونی معمولاً می‌دانید چه ظرفیتی می‌گیرید، فروشگاه کیست و
          خرید کجا انجام می‌شود. گزینه‌های غیرشفاف ممکن است ارزان‌تر به نظر
          برسند، اما ریسک قطع دسترسی، پشتیبانی ضعیف یا شرایط نامشخص دارند.
        </p>
        <p>
          Coremega فقط فروشگاه‌ها و آفرهایی را کنار هم می‌چیند که در کاتالوگ
          همگام شده‌اند تا قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید.
        </p>
      </section>

      <section className="about-section">
        <h2>Coremega چه نقشی دارد</h2>
        <ul className="about-list">
          <li>
            <strong>مقایسه‌گر است، فروشنده نیست</strong> — خرید در سایت فروشگاه
            انجام می‌شود.
          </li>
          <li>
            <strong>ظرفیت‌ها را شفاف می‌کند</strong> — ظرفیت ۱، ۲ و ۳ را جدا
            می‌بینید.
          </li>
          <li>
            <strong>رتبهٔ قیمت دستکاری نمی‌شود</strong> — ارزان‌ترین قیمت واقعی
            نمایش داده می‌شود؛ درآمد از مدل رفرال است.
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>مسیر خرید پیشنهادی</h2>
        <ol className="about-list">
          <li>
            نوع ظرفیت را بشناسید — راهنمای{' '}
            <Link to="/guides/ps-account-capacities" className="link-accent">
              ظرفیت ۱، ۲ و ۳
            </Link>
            .
          </li>
          <li>
            بازی را در{' '}
            <Link to="/games" className="link-accent">
              کاتالوگ آنلاین
            </Link>{' '}
            یا{' '}
            <Link to="/games/physical" className="link-accent">
              حضوری
            </Link>{' '}
            پیدا کنید.
          </li>
          <li>جدول قیمت را مقایسه کنید و به صفحهٔ محصول فروشگاه بروید.</li>
          <li>قبل از پرداخت، ظرفیت و شرایط همان فروشگاه را دوباره چک کنید.</li>
        </ol>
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
            شروع مقایسه قیمت
          </Link>
          {' · '}
          <Link to="/about" className="link-accent">
            درباره Coremega
          </Link>
          {' · '}
          <Link to="/contact" className="link-accent">
            تماس
          </Link>
        </p>
      </section>
    </div>
  );
}
