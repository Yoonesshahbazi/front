import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import JsonLd from '../components/JsonLd';
import { api } from '../services/api';
import { formatSyncDateTime } from '../utils/formatSync';
import ContactChannels, { ContactHours } from '../components/ContactChannels';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../utils/jsonld';

const ABOUT_FAQ = [
  {
    q: 'Coremega فروشگاه است؟',
    a: 'خیر. شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است؛ خرید را در سایت فروشگاه انجام می‌دهید.',
  },
  {
    q: 'قیمت‌ها هر چند وقت یک‌بار به‌روز می‌شوند؟',
    a: 'موجودی و قیمت فروشگاه‌ها به‌صورت دوره‌ای همگام می‌شود. زمان آخرین به‌روزرسانی روی صفحهٔ اصلی و صفحهٔ هر بازی نمایش داده می‌شود.',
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
  const [syncedAt, setSyncedAt] = useState(null);

  useEffect(() => {
    let alive = true;
    api
      .getSyncMeta()
      .then((meta) => {
        if (alive && meta?.syncedAt) setSyncedAt(meta.syncedAt);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="page about-page">
      <Seo
        title="درباره ما"
        description="Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است — روش مقایسه شفاف، ظرفیت‌ها و مدل رفرال."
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
        Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قبل از
        خرید، قیمت و موجودی ظرفیت‌ها را بین فروشگاه‌های واقعی یک‌جا ببینید و به
        صفحهٔ محصول بروید.
      </p>

      <section className="about-section">
        <h2>ما کی هستیم</h2>
        <p>
          تیم Coremega روی یک کار تمرکز دارد: شفاف کردن قیمت و ظرفیت اکانت قانونی
          قبل از خرید. ما فروشنده نیستیم؛ لایهٔ تصمیم هستیم — داده را از
          فروشگاه‌ها جمع می‌کنیم، مرتب می‌کنیم و شما را با لینک مستقیم به همان
          فروشگاه می‌فرستیم.
        </p>
        <p>
          مطالب راهنما در بلاگ (برچسب «راهنمای Coremega») توسط تیم محتوا نوشته
          می‌شود؛ اخبار بازنشرشده از منابع معتبر با ذکر منبع مشخص‌اند.
        </p>
      </section>

      <section className="about-section">
        <h2>روش مقایسه قیمت</h2>
        <ol className="about-list">
          <li>آفرهای فروشگاه‌های همکار به‌صورت دوره‌ای همگام می‌شود.</li>
          <li>
            برای هر بازی، قیمت‌های موجود بر اساس ظرفیت مرتب می‌شوند؛ ارزان‌ترین
            قیمت واقعی بالا می‌آید.
          </li>
          <li>
            با «مشاهده در فروشگاه» به صفحهٔ محصول همان فروشگاه می‌روید و خرید را
            آنجا انجام می‌دهید.
          </li>
        </ol>
        <p>
          جایگاه اسپانسری — اگر باشد — با برچسب جدا از رتبهٔ قیمت نشان داده
          می‌شود. جزئیات ظرفیت‌ها:{' '}
          <Link to="/guides/ps-account-capacities" className="link-accent">
            راهنمای ظرفیت ۱، ۲ و ۳
          </Link>
          .
        </p>
        {syncedAt ? (
          <p className="sync-meta muted">
            آخرین به‌روزرسانی قیمت‌ها در کاتالوگ:{' '}
            <time dateTime={syncedAt}>{formatSyncDateTime(syncedAt)}</time>
          </p>
        ) : (
          <p className="muted">
            زمان آخرین همگام‌سازی قیمت روی صفحهٔ اصلی و صفحهٔ هر بازی هم دیده
            می‌شود.
          </p>
        )}
      </section>

      <section className="about-section">
        <h2>ما فروشگاه نیستیم</h2>
        <p>
          خرید را در سایت فروشگاه انجام می‌دهید. ما فقط لایهٔ تصمیم قبل از خرید
          هستیم: قیمت، ظرفیت و لینک مستقیم محصول. دربارهٔ{' '}
          <Link to="/guides/legal-ps-accounts" className="link-accent">
            اکانت قانونی
          </Link>{' '}
          و{' '}
          <Link to="/guides/kharid-account-ps5" className="link-accent">
            خرید اکانت PS5
          </Link>{' '}
          یا{' '}
          <Link to="/guides/fc-27" className="link-accent">
            فیفا ۲۷
          </Link>{' '}
          بیشتر بخوانید.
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
          نشان داده می‌شود.
        </p>
      </section>

      <section className="about-section">
        <h2>پشتیبانی</h2>
        <p>
          خرید را در سایت فروشگاه انجام می‌دهی. اگر لینک، ظرفیت یا کد تخفیف این‌جا
          با صفحهٔ فروشگاه یکی نبود، از همین راه‌ها پیگیری کن.
        </p>
        <ContactHours />
        <ContactChannels />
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
          <Link to="/blog" className="link-accent">
            بلاگ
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
