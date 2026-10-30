export function voiceTrackTitle(src, fallback = 'وویس') {
  const raw = String(src || '').trim();
  if (!raw) return fallback;
  let leaf = raw.split(/[?#]/)[0].split('/').pop() || '';
  try {
    leaf = decodeURIComponent(leaf);
  } catch {
    /* keep encoded leaf */
  }
  const stem = leaf.replace(/\.[a-z0-9]{2,5}$/i, '');
  const untitled = stem.replace(/-[0-9a-f]{10}$/i, '');
  const pretty = untitled.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return pretty || fallback;
}

export function splitVoiceUrls(value) {
  const raw = String(value || '').trim();
  if (!raw) return [];
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item || '').trim()).filter(Boolean);
      }
    } catch {
      /* plain path */
    }
  }
  return raw
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}
