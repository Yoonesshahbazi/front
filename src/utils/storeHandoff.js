/** How long the logo motion plays before the new tab leaves for the shop. */
export const STORE_HANDOFF_MS = 1400;

export const HANDOFF_STORAGE_KEY = 'coremega_store_handoff';

const HANDOFF_TTL_MS = 60_000;

export function isHttpStoreUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function readBag() {
  try {
    const raw = localStorage.getItem(HANDOFF_STORAGE_KEY);
    const bag = raw ? JSON.parse(raw) : {};
    return bag && typeof bag === 'object' ? bag : {};
  } catch {
    return {};
  }
}

function writeBag(bag) {
  const now = Date.now();
  for (const key of Object.keys(bag)) {
    if (!bag[key] || bag[key].exp < now) delete bag[key];
  }
  localStorage.setItem(HANDOFF_STORAGE_KEY, JSON.stringify(bag));
}

/** Remember the shop URL for the handoff tab. The URL is not put in the address bar. */
export function stashStoreHandoff(url) {
  const id =
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const bag = readBag();
  bag[id] = { url, exp: Date.now() + HANDOFF_TTL_MS };
  writeBag(bag);
  return id;
}

export function leavingHref(id) {
  // Query busts stale CDNs/browsers that kept an older leaving.html.
  return `/leaving.html?v=6#${encodeURIComponent(id)}`;
}

/** Read and forget one handoff. Returns '' unless the stored target is http(s). */
export function takeStoreHandoff(id) {
  const bag = readBag();
  const entry = bag[id];
  if (entry) delete bag[id];
  try {
    writeBag(bag);
  } catch {
    /* private mode */
  }
  if (!entry || entry.exp < Date.now() || !isHttpStoreUrl(entry.url)) return '';
  return entry.url;
}
