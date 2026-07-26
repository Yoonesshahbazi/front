import { totalPages } from '../utils/pagination';
import { toPersianDigits } from '../utils/digits';

export default function Pagination({ page, count, pageSize = 10, onChange }) {
  const pages = totalPages(count, pageSize);
  if (pages <= 1) return null;

  const go = (p) => {
    if (p < 1 || p > pages || p === page) return;
    onChange(p);
  };

  const windowStart = Math.max(1, page - 2);
  const windowEnd = Math.min(pages, windowStart + 4);
  const nums = [];
  for (let i = windowStart; i <= windowEnd; i += 1) nums.push(i);

  return (
    <nav className="pagination" aria-label="صفحه‌بندی">
      <button type="button" className="page-btn" disabled={page <= 1} onClick={() => go(page - 1)}>
        قبلی
      </button>
      {windowStart > 1 && (
        <>
          <button type="button" className={`page-btn ${page === 1 ? 'active' : ''}`} onClick={() => go(1)}>
            {toPersianDigits(1)}
          </button>
          {windowStart > 2 && <span className="page-ellipsis">…</span>}
        </>
      )}
      {nums.map((n) => (
        <button
          key={n}
          type="button"
          className={`page-btn ${n === page ? 'active' : ''}`}
          onClick={() => go(n)}
        >
          {toPersianDigits(n)}
        </button>
      ))}
      {windowEnd < pages && (
        <>
          {windowEnd < pages - 1 && <span className="page-ellipsis">…</span>}
          <button
            type="button"
            className={`page-btn ${page === pages ? 'active' : ''}`}
            onClick={() => go(pages)}
          >
            {toPersianDigits(pages)}
          </button>
        </>
      )}
      <button
        type="button"
        className="page-btn"
        disabled={page >= pages}
        onClick={() => go(page + 1)}
      >
        بعدی
      </button>
      <span className="page-meta muted">
        صفحه {toPersianDigits(page)} از {toPersianDigits(pages)} · {toPersianDigits(count)} مورد
      </span>
    </nav>
  );
}
