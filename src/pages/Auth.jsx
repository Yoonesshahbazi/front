import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useUserAuth, consumePendingOrder } from '../context/UserAuthContext';
import { useCart } from '../context/CartContext';

export default function Auth() {
  const { login, register, isAuthenticated, loading } = useUserAuth();
  const { add } = useCart();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next') || '/dashboard';
  const [tab, setTab] = useState(params.get('tab') === 'register' ? 'register' : 'login');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const redirected = useRef(false);

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [regForm, setRegForm] = useState({
    phone: '',
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    passwordConfirm: '',
  });

  const title = useMemo(
    () => (tab === 'login' ? 'ورود به حساب' : 'ثبت‌نام'),
    [tab]
  );

  useEffect(() => {
    if (loading || !isAuthenticated || redirected.current) return;
    redirected.current = true;
    const pending = consumePendingOrder();
    if (pending?.gameId) {
      add(pending.gameId, pending.capacity || 2);
      navigate('/cart', { replace: true });
      return;
    }
    navigate(next, { replace: true });
  }, [loading, isAuthenticated, add, navigate, next]);

  const onLogin = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(loginForm.username.trim(), loginForm.password);
      // redirect handled by useEffect when isAuthenticated flips
    } catch (err) {
      setError(err.message || 'ورود ناموفق بود');
      setBusy(false);
    }
  };

  const onRegister = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await register({
        phone: regForm.phone.trim(),
        firstName: regForm.firstName.trim(),
        lastName: regForm.lastName.trim(),
        username: regForm.username.trim(),
        password: regForm.password,
        passwordConfirm: regForm.passwordConfirm,
      });
      // redirect handled by useEffect when isAuthenticated flips
    } catch (err) {
      setError(err.message || 'ثبت‌نام ناموفق بود');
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
      <div className="auth-card">
        <h1>{title}</h1>
        <p className="muted">برای ثبت سفارش وارد شوید یا حساب بسازید.</p>

        <div className="auth-tabs">
          <button
            type="button"
            className={tab === 'login' ? 'btn-accent' : 'btn-ghost'}
            onClick={() => setTab('login')}
          >
            ورود
          </button>
          <button
            type="button"
            className={tab === 'register' ? 'btn-accent' : 'btn-ghost'}
            onClick={() => setTab('register')}
          >
            ثبت‌نام
          </button>
        </div>

        {error && <div className="auth-alert">{error}</div>}

        {tab === 'login' ? (
          <form className="auth-form" onSubmit={onLogin}>
            <label>
              <span>نام کاربری</span>
              <input
                value={loginForm.username}
                onChange={(e) => setLoginForm((f) => ({ ...f, username: e.target.value }))}
                required
                autoComplete="username"
              />
            </label>
            <label>
              <span>رمز عبور</span>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                required
                autoComplete="current-password"
              />
            </label>
            <button type="submit" className="btn-accent auth-submit" disabled={busy}>
              {busy ? '...' : 'ورود'}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={onRegister}>
            <label>
              <span>شماره تلفن</span>
              <input
                value={regForm.phone}
                onChange={(e) => setRegForm((f) => ({ ...f, phone: e.target.value }))}
                required
                inputMode="tel"
                placeholder="0912..."
              />
            </label>
            <div className="auth-row">
              <label>
                <span>نام</span>
                <input
                  value={regForm.firstName}
                  onChange={(e) => setRegForm((f) => ({ ...f, firstName: e.target.value }))}
                  required
                />
              </label>
              <label>
                <span>نام خانوادگی</span>
                <input
                  value={regForm.lastName}
                  onChange={(e) => setRegForm((f) => ({ ...f, lastName: e.target.value }))}
                  required
                />
              </label>
            </div>
            <label>
              <span>نام کاربری</span>
              <input
                value={regForm.username}
                onChange={(e) => setRegForm((f) => ({ ...f, username: e.target.value }))}
                required
                autoComplete="username"
              />
            </label>
            <label>
              <span>رمز عبور</span>
              <input
                type="password"
                value={regForm.password}
                onChange={(e) => setRegForm((f) => ({ ...f, password: e.target.value }))}
                required
                autoComplete="new-password"
                minLength={6}
              />
            </label>
            <label>
              <span>تأیید رمز عبور</span>
              <input
                type="password"
                value={regForm.passwordConfirm}
                onChange={(e) =>
                  setRegForm((f) => ({ ...f, passwordConfirm: e.target.value }))
                }
                required
                autoComplete="new-password"
                minLength={6}
              />
            </label>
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
