import { useState } from 'react';
import { userApi } from '../../services/userApi';
import { useUserAuth } from '../../context/UserAuthContext';
import Field, {
  validatePassword,
  validatePasswordMatch,
  validateRequired,
} from '../../components/Field';

export default function DashboardPassword() {
  const { flash } = useUserAuth();
  const [form, setForm] = useState({
    oldPassword: '',
    newPassword: '',
    newPasswordConfirm: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const oldErr = validateRequired(form.oldPassword, 'رمز فعلی الزامی است.');
    const newErr = validatePassword(form.newPassword);
    const matchErr = validatePasswordMatch(form.newPasswordConfirm, form.newPassword);
    if (oldErr || newErr || matchErr) {
      setError(oldErr || newErr || matchErr);
      flash(oldErr || newErr || matchErr, 'error');
      setBusy(false);
      return;
    }
    flash('در حال ذخیره رمز جدید…', 'pending');
    try {
      const data = await userApi.changePassword(form);
      flash(data.message || 'رمز عبور تغییر کرد.', 'success');
      setForm({ oldPassword: '', newPassword: '', newPasswordConfirm: '' });
    } catch (err) {
      const msg = err.message || 'خطا در تغییر رمز';
      setError(msg);
      flash(msg, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="dash-panel">
      <header className="dash-panel-head">
        <h2>ویرایش رمز</h2>
        <p className="muted">رمز عبور حساب کاربری‌ات را به‌روز کن.</p>
      </header>
      {error ? <div className="auth-alert">{error}</div> : null}
      <form className="auth-form dash-password-form" onSubmit={onSubmit}>
        <Field
          label="رمز فعلی"
          type="password"
          value={form.oldPassword}
          onChange={(e) => setForm((f) => ({ ...f, oldPassword: e.target.value }))}
          validate={(v) => validateRequired(v, 'رمز فعلی الزامی است.')}
          required
          autoComplete="current-password"
        />
        <Field
          label="رمز جدید"
          type="password"
          value={form.newPassword}
          onChange={(e) => setForm((f) => ({ ...f, newPassword: e.target.value }))}
          validate={(v) => validatePassword(v)}
          required
          minLength={6}
          autoComplete="new-password"
        />
        <Field
          label="تأیید رمز جدید"
          type="password"
          value={form.newPasswordConfirm}
          onChange={(e) =>
            setForm((f) => ({ ...f, newPasswordConfirm: e.target.value }))
          }
          validate={(v) => validatePasswordMatch(v, form.newPassword)}
          required
          minLength={6}
          autoComplete="new-password"
        />
        <button type="submit" className="btn-accent" disabled={busy}>
          {busy ? 'در حال ذخیره…' : 'ذخیره رمز جدید'}
        </button>
      </form>
    </div>
  );
}
