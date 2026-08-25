export const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';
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

function jsonHeaders(extra = {}) {
  return { Accept: 'application/json', ...extra };
}

export async function get(path, params) {
  const url = buildUrl(path, params);
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      headers: jsonHeaders(),
      credentials: 'include',
    });
    const data = await parseResponse(res);
    // #region agent log
    fetch('http://127.0.0.1:7640/ingest/89c02922-2cd3-484b-a984-db19aef3106b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'70cede'},body:JSON.stringify({sessionId:'70cede',runId:'perf-repro',hypothesisId:'C',location:'http.js:get',message:'api get ok',data:{path,status:res.status,ms:Date.now()-t0,host:(()=>{try{return new URL(url).host}catch{return ''}})()},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    return data;
  } catch (err) {
    // #region agent log
    fetch('http://127.0.0.1:7640/ingest/89c02922-2cd3-484b-a984-db19aef3106b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'70cede'},body:JSON.stringify({sessionId:'70cede',runId:'perf-repro',hypothesisId:'A',location:'http.js:get',message:'api get fail',data:{path,ms:Date.now()-t0,err:String(err&&err.message||err).slice(0,180)},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    throw err;
  }
}

export async function post(path, body) {
  const res = await fetch(buildUrl(path), {
    method: 'POST',
    headers: jsonHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(body ?? {}),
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
