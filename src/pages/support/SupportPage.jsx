import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import SolarIcon from '../../components/SolarIcon';
import { userApi } from '../../services/userApi';
import { SupportLoading, useSupportGate } from './supportGate';
import './support.css';

export default function SupportPage() {
  const { isAuthenticated, loading } = useSupportGate();
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let alive = true;
    userApi
      .supportNotices()
      .then((inbox) => {
        if (alive) setNotices(inbox?.results || []);
      })
      .catch(() => {
        if (alive) setNotices([]);
      });
    return () => {
      alive = false;
    };
  }, [isAuthenticated]);

  if (loading || !isAuthenticated) return <SupportLoading />;

  return (
    <div className="page support-page">
      <Seo
        title="پشتیبانی"
        description="مکالمات و ثبت تیکت پشتیبانی کورمگا."
        path="/support"
        noindex
      />
      <h1>پشتیبانی</h1>
      <p className="support-lead">
        سوال خرید، ظرفیت، مرجوعی یا حساب کاربری را از اینجا پیگیری کن. پاسخ پشتیبانی همین‌جا می‌ماند.
      </p>

      {notices.length > 0 ? (
        <div className="support-notices" aria-label="اطلاع‌های پشتیبانی">
          {notices.map((notice) => (
            <Link key={notice.id} className="support-notice" to={`/support/${notice.ticketId}`}>
              <strong>{notice.summary}</strong>
              <span>
                {notice.numberLabel} · {notice.subject}
              </span>
            </Link>
          ))}
        </div>
      ) : null}

      <div className="support-grid">
        <section className="support-box" aria-labelledby="support-talks">
          <h2 id="support-talks">
            <SolarIcon name="chat" size={22} />
            <span>مکالمات</span>
          </h2>
          <p className="muted">تیکت‌هایی که خودت ثبت کردی یا پشتیبانی برایت باز کرده.</p>
          <Link className="btn-accent support-box__action" to="/support/conversations">
            مشاهده
          </Link>
        </section>

        <section className="support-box" aria-labelledby="support-new">
          <h2 id="support-new">
            <SolarIcon name="letter" size={22} />
            <span>ثبت تیکت</span>
          </h2>
          <p className="muted">همکاران ما در سریعترین زمان پاسخگوی شما هستند</p>
          <Link className="btn-accent support-box__action" to="/support/new">
            جدید
          </Link>
        </section>
      </div>
    </div>
  );
}
