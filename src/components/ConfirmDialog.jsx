import { useEffect, useState } from 'react';

/**
 * Minimal confirm modal — Yes / No.
 * Mobile: bottom sheet with smooth rAF + CSS transition.
 */
export default function ConfirmDialog({
  open,
  title = 'آیا از این کار مطمئن هستید؟',
  description,
  confirmLabel = 'بله',
  cancelLabel = 'خیر',
  onConfirm,
  onCancel,
  busy = false,
}) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return undefined;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true));
    });
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy) onCancel?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, busy, onCancel]);

  if (!open) return null;

  return (
    <div
      className={`cm-confirm-backdrop${entered ? ' is-open' : ''}`}
      role="presentation"
      onClick={() => {
        if (!busy) onCancel?.();
      }}
    >
      <div
        className={`cm-confirm${entered ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cm-confirm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="cm-confirm-title">{title}</h2>
        {description ? <p className="cm-confirm__desc">{description}</p> : null}
        <div className="cm-confirm__actions">
          <button
            type="button"
            className="btn-accent"
            onClick={onCancel}
            disabled={busy}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? '...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
