export const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';
const BASE_URL = API_BASE;
const TOKEN_KEY = 'coremega_user_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

function buildUrl(path, params) {
  const url = new URL(path.replace(/^\//, ''), `${BASE_URL.replace(/\/$/, '')}/`);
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
    let message = res.statusText || 'Request failed';
    if (data && typeof data === 'object') {
      if (data.detail) message = data.detail;
      else if (data.message) message = data.message;
      else {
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

function authHeaders(extra = {}) {
  const headers = { Accept: 'application/json', ...extra };
  const token = getToken();
  if (token) headers.Authorization = `Token ${token}`;
  return headers;
}

export async function get(path, params) {
  const res = await fetch(buildUrl(path, params), {
    headers: authHeaders(),
  });
  return parseResponse(res);
}

export async function post(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body ?? {}),
  });
  return parseResponse(res);
}

export async function put(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'PUT',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body ?? {}),
  });
  return parseResponse(res);
}

export async function patch(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'PATCH',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body ?? {}),
  });
  return parseResponse(res);
}

export async function del(path) {
  const res = await fetch(buildUrl(path), {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (res.status === 204) return null;
  return parseResponse(res);
}

export { BASE_URL };
