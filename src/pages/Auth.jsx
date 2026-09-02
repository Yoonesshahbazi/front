import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  useUserAuth,
  consumePendingOrder,
  consumePendingOutbound,
  peekPendingOutbound,
} from '../context/UserAuthContext';
import { useCart } from '../context/CartContext';
import { trackOutboundClick } from '../utils/trackOutbound';
import { toSameOriginGoUrl } from '../utils/siteProxy';
import { ENABLE_CART_AND_ORDERS } from '../constants/features';
import Field, {
  toAsciiDigits,
  validatePassword,
  validatePasswordMatch,
  validatePhone,
  validateRequired,
} from '../components/Field';
import { clearStoredReferral, getStoredReferral } from '../utils/referral';
import { userApi } from '../services/userApi';
import SegmentedTabs from '../components/SegmentedTabs';
import Seo from '../components/Seo';

export default function Auth() {
  const { login, register, isAuthenticated, loading, flash } = useUserAuth();
  const { add } = useCart();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next') || '/dashboard';
  const reason = params.get('reason');
  const [tab, setTab] = useState(params.get('tab') === 'register' ? 'register' : 'login');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const redirected = useRef(false);
  const hasPendingStore = Boolean(peekPendingOutbound()?.url) || reason === 'store';

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotForm, setForgotForm] = useState({
    phone: '',
    newPassword: '',
    newPasswordConfirm: '',
  });
  const [regForm, setRegForm] = useState({
    phone: '',
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    passwordConfirm: '',
  });

  const title = useMemo(() => {
    if (tab === 'register') return 'ثبت‌نام';
    if (showForgotPassword) return 'بازیابی رمز عبور';
    return 'ورود به حساب';
  }, [tab, showForgotPassword]);

  useEffect(() => {
    if (loading || !isAuthenticated || redirected.current) return;
    redirected.current = true;

    if (ENABLE_CART_AND_ORDERS) {
      const pending = consumePendingOrder();
      if (pending?.gameId) {
        add(pending.gameId, pending.capacity || 2);
        navigate('/cart', { replace: true });
        return;
      }
    }
    navigate(next, { replace: true });
  }, [loading, isAuthenticated, add, navigate, next]);

  const releasePendingOutbound = async () => {
    const pendingClick = consumePendingOutbound();
    if (!pendingClick?.url || !pendingClick?.storeId) return;
    const tracked = await trackOutboundClick(pendingClick);
    const openUrl = toSameOriginGoUrl(tracked?.goUrl || pendingClick.url);
    try {
      window.open(openUrl, '_blank', 'noopener,noreferrer');
    } catch {
      /* popup blocked */
    }
  };

  const onLogin = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    flash('در حال ورود…', 'pending');
    try {
      await login(loginForm.username.trim(), loginForm.password);
      await releasePendingOutbound();
    } catch (err) {
      const msg = err.message || 'ورود ناموفق بود';
      setError(msg);
      flash(msg, 'error');
      setBusy(false);
    }
  };

  const onForgotPassword = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const usernameErr = validateRequired(loginForm.username, 'نام کاربری الزامی است.');
    const phoneErr = validatePhone(forgotForm.phone);
    const newErr = validatePassword(forgotForm.newPassword);
    const matchErr = validatePasswordMatch(forgotForm.newPasswordConfirm, forgotForm.newPassword);
    if (usernameErr || phoneErr || newErr || matchErr) {
      const msg = usernameErr || phoneErr || newErr || matchErr;
      setError(msg);
      flash(msg, 'error');
      setBusy(false);
      return;
    }
    flash('در حال بازیابی رمز…', 'pending');
    try {
      const data = await userApi.forgotPassword({
        username: loginForm.username.trim(),
        phone: toAsciiDigits(forgotForm.phone).replace(/\D/g, ''),
        newPassword: forgotForm.newPassword,
        newPasswordConfirm: forgotForm.newPasswordConfirm,
      });
      flash(data.message || 'رمز عبور با موفقیت تغییر کرد.', 'success');
      setLoginForm((f) => ({ ...f, password: forgotForm.newPassword }));
      setForgotForm({ phone: '', newPassword: '', newPasswordConfirm: '' });
      setShowForgotPassword(false);
    } catch (err) {
      const msg = err.message || 'بازیابی رمز ناموفق بود';
      setError(msg);
      flash(msg, 'error');
    } finally {
      setBusy(false);
    }
  };

  const onRegister = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const phoneErr = validatePhone(regForm.phone);
    const passErr = validatePassword(regForm.password);
    const matchErr = validatePasswordMatch(regForm.passwordConfirm, regForm.password);
    if (phoneErr || passErr || matchErr) {
      const msg = phoneErr || passErr || matchErr;
      setError(msg);
      flash(msg, 'error');
      setBusy(false);
      return;
    }
    flash('در حال ثبت‌نام…', 'pending');
    try {
      const referralCode = getStoredReferral();
      await register({
        phone: toAsciiDigits(regForm.phone).replace(/\D/g, ''),
        firstName: regForm.firstName.trim(),
        lastName: regForm.lastName.trim(),
        username: regForm.username.trim(),
        password: regForm.password,
        passwordConfirm: regForm.passwordConfirm,
        referralCode: referralCode || undefined,
      });
      clearStoredReferral();
      await releasePendingOutbound();
    } catch (err) {
      const msg = err.message || 'ثبت‌نام ناموفق بود';
      setError(msg);
      flash(msg, 'error');
      setBusy(false);
    }
  };

  if (loading || isAuthenticated) {
    return (
      <div className="page auth-page">
        <p className="muted">در حال انتقال...</p>
      </div>
    );
  }

  return (
    <div className="page auth-page">
      <Seo title="ورود" path="/auth" noindex />
      <div className="auth-card">
        <h1>{title}</h1>
        <p className="muted">
          {showForgotPassword
            ? 'نام کاربری و همان شمارهٔ ثبت‌نام را وارد کن، بعد رمز جدید بگذار.'
            : hasPendingStore
              ? 'برای رفتن به فروشگاه و ثبت کلیک با شماره تلفن و نام کاربری، وارد شوید یا ثبت‌نام کنید.'
              : ENABLE_CART_AND_ORDERS
                ? 'برای ثبت سفارش وارد شوید یا حساب بسازید.'
                : 'وارد شوید یا حساب بسازید تا بتوانید به فروشگاه‌ها بروید و قیمت‌ها را دنبال کنید.'}
        </p>

        {!showForgotPassword ? (
          <SegmentedTabs
            className="auth-tabs"
            ariaLabel="ورود یا ثبت‌نام"
            value={tab}
            onChange={(nextTab) => {
              setTab(nextTab);
              setError('');
            }}
            items={[
              { id: 'login', label: 'ورود' },
              { id: 'register', label: 'ثبت‌نام' },
            ]}
          />
        ) : null}

        {error && <div className="auth-alert">{error}</div>}

        {tab === 'login' ? (
          <form className="auth-form" onSubmit={showForgotPassword ? onForgotPassword : onLogin}>
            <Field
              label="نام کاربری"
              value={loginForm.username}
              onChange={(e) => setLoginForm((f) => ({ ...f, username: e.target.value }))}
              validate={(v) => validateRequired(v, 'نام کاربری الزامی است.')}
              required
              autoComplete="username"
            />
            {!showForgotPassword ? (
              <>
                <Field
                  label="رمز عبور"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                  validate={(v) => validatePassword(v)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="auth-link-btn"
                  onClick={() => {
                    setShowForgotPassword(true);
                    setError('');
                  }}
                >
                  فراموشی رمز عبور
                </button>
              </>
            ) : (
              <div className="auth-change-password">
                <Field
                  label="شماره تلفن ثبت‌نام"
                  value={forgotForm.phone}
                  onChange={(e) => setForgotForm((f) => ({ ...f, phone: e.target.value }))}
                  validate={validatePhone}
                  required
                  inputMode="tel"
                  autoComplete="tel"
                />
                <Field
                  label="رمز جدید"
                  type="password"
                  value={forgotForm.newPassword}
                  onChange={(e) =>
                    setForgotForm((f) => ({ ...f, newPassword: e.target.value }))
                  }
                  validate={(v) => validatePassword(v)}
                  required
                  autoComplete="new-password"
                  minLength={6}
                />
                <Field
                  label="تکرار رمز عبور"
                  type="password"
                  value={forgotForm.newPasswordConfirm}
                  onChange={(e) =>
                    setForgotForm((f) => ({ ...f, newPasswordConfirm: e.target.value }))
                  }
                  validate={(v) => validatePasswordMatch(v, forgotForm.newPassword)}
                  required
                  autoComplete="new-password"
                  minLength={6}
                />
                <div className="auth-forgot-actions">
                  <button type="submit" className="btn-accent auth-submit" disabled={busy}>
                    {busy ? '...' : 'تأیید رمز جدید'}
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    disabled={busy}
                    onClick={() => {
                      setShowForgotPassword(false);
                      setError('');
                      setForgotForm({ phone: '', newPassword: '', newPasswordConfirm: '' });
                    }}
                  >
                    بازگشت به ورود
                  </button>
                </div>
              </div>
            )}
            {!showForgotPassword ? (
              <button type="submit" className="btn-accent auth-submit" disabled={busy}>
                {busy ? '...' : 'ورود'}
              </button>
            ) : null}
          </form>
        ) : (
          <form className="auth-form" onSubmit={onRegister}>
            <Field
              label="شماره تلفن همراه"
              value={regForm.phone}
              onChange={(e) => setRegForm((f) => ({ ...f, phone: e.target.value }))}
              validate={validatePhone}
              required
              inputMode="tel"
              autoComplete="tel"
            />
            <div className="auth-row">
              <Field
                label="نام"
                value={regForm.firstName}
                onChange={(e) => setRegForm((f) => ({ ...f, firstName: e.target.value }))}
                validate={(v) => validateRequired(v, 'نام الزامی است.')}
                required
                autoComplete="given-name"
              />
              <Field
                label="نام خانوادگی"
                value={regForm.lastName}
                onChange={(e) => setRegForm((f) => ({ ...f, lastName: e.target.value }))}
                validate={(v) => validateRequired(v, 'نام خانوادگی الزامی است.')}
                required
                autoComplete="family-name"
              />
            </div>
            <Field
              label="نام کاربری"
              value={regForm.username}
              onChange={(e) => setRegForm((f) => ({ ...f, username: e.target.value }))}
              validate={(v) => validateRequired(v, 'نام کاربری الزامی است.')}
              required
              autoComplete="username"
            />
            <Field
              label="رمز عبور"
              type="password"
              value={regForm.password}
              onChange={(e) => setRegForm((f) => ({ ...f, password: e.target.value }))}
              validate={(v) => validatePassword(v)}
              required
              autoComplete="new-password"
              minLength={6}
            />
            <Field
              label="تأیید رمز عبور"
              type="password"
              value={regForm.passwordConfirm}
              onChange={(e) =>
                setRegForm((f) => ({ ...f, passwordConfirm: e.target.value }))
              }
              validate={(v) => validatePasswordMatch(v, regForm.password)}
              required
              autoComplete="new-password"
              minLength={6}
            />
            <button type="submit" className="btn-accent auth-submit" disabled={busy}>
              {busy ? '...' : 'ثبت‌نام'}
            </button>
          </form>
        )}

        <Link to="/" className="muted auth-back">
          بازگشت به سایت
        </Link>
      </div>
    </div>
  );
}
