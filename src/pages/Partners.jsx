import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useUserAuth } from '../context/UserAuthContext';
import Field, {
  toAsciiDigits,
  validatePhone,
  validateRequired,
} from '../components/Field';
import SegmentedTabs from '../components/SegmentedTabs';
import Checkbox from '../components/Checkbox';
import SuccessDoneIcon from '../assets/icons/success-done.svg?react';
import Seo from '../components/Seo';

const CONSOLES = [
  { id: 'ps4', label: 'PS4' },
  { id: 'ps5', label: 'PS5' },
  { id: 'xbox_series_x', label: 'Xbox Series X' },
  { id: 'nintendo_switch', label: 'Nintendo Switch' },
];

const DELIVERY_OPTIONS = [1, 2, 3, 4, 5, 7, 10, 14];

const EMPTY = {
  representativeName: '',
  phone: '',
  storeName: '',
  website: '',
  telegramChannel: '',
  postalAddress: '',
  deliveryDays: '',
  consoles: [],
  termsAccepted: false,
};

const TERMS_FALLBACK =
  'Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. با ارسال این فرم می‌پذیرید که اطلاعات تماس شما برای بررسی همکاری استفاده شود و رتبهٔ قیمت دستکاری نمی‌شود. جزئیات بیشتر در صفحهٔ درباره ما.';

function stripHtml(html) {
  try {
    const d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || d.innerText || '').replace(/\s+/g, ' ').trim();
  } catch {
    return '';
  }
}

function SuccessModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="partners-modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="partners-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="partners-success-title"
        onClick={(e) => e.stopPropagation()}
      >
        <SuccessDoneIcon className="partners-modal-icon" />
        <h2 id="partners-success-title">تبریک، درخواست شما ثبت شد</h2>
        <p className="partners-modal-sub">
          همکاران ما در اسرع وقت با شما ارتباط خواهند گرفت
        </p>
        <button type="button" className="btn-accent partners-modal-btn" onClick={onClose}>
          متوجه شدم
        </button>
      </div>
    </div>
  );
}

export default function Partners() {
  const { flash } = useUserAuth();
  const [tab, setTab] = useState('online');
  const [form, setForm] = useState({ ...EMPTY });
  const [formKey, setFormKey] = useState(0);
  const [termsText, setTermsText] = useState(TERMS_FALLBACK);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [consoleError, setConsoleError] = useState('');

  useEffect(() => {
    let alive = true;
    api
      .getPage('about')
      .then((data) => {
        if (!alive) return;
        const html = data?.bodyHtml || data?.body_html || '';
        const text = stripHtml(html);
        if (text.length > 40) {
          setTermsText(text.slice(0, 520) + (text.length > 520 ? '…' : ''));
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const kindLabel = tab === 'online' ? 'فروشگاه آنلاین' : 'فروشگاه حضوری';

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const toggleConsole = (id) => {
    setForm((f) => {
      const has = f.consoles.includes(id);
      return {
        ...f,
        consoles: has ? f.consoles.filter((c) => c !== id) : [...f.consoles, id],
      };
    });
    setConsoleError('');
  };

  const onTab = (next) => {
    setTab(next);
    setError('');
    setConsoleError('');
  };

  const websiteValidate = useMemo(() => {
    if (tab === 'online') {
      return (v) => validateRequired(v, 'آدرس سایت الزامی است.');
    }
    return () => '';
  }, [tab]);

  const telegramValidate = useMemo(() => {
    if (tab === 'physical') {
      return (v) => validateRequired(v, 'آیدی کانال تلگرام الزامی است.');
    }
    return () => '';
  }, [tab]);

  const addressValidate = useMemo(() => {
    if (tab === 'physical') {
      return (v) => validateRequired(v, 'آدرس پستی الزامی است.');
    }
    return () => '';
  }, [tab]);

  const closeSuccess = () => setShowSuccess(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.consoles.length) {
      setConsoleError('حداقل یک کنسول را انتخاب کنید.');
      return;
    }
    if (!form.termsAccepted) {
      setError('پذیرش قوانین و مقررات الزامی است.');
      return;
    }
    const phoneErr = validatePhone(form.phone);
    if (phoneErr) {
      setError(phoneErr);
      return;
    }
    const days = Number(toAsciiDigits(String(form.deliveryDays || '')));
    if (!days || days < 1) {
      setError('مدت تحویل (بر حسب روز) را مشخص کنید.');
      return;
    }
    setBusy(true);
    try {
      const payload = {
        kind: tab,
        representativeName: form.representativeName.trim(),
        phone: toAsciiDigits(form.phone).replace(/\D/g, ''),
        storeName: form.storeName.trim(),
        website: form.website.trim(),
        telegramChannel: form.telegramChannel.trim(),
        postalAddress: form.postalAddress.trim(),
        deliveryDays: days,
        consoles: form.consoles,
        termsAccepted: true,
      };
      await api.createPartnership(payload);
      // Remount fields so touched/error state does not linger on empty values.
      setForm({ ...EMPTY });
      setFormKey((k) => k + 1);
      setConsoleError('');
      setShowSuccess(true);
      flash('درخواست همکاری ثبت شد و در انتظار بررسی است.', 'pending');
    } catch (err) {
      setError(err.message || 'ارسال درخواست ناموفق بود');
      flash(err.message || 'ارسال درخواست ناموفق بود', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page partners-page">
      <Seo
        title="همکاری فروشگاه"
        description="فرم همکاری فروشگاه‌های آنلاین و حضوری با Coremega."
        path="/partners"
        noindex
      />
      <h1>همکاری با ما</h1>
      <p className="muted partners-lead">
        فروشگاه آنلاین یا حضوری خود را به Coremega وصل کنید. پس از بررسی درخواست، پشتیبانی با
        شما تماس می‌گیرد.
      </p>

      <SegmentedTabs
        className="partners-tabs"
        ariaLabel="نوع فروشگاه"
        value={tab}
        onChange={onTab}
        items={[
          { id: 'online', label: 'فروشگاه آنلاین', icon: 'games' },
          { id: 'physical', label: 'فروشگاه حضوری', icon: 'shop' },
        ]}
      />

      <form key={formKey} className="partners-form auth-form" onSubmit={onSubmit}>
        <h2>فرم ثبت درخواست {kindLabel}</h2>

        <Field
          label="نام نماینده"
          value={form.representativeName}
          onChange={(e) => setField('representativeName', e.target.value)}
          validate={(v) => validateRequired(v, 'نام نماینده الزامی است.')}
          required
        />
        <Field
          label="شماره تلفن نماینده"
          value={form.phone}
          onChange={(e) => setField('phone', e.target.value)}
          validate={validatePhone}
          required
          inputMode="tel"
          autoComplete="tel"
        />
        <Field
          label="نام فروشگاه"
          value={form.storeName}
          onChange={(e) => setField('storeName', e.target.value)}
          validate={(v) => validateRequired(v, 'نام فروشگاه الزامی است.')}
          required
          placeholder="Coremega"
        />
        <Field
          label={tab === 'online' ? 'آدرس سایت' : 'آدرس سایت (اختیاری)'}
          value={form.website}
          onChange={(e) => setField('website', e.target.value)}
          validate={websiteValidate}
          required={tab === 'online'}
          placeholder="https://coremega.ir"
          dir="ltr"
        />
        <Field
          label={
            tab === 'physical'
              ? 'آیدی کانال تلگرام'
              : 'آیدی کانال تلگرام (اختیاری)'
          }
          value={form.telegramChannel}
          onChange={(e) => setField('telegramChannel', e.target.value)}
          validate={telegramValidate}
          required={tab === 'physical'}
          placeholder="@coremega_game"
          dir="ltr"
          autoComplete="off"
        />
        <Field
          as="textarea"
          label={tab === 'physical' ? 'آدرس پستی' : 'آدرس پستی (اختیاری)'}
          value={form.postalAddress}
          onChange={(e) => setField('postalAddress', e.target.value)}
          validate={addressValidate}
          required={tab === 'physical'}
          rows={3}
          placeholder="تهران، دفتر Coremega"
        />
        <Field
          as="select"
          label="مدت تحویل بازی"
          value={form.deliveryDays}
          onChange={(e) => setField('deliveryDays', e.target.value)}
          validate={(v) =>
            validateRequired(v, 'مدت تحویل را بر حسب روز مشخص کنید.')
          }
          required
          hint="زمان تقریبی آماده‌سازی و تحویل اکانت به مشتری"
          placeholder="انتخاب کنید…"
        >
          {DELIVERY_OPTIONS.map((d) => (
            <option key={d} value={String(d)}>
              {d === 1 ? '۱ روزه' : `${d.toLocaleString('fa-IR')} روزه`}
            </option>
          ))}
        </Field>

        <fieldset className="partners-consoles">
          <legend>کنسول‌های ارائه‌دهنده</legend>
          <div className="partners-console-grid">
            {CONSOLES.map((c) => {
              const active = form.consoles.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={active ? 'partners-console-chip is-active' : 'partners-console-chip'}
                  onClick={() => toggleConsole(c.id)}
                  aria-pressed={active}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
          {consoleError ? <p className="cm-field__error">{consoleError}</p> : null}
        </fieldset>

        <div className="partners-terms">
          <Checkbox
            className="partners-terms-check"
            checked={form.termsAccepted}
            onChange={(e) => setField('termsAccepted', e.target.checked)}
            required
            label="قوانین و مقررات را می‌پذیرم"
          />
          <div className="partners-terms-box muted">
            <p>{termsText}</p>
            <Link to="/about" className="link-accent">
              مطالعهٔ کامل درباره ما
            </Link>
          </div>
        </div>

        {error ? <p className="auth-alert">{error}</p> : null}

        <button type="submit" className="btn-accent auth-submit" disabled={busy}>
          {busy ? 'در حال ارسال...' : 'ارسال درخواست'}
        </button>
      </form>

      <SuccessModal open={showSuccess} onClose={closeSuccess} />
    </div>
  );
}
