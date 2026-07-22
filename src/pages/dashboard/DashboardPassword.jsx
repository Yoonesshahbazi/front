import { useState } from 'react';
import { userApi } from '../../services/userApi';
import { useUserAuth } from '../../context/UserAuthContext';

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
    try {
      const data = await userApi.changePassword(form);
      flash(data.message || 'رمز عبور تغییر کرد.');
      setForm({ oldPassword: '', newPassword: '', newPasswordConfirm: '' });
    } catch (err) {
      setError(err.message || 'خطا در تغییر رمز');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <h2>ویرایش رمز عبور</h2>
      <p className="muted">فقط امکان تغییر رمز عبور وجود دارد.</p>
      {error && <div className="auth-alert">{error}</div>}
      <form className="auth-form" onSubmit={onSubmit} style={{ maxWidth: 420 }}>
        <label>
          <span>رمز فعلی</span>
          <input
            type="password"
            value={form.oldPassword}
            onChange={(e) => setForm((f) => ({ ...f, oldPassword: e.target.value }))}
            required
          />
        </label>
        <label>
          <span>رمز جدید</span>
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) => setForm((f) => ({ ...f, newPassword: e.target.value }))}
            required
            minLength={6}
          />
        </label>
        <label>
          <span>تأیید رمز جدید</span>
          <input
            type="password"
            value={form.newPasswordConfirm}
            onChange={(e) =>
              setForm((f) => ({ ...f, newPasswordConfirm: e.target.value }))
            }
            required
            minLength={6}
          />
        </label>
        <button type="submit" className="btn-accent" disabled={busy}>
          {busy ? '...' : 'ذخیره رمز جدید'}
        </button>
      </form>
    </div>
  );
}
