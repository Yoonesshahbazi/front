export const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? '/api/v1' : 'http://127.0.0.1:8000/api/v1');
const BASE_URL = API_BASE;

/** @deprecated localStorage tokens removed — httpOnly cookie auth. */
export function getToken() {
  return null;
}

/** Clears legacy localStorage keys only (cookies cleared by logout API). */
export function setToken(token) {
  try {
    localStorage.removeItem('coremega_user_token');
    if (!token) return;
  } catch {
    /* ignore */
  }
}

function resolveBase() {
  const base = BASE_URL.replace(/\/$/, '');
  if (base.startsWith('http://') || base.startsWith('https://')) return `${base}/`;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:5173';
  return `${origin}${base.startsWith('/') ? base : `/${base}`}/`;
}

function buildUrl(path, params) {
  const url = new URL(path.replace(/^\//, ''), resolveBase());
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value != null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

async function parseResponse(res) {
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  if (!res.ok) {
    if (res.status === 401) {
      setToken(null);
    }
    let message = res.statusText || 'Request failed';
    if (res.status === 404) {
      message = 'این سرویس روی API فعال نیست. چند دقیقه بعد دوباره امتحان کن.';
    } else if (res.status === 503) {
      message = 'سرور الان نمی‌تواند رمز را ذخیره کند (دیتابیس فقط‌خواندنی). کمی بعد دوباره امتحان کن.';
    } else if (res.status >= 500) {
      message = 'خطای سرور. چند دقیقه بعد دوباره امتحان کن.';
    } else if (data && typeof data === 'object') {
      if (data.detail) {
        message = Array.isArray(data.detail) ? data.detail.join(' ') : data.detail;
      } else if (data.message) {
        message = Array.isArray(data.message) ? data.message.join(' ') : data.message;
      } else {
        const first = Object.entries(data).find(([, v]) => v != null);
        if (first) {
          const [k, v] = first;
          message = Array.isArray(v) ? `${k}: ${v.join(' ')}` : `${k}: ${v}`;
        }
      }
    }
    const err = new Error(typeof message === 'string' ? message : 'Request failed');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

async function request(method, path, body) {
  let res;
  try {
    res = await fetch(buildUrl(path), {
      method,
      headers: jsonHeaders(body != null ? { 'Content-Type': 'application/json' } : {}),
      body: body != null ? JSON.stringify(body ?? {}) : undefined,
      credentials: 'include',
    });
  } catch (err) {
    const net = new Error('اتصال به سرور برقرار نشد. اینترنت یا API را چک کن و دوباره امتحان کن.');
    net.cause = err;
    throw net;
  }
  return parseResponse(res);
}

function jsonHeaders(extra = {}) {
  return { Accept: 'application/json', ...extra };
}

export async function get(path, params) {
  const url = buildUrl(path, params);
  const res = await fetch(url, {
    headers: jsonHeaders(),
    credentials: 'include',
  });
  return parseResponse(res);
}

/**
 * Public catalog GETs — omit cookies so shared CDN / browser caches can reuse
 * homepage payloads (banners, games, blog teaser, sync meta).
 */
export async function getPublic(path, params) {
  const url = buildUrl(path, params);
  const res = await fetch(url, {
    headers: jsonHeaders(),
    credentials: 'omit',
  });
  return parseResponse(res);
}

export async function post(path, body) {
  return request('POST', path, body);
}

export async function postForm(path, formData) {
  const res = await fetch(buildUrl(path), {
    method: 'POST',
    headers: jsonHeaders(),
    body: formData,
    credentials: 'include',
  });
  return parseResponse(res);
}

/** POST without credentials — for public endpoints if a stale session 401s. */
export async function postAnonymous(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body ?? {}),
    credentials: 'omit',
  });
  return parseResponse(res);
}

export async function put(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'PUT',
    headers: jsonHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body ?? {}),
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function patch(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'PATCH',
    headers: jsonHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body ?? {}),
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function del(path) {
  const res = await fetch(buildUrl(path), {
    method: 'DELETE',
    headers: jsonHeaders(),
    credentials: 'include',
  });
  if (res.status === 204) return null;
  return parseResponse(res);
}

export { BASE_URL };
