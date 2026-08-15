/** Normalize DRF paginated or legacy array list responses. */
export function unwrapList(data) {
  if (Array.isArray(data)) {
    return {
      results: data,
      count: data.length,
      next: null,
      previous: null,
    };
  }
  if (data && typeof data === 'object') {
    const results = Array.isArray(data.results) ? data.results : [];
    return {
      results,
      count: typeof data.count === 'number' ? data.count : results.length,
      next: data.next ?? null,
      previous: data.previous ?? null,
    };
  }
  return { results: [], count: 0, next: null, previous: null };
}

export function totalPages(count, pageSize) {
  if (!pageSize || pageSize < 1) return 1;
  return Math.max(1, Math.ceil((count || 0) / pageSize));
}

/** Read a 1-based page from a query string value (`?page=2`). */
export function parsePageParam(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(Math.floor(n), 9999);
}

/** Canonical list URL: omit page=1 and console=all. */
export function catalogListPath(
  basePath,
  { page = 1, consoleFilter = 'all' } = {},
) {
  const qs = new URLSearchParams();
  if (consoleFilter && consoleFilter !== 'all') qs.set('console', consoleFilter);
  if (page > 1) qs.set('page', String(page));
  const q = qs.toString();
  return q ? `${basePath}?${q}` : basePath;
}
