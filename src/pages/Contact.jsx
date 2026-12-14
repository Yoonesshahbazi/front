import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ContactChannels, { ContactHours } from '../components/ContactChannels';
import { CONTACT_EMAIL, CONTACT_HOURS } from '../constants/social';

export default function Contact() {
  return (
    <div className="page contact-page">
      <div className="contact-bg" aria-hidden="true">
        <img
          src="/contact/gta6-sunset.webp"
          alt=""
          width="720"
          height="405"
          decoding="async"
          fetchPriority="low"
        />
      </div>
      <div className="contact-page__body">
        <Seo
          title="تماس با ما"
          description={`تماس با کورمگا: 09210853895، ${CONTACT_EMAIL}، تیکت پشتیبانی. ${CONTACT_HOURS}.`}
          path="/contact"
        />
        <h1>تماس با ما</h1>
        <p className="lead">
          تلفن، ایمیل، تلگرام، یا تیکت. خرید را در فروشگاه انجام می‌دهی؛ پیگیری
          لینک و ظرفیت این‌جا می‌ماند.
        </p>

        <section className="about-section">
          <h2>ارتباط مستقیم</h2>
          <ContactHours />
          <ContactChannels />
          <p>
            فرم پیگیری همان تیکت است. اگر وارد نشده باشی، قبل از نوشتن پیام
            صفحهٔ ورود می‌آید و بعد برمی‌گردی به فرم.
          </p>
        </section>

        <section className="about-section">
          <h2>درباره ما</h2>
          <p>
            کورمگا همون جاییه که قبل از خرید اکانت، لازم نیست ده تا تب فروشگاه
            باز کنی و قیمت‌ها رو با هم قاطی کنی. ما خودمون بازی نمی‌فروشیم؛ قیمت
            و ظرفیت اکانت قانونی پلی‌استیشن و ایکس‌باکس رو از فروشگاه‌های واقعی
            جمع می‌کنیم، می‌ذاریم کنار هم، و تو رو می‌فرستیم همون صفحه‌ای که باید
            ازش بخری. اگه فروشگاهی کد تخفیف داده باشه، روی همون ردیف می‌بینیش.
            ارزون‌ترین قیمت واقعی سرجاش می‌مونه؛ ما جابه‌جاش نمی‌کنیم که یکی
            بالاتر بیاد.
          </p>
          <p>
            جزئیات روش مقایسه و ظرفیت‌ها در{' '}
            <Link to="/about" className="link-accent">
              صفحهٔ کامل درباره ما
            </Link>{' '}
            است.
          </p>
        </section>

        <section className="about-section">
          <h2>فروشگاه‌ها</h2>
          <p>
            اگه فروشگاه آنلاین یا حضوری هستی و می‌خوای توی مقایسه دیده شی، فرم{' '}
            <Link to="/partners" className="link-accent">
              همکاری با فروشگاه‌ها
            </Link>{' '}
            را پر کن، یا همین شماره را بگیر.
          </p>
        </section>
      </div>
    </div>
  );
}
