import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { TELEGRAM_URL } from '../constants/social';

export default function Contact() {
  return (
    <div className="page about-page">
      <Seo
        title="تماس با ما"
        description="راه ارتباط با تیم Coremega برای پشتیبانی و همکاری فروشگاه‌ها."
        path="/contact"
      />
      <h1>تماس با ما</h1>
      <p className="lead">
        برای پشتیبانی کاربران، پیشنهاد محتوا یا همکاری فروشگاه از کانال‌های زیر
        در ارتباط باشید.
      </p>

      <section className="about-section">
        <h2>پشتیبانی و ارتباط عمومی</h2>
        <p>
          سریع‌ترین راه:{' '}
          <a href={TELEGRAM_URL} className="link-accent" target="_blank" rel="noreferrer">
            کانال / گروه تلگرام Coremega
          </a>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>فروشگاه‌ها و همکاری</h2>
        <p>
          اگر فروشگاه آنلاین یا حضوری هستید و می‌خواهید در مقایسه قیمت دیده شوید،
          فرم{' '}
          <Link to="/partners" className="link-accent">
            همکاری با فروشگاه‌ها
          </Link>{' '}
          را پر کنید.
        </p>
      </section>

      <section className="about-section">
        <h2>شفافیت</h2>
        <p>
          Coremega فروشگاه نیست؛ مقایسه‌گر قیمت اکانت قانونی است. دربارهٔ مدل
          درآمد و ظرفیت‌ها در{' '}
          <Link to="/about" className="link-accent">
            درباره ما
          </Link>{' '}
          بخوانید.
        </p>
      </section>
    </div>
  );
}
