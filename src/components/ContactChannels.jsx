import { Link } from 'react-router-dom';
import SolarIcon from './SolarIcon';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_MAILTO,
  CONTACT_HOURS,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  SUPPORT_TELEGRAM_HANDLE,
  SUPPORT_TELEGRAM_URL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
} from '../constants/social';

export function ContactHours() {
  return <p className="contact-hours">{CONTACT_HOURS}</p>;
}

export default function ContactChannels({ showTicket = true }) {
  return (
    <div className="contact-channels">
      <a className="contact-channel" href={CONTACT_PHONE_TEL}>
        <span className="contact-channel__label">تلفن</span>
        <strong className="contact-channel__ltr" dir="ltr" data-latin-digits>
          {CONTACT_PHONE_DISPLAY}
        </strong>
      </a>
      <a className="contact-channel" href={CONTACT_EMAIL_MAILTO}>
        <span className="contact-channel__label">ایمیل</span>
        <strong className="contact-channel__ltr" dir="ltr" data-latin-digits>
          {CONTACT_EMAIL}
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
      <a
        className="contact-channel"
        href={SUPPORT_TELEGRAM_URL}
        target="_blank"
        rel="noreferrer"
      >
        <SolarIcon name="telegram" size={20} />
        <span className="contact-channel__label">پشتیبانی</span>
        <span className="contact-channel__ltr" dir="ltr" data-latin-digits>
          {SUPPORT_TELEGRAM_HANDLE}
        </span>
      </a>
      {showTicket ? (
        <Link className="contact-channel" to="/support">
          <SolarIcon name="headset" size={20} />
          <span>ثبت تیکت پشتیبانی</span>
        </Link>
      ) : null}
    </div>
  );
}
