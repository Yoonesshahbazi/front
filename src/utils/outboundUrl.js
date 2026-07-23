/**
 * Build store outbound URL with Coremega UTM + optional store referral code.
 */
export function buildOutboundUrl(baseUrl, {
  storeId,
  gameId,
  store,
} = {}) {
  if (!baseUrl) return '';
  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    return baseUrl;
  }

  url.searchParams.set('utm_source', 'coremega');
  url.searchParams.set('utm_medium', 'referral');
  if (storeId) url.searchParams.set('utm_campaign', String(storeId));
  if (gameId) url.searchParams.set('utm_term', String(gameId));

  const param = (store?.referralParam || store?.referral_param || 'ref').trim();
  const code = (store?.referralCode || store?.referral_code || '').trim();
  if (param && code) {
    url.searchParams.set(param, code);
  }

  return url.toString();
}
