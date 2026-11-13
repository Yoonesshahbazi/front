import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function Privacy() {
  return (
    <div className="page about-page">
      <Seo
        title="حریم خصوصی"
        description="نحوهٔ جمع‌آوری و استفاده از اطلاعات در Coremega."
        path="/privacy"
      />
      <h1>حریم خصوصی</h1>
      <p className="lead">
        این صفحه توضیح می‌دهد Coremega چه اطلاعاتی را جمع می‌کند و چگونه از آن
        استفاده می‌کند. ما فروشگاه نیستیم؛ شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی هستیم.
      </p>

      <section className="about-section">
        <h2>چه اطلاعاتی جمع می‌شود؟</h2>
        <ul className="about-list">
          <li>
            <strong>حساب کاربری (اختیاری)</strong> — اگر ثبت‌نام کنید، نام کاربری
            و اطلاعات ورود برای مدیریت حساب ذخیره می‌شود.
          </li>
          <li>
            <strong>استفاده از سایت</strong> — رویدادهای فنی مثل بازدید صفحه،
            جستجو و کلیک «مشاهده در فروشگاه» برای بهبود محصول و اندازه‌گیری
            کیفیت (مثلاً آمار بازدید خود سایت، و GA4 در صورت فعال بودن).
            صاحب سایت می‌تواند IP خودش را از این آمار حذف کند.
          </li>
          <li>
            <strong>شناسهٔ بازدیدکننده</strong> — ممکن است شناسهٔ محلی در مرورگر
            برای قابلیت‌هایی مثل لایک فروشگاه استفاده شود.
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>لینک به فروشگاه‌ها</h2>
        <p>
          وقتی روی مشاهده در فروشگاه می‌زنید، به سایت ثالث هدایت می‌شوید. حریم
          خصوصی و شرایط آن فروشگاه جداست و تحت کنترل Coremega نیست.
        </p>
      </section>

      <section className="about-section">
        <h2>کوکی و ذخیره‌سازی محلی</h2>
        <p>
          برای نشست ورود و تنظیمات ضروری از کوکی / localStorage استفاده می‌شود.
          ابزارهای تحلیلی در صورت فعال بودن ممکن است کوکی خودشان را داشته باشند.
        </p>
      </section>

      <section className="about-section">
        <h2>تماس</h2>
        <p>
          برای سوال دربارهٔ حریم خصوصی از صفحهٔ{' '}
          <Link to="/contact" className="link-accent">
            تماس با ما
          </Link>{' '}
          پیام بدهید.
        </p>
      </section>
    </div>
  );
}
