import { useRef } from 'react';
import { toPersianDigits } from '../../utils/digits';
import { ATTACHMENT_ACCEPT, MAX_ATTACHMENTS } from './supportForm';

export function formatBytes(size) {
  const n = Number(size) || 0;
  if (n < 1024) return `${toPersianDigits(n)} بایت`;
  if (n < 1024 * 1024) return `${toPersianDigits(Math.ceil(n / 1024))} کیلوبایت`;
  return `${toPersianDigits((n / (1024 * 1024)).toFixed(1))} مگابایت`;
}

export default function AttachmentPicker({ files, onPick, onRemove }) {
  const inputRef = useRef(null);
  const count = files?.length || 0;

  return (
    <div className="support-files">
      <div className="support-files__head">
        <span>پیوست</span>
        <span className="muted">حداکثر {toPersianDigits(MAX_ATTACHMENTS)} فایل، هر کدام تا ۵ مگابایت</span>
      </div>
      <button
        type="button"
        className="btn-outline support-files__add"
        onClick={() => inputRef.current?.click()}
        disabled={count >= MAX_ATTACHMENTS}
      >
        انتخاب فایل
      </button>
      <input
        ref={inputRef}
        type="file"
        className="support-files__input"
        accept={ATTACHMENT_ACCEPT}
        multiple
        onChange={(event) => {
          const picked = Array.from(event.target.files || []);
          event.target.value = '';
          onPick(picked);
        }}
      />
      {count > 0 ? (
        <ul className="support-files__list">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`}>
              <span>
                {file.name}
                <small>{formatBytes(file.size)}</small>
              </span>
              <button type="button" onClick={() => onRemove(index)}>
                حذف
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted support-files__empty">تصویر یا PDF. فایل اجرایی قبول نمی‌شود.</p>
      )}
    </div>
  );
}
