/** Extract internal /game/{id} links from blog HTML for CTA aside. */

const GAME_HREF_RE =
  /(?:href|to)=["'](?:https?:\/\/(?:www\.)?coremega\.ir)?\/game\/([a-z0-9][a-z0-9-]*)\/?["']/gi;

const LABEL_RE =
  /(?:href|to)=["'](?:https?:\/\/(?:www\.)?coremega\.ir)?\/game\/([a-z0-9][a-z0-9-]*)\/?["'][^>]*>([^<]{2,80})</gi;

export function extractGameLinksFromHtml(html, { limit = 4 } = {}) {
  const raw = String(html || '');
  const byId = new Map();

  for (const m of raw.matchAll(LABEL_RE)) {
    const id = m[1];
    const label = (m[2] || '').replace(/\s+/g, ' ').trim();
    if (!byId.has(id) && label) byId.set(id, label);
  }
  for (const m of raw.matchAll(GAME_HREF_RE)) {
    const id = m[1];
    if (!byId.has(id)) byId.set(id, `قیمت اکانت ${id}`);
  }

  return [...byId.entries()].slice(0, limit).map(([id, label]) => ({
    id,
    label,
    to: `/game/${id}`,
  }));
}

export function isOriginalBlogSource(sourceUrl) {
  return String(sourceUrl || '').startsWith('https://coremega.ir/original/');
}
