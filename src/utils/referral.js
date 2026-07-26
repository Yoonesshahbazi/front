const REF_KEY = 'coremega_ref';

export function captureReferralFromSearch(search) {
  try {
    const params = new URLSearchParams(search || window.location.search);
    const ref = (params.get('ref') || params.get('referral') || '').trim().toLowerCase();
    if (ref && ref.length >= 4) {
      localStorage.setItem(REF_KEY, ref);
      return ref;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function getStoredReferral() {
  try {
    return (localStorage.getItem(REF_KEY) || '').trim().toLowerCase() || '';
  } catch {
    return '';
  }
}

export function clearStoredReferral() {
  try {
    localStorage.removeItem(REF_KEY);
  } catch {
    /* ignore */
  }
}

export function buildInviteUrl(referralCode) {
  if (!referralCode) return `${window.location.origin}/auth?tab=register`;
  return `${window.location.origin}/auth?tab=register&ref=${encodeURIComponent(referralCode)}`;
}

/** Native share sheet when available; otherwise copy link. */
export async function shareInviteLink({ url, title, text }) {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return { method: 'share' };
    } catch (err) {
      if (err?.name === 'AbortError') return { method: 'abort' };
      /* fall through to clipboard */
    }
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(url);
    return { method: 'clipboard' };
  }
  return { method: 'none', url };
}
