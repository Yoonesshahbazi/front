const VISITOR_KEY = 'coremega_review_visitor';

/** Stable anonymous key for likes/votes (localStorage). */
export function getVisitorKey() {
  try {
    let key = localStorage.getItem(VISITOR_KEY);
    if (!key || key.length < 8) {
      key = `v_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
      localStorage.setItem(VISITOR_KEY, key);
    }
    return key;
  } catch {
    return `v_tmp_${Date.now()}`;
  }
}
