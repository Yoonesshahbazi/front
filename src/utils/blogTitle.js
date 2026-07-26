/** Short title for blog tiles (ZoomG-style cards). */
export function shortBlogTitle(title, maxLen = 52) {
  const t = String(title || '').trim();
  if (!t) return '';
  if (t.length <= maxLen) return t;
  const cut = t.slice(0, maxLen);
  const sp = cut.lastIndexOf(' ');
  const base = sp > maxLen * 0.55 ? cut.slice(0, sp) : cut;
  return `${base.trim()}…`;
}
