import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Field from '../../components/Field';
import Seo from '../../components/Seo';
import { userApi } from '../../services/userApi';
import AttachmentPicker from './AttachmentPicker';
import { limitAttachments, ticketFormData, validateTicketDraft } from './supportForm';
import { SupportLoading, useSupportGate } from './supportGate';
import './support.css';

const EMPTY = { category: '', subject: '', body: '' };

export default function SupportNew() {
  const { isAuthenticated, loading, flash } = useSupportGate();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let alive = true;
    userApi
      .supportCategories()
      .then((rows) => {
        if (alive) setCategories(rows || []);
      })
      .catch((err) => {
        flash(err.message || 'دسته‌ها بارگذاری نشد.', 'error');
      });
    return () => {
      alive = false;
    };
  }, [isAuthenticated, flash]);

  if (loading || !isAuthenticated) return <SupportLoading />;

  const onPick = (picked) => {
    const next = limitAttachments(files, picked);
    setFiles(next.files);
    if (next.error) flash(next.error, 'error');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const problem = validateTicketDraft(form);
    if (problem) {
      flash(problem, 'error');
      return;
    }
    setBusy(true);
    flash('در حال ثبت تیکت…', 'pending');
    try {
      const ticket = await userApi.createSupportTicket(ticketFormData({ ...form, files }));
      flash('تیکت ثبت شد و در انتظار پاسخ پشتیبانی است.', 'pending');
      navigate(`/support/${ticket.id}`, { replace: true });
    } catch (err) {
      flash(err.message || 'ثبت تیکت ناموفق بود.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page support-page">
      <Seo title="ثبت تیکت" description="ثبت درخواست پشتیبانی کورمگا." path="/support/new" noindex />
      <Link className="support-back" to="/support">
        بازگشت به پشتیبانی
      </Link>
      <form className="support-card" onSubmit={onSubmit}>
        <h1>ثبت تیکت</h1>
        <p className="support-lead">یک موضوع را انتخاب کن. پشتیبانی در همین صفحه جواب می‌دهد.</p>
        <Field
          as="select"
          label="نوع موضوع"
          value={form.category}
          onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
        >
          <option value="">انتخاب دسته</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.title}
            </option>
          ))}
        </Field>
        <Field
          label="عنوان"
          value={form.subject}
          maxLength={160}
          onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
          placeholder="خلاصه مشکل در یک خط"
        />
        <Field
          as="textarea"
          label="شرح مشکل"
          rows={6}
          maxLength={4000}
          value={form.body}
          onChange={(event) => setForm((prev) => ({ ...prev, body: event.target.value }))}
          placeholder="چه اتفاقی افتاد و چه انتظاری داشتی؟"
        />
        <AttachmentPicker
          files={files}
          onPick={onPick}
          onRemove={(index) => setFiles((prev) => prev.filter((_, i) => i !== index))}
        />
        <button className="btn-accent" type="submit" disabled={busy}>
          ارسال
        </button>
      </form>
    </div>
  );
}
