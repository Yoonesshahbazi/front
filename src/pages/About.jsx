import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="page about-page">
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
        <h2>شروع کنید</h2>
        <p>
          <Link to="/games" className="link-accent">
            مشاهده بازی‌ها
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
