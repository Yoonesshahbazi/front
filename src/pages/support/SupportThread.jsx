import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Field from '../../components/Field';
import Seo from '../../components/Seo';
import { userApi } from '../../services/userApi';
import { formatFaDate } from '../../utils/digits';
import AttachmentPicker, { formatBytes } from './AttachmentPicker';
import { limitAttachments, ticketFormData, validateTicketDraft } from './supportForm';
import { SupportLoading, useSupportGate } from './supportGate';
import './support.css';

function formatWhen(iso) {
  return formatFaDate(iso, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function SupportThread() {
  const { id } = useParams();
  const { isAuthenticated, loading, flash } = useSupportGate();
  const [ticket, setTicket] = useState(null);
  const [body, setBody] = useState('');
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !id) return undefined;
    let alive = true;
    userApi
      .supportTicket(id)
      .then((data) => {
        if (alive) setTicket(data);
      })
      .catch(() => {
        if (alive) setMissing(true);
      });
    return () => {
      alive = false;
    };
  }, [isAuthenticated, id]);

  if (loading || !isAuthenticated) return <SupportLoading />;

  const onPick = (picked) => {
    const next = limitAttachments(files, picked);
    setFiles(next.files);
    if (next.error) flash(next.error, 'error');
  };

  const onReply = async (event) => {
    event.preventDefault();
    const problem = validateTicketDraft({ category: 'other', subject: 'پاسخ', body });
    if (problem) {
      flash(problem === 'شرح را بنویس.' ? 'متن پاسخ را بنویس.' : problem, 'error');
      return;
    }
    setBusy(true);
    flash('در حال ارسال پاسخ…', 'pending');
    try {
      const next = await userApi.replySupportTicket(
        id,
        ticketFormData({ category: 'x', subject: 'x', body, files }),
      );
      setTicket(next);
      setBody('');
      setFiles([]);
      flash('پاسخ ثبت شد و برای پشتیبانی ارسال شد.', 'success');
    } catch (err) {
      flash(err.message || 'ارسال پاسخ ناموفق بود.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page support-page">
      <Seo title="مکالمه پشتیبانی" path={`/support/${id || ''}`} noindex />
      <Link className="support-back" to="/support">
        بازگشت به پشتیبانی
      </Link>
      {missing ? <p className="support-empty">این تیکت پیدا نشد.</p> : null}
      {!ticket && !missing ? <p className="support-empty">در حال باز کردن مکالمه…</p> : null}
      {ticket ? (
        <article className="support-thread">
          <p className={`support-status-banner support-chip support-chip--${ticket.status}`}>
            <span>
              {ticket.numberLabel} · {ticket.statusLabel}
            </span>
            <span>{ticket.category?.title}</span>
          </p>
          <h1>{ticket.subject}</h1>
          {ticket.openedBy === 'staff' ? (
            <p className="support-meta">این تیکت را پشتیبانی برای تو ثبت کرده.</p>
          ) : null}
          <div className="support-messages">
            {(ticket.messages || []).map((message) => (
              <article key={message.id} className={`support-bubble support-bubble--${message.role}`}>
                <header>
                  <span>{message.authorName}</span>
                  <time dateTime={message.createdAt}>{formatWhen(message.createdAt)}</time>
                </header>
                <p>{message.body}</p>
                {message.attachments?.length ? (
                  <div className="support-attach">
                    {message.attachments.map((file) => (
                      <a key={file.id} href={file.url} target="_blank" rel="noreferrer">
                        {file.isImage ? (
                          <img src={file.url} alt={file.originalName} />
                        ) : (
                          <span>
                            {file.originalName} · {formatBytes(file.size)}
                          </span>
                        )}
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          {ticket.status === 'closed' ? (
            <p className="support-status-banner">
              این تیکت بسته شده. اگر هنوز مشکلی هست یک تیکت تازه ثبت کن.
              <Link to="/support/new">ثبت تیکت تازه</Link>
            </p>
          ) : (
            <form className="support-reply" onSubmit={onReply}>
              <Field
                as="textarea"
                label="پاسخ تو"
                rows={4}
                maxLength={4000}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                placeholder="اگر توضیح تازه‌ای داری همین‌جا بنویس"
              />
              <AttachmentPicker
                files={files}
                onPick={onPick}
                onRemove={(index) => setFiles((prev) => prev.filter((_, i) => i !== index))}
              />
              <button className="btn-accent" type="submit" disabled={busy}>
                ارسال پاسخ
              </button>
            </form>
          )}
        </article>
      ) : null}
    </div>
  );
}
