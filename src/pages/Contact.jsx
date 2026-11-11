import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import SolarIcon from '../components/SolarIcon';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
} from '../constants/social';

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
          description="تماس مستقیم با کورمگا: شماره 09210853895 و کانال تلگرام @coremega_game."
          path="/contact"
        />
        <h1>تماس با ما</h1>
        <p className="lead">
          پشتیبانی، همکاری فروشگاه، یا یه سوال کوتاه — از همین دو راه.
        </p>

        <section className="about-section">
          <h2>ارتباط مستقیم</h2>
          <div className="contact-channels">
            <a className="contact-channel" href={CONTACT_PHONE_TEL}>
              <span className="contact-channel__label">تلفن</span>
              <strong className="contact-channel__ltr" dir="ltr" data-latin-digits>
                {CONTACT_PHONE_DISPLAY}
              </strong>
            </a>
            <a
              className="contact-channel"
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
            >
              <SolarIcon name="telegram" size={20} />
              <span className="contact-channel__ltr" dir="ltr" data-latin-digits>
                {TELEGRAM_HANDLE}
              </span>
            </a>
          </div>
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
