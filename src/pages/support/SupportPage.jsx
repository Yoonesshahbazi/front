import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import SolarIcon from '../../components/SolarIcon';
import ContactChannels, { ContactHours } from '../../components/ContactChannels';
import { useUserAuth } from '../../context/UserAuthContext';
import { CONTACT_EMAIL, CONTACT_HOURS, SUPPORT_TELEGRAM_HANDLE } from '../../constants/social';
import './support.css';

export default function SupportPage() {
  const { isAuthenticated } = useUserAuth();
  const talksTo = isAuthenticated
    ? '/support/conversations'
    : '/auth?next=%2Fsupport%2Fconversations';
  const newTo = isAuthenticated ? '/support/new' : '/auth?next=%2Fsupport%2Fnew';

  return (
    <div className="page support-page">
      <Seo
        title="پشتیبانی"
        description={`پشتیبانی کورمگا: تلفن، ${CONTACT_EMAIL}، تلگرام ${SUPPORT_TELEGRAM_HANDLE} و تیکت. ${CONTACT_HOURS}.`}
        path="/support"
      />
      <h1>پشتیبانی</h1>
      <p className="support-lead">
        سوال خرید، ظرفیت، لینک فروشگاه یا حساب کاربری را از اینجا پیگیری کن. پاسخ
        تیکت همین‌جا می‌ماند.
      </p>
      <ContactHours />
      <ContactChannels showTicket={false} />

      <div className="support-grid">
        <section className="support-box" aria-labelledby="support-talks">
          <h2 id="support-talks">
            <SolarIcon name="chat" size={22} />
            <span>مکالمات</span>
          </h2>
          <p className="muted">تیکت‌هایی که خودت ثبت کردی یا پشتیبانی برایت باز کرده.</p>
          <Link className="btn-accent support-box__action" to={talksTo}>
            مشاهده
          </Link>
        </section>

        <section className="support-box" aria-labelledby="support-new">
          <h2 id="support-new">
            <SolarIcon name="letter" size={22} />
            <span>ثبت تیکت</span>
          </h2>
          <p className="muted">همکاران ما در سریعترین زمان پاسخگوی شما هستند</p>
          <Link className="btn-accent support-box__action" to={newTo}>
            جدید
          </Link>
        </section>
      </div>
    </div>
  );
}
