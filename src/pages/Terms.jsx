import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function Terms() {
  return (
    <div className="page about-page">
      <Seo
        title="قوانین استفاده"
        description="شرایط استفاده از سایت مقایسه‌گر قیمت Coremega."
        path="/terms"
      />
      <h1>قوانین استفاده</h1>
      <p className="lead">
        با استفاده از Coremega می‌پذیرید که سایت یک مقایسه‌گر قیمت اکانت قانونی
        است و خرید نهایی در فروشگاه‌های ثالث انجام می‌شود.
      </p>

      <section className="about-section">
        <h2>ماهیت سرویس</h2>
        <p>
          Coremega قیمت و موجودی اعلام‌شدهٔ فروشگاه‌ها را نمایش می‌دهد و لینک
          هدایت به صفحهٔ محصول فراهم می‌کند. ما فروشندهٔ اکانت نیستیم و طرف
          قرارداد خرید شما با فروشگاه نیستیم.
        </p>
      </section>

      <section className="about-section">
        <h2>دقت اطلاعات</h2>
        <p>
          قیمت و موجودی ممکن است با تأخیر یا خطای منبع تغییر کند. قبل از پرداخت
          در فروشگاه، جزئیات را دوباره بررسی کنید. عبارت‌هایی مثل «ارزان‌ترین»
          بر اساس دادهٔ همان لحظه در کاتالوگ ماست.
        </p>
      </section>

      <section className="about-section">
        <h2>مدل درآمد</h2>
        <p>
          درآمد ما از همکاری / رفرال با فروشگاه‌هاست. رتبهٔ قیمت دستکاری
          نمی‌شود؛ جایگاه اسپانسری در صورت وجود با برچسب شفاف مشخص می‌شود. جزئیات
          بیشتر در{' '}
          <Link to="/about" className="link-accent">
            درباره ما
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>استفادهٔ مجاز</h2>
        <p>
          از سرویس فقط برای مقایسه و تصمیم خرید شخصی استفاده کنید. اسکریپت‌نویسی
          مخرب، سوءاستفاده از API یا جعل هویت ممنوع است.
        </p>
      </section>

      <section className="about-section">
        <h2>تماس</h2>
        <p>
          سوالات حقوقی یا همکاری:{' '}
          <Link to="/contact" className="link-accent">
            تماس با ما
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
