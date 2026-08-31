/**
 * First homepage carousel slide fallback before the banners API returns.
 * Timed GTA 6 Extended Look news matches backend live_home_campaign_banners()
 * and front PINNED_NEWS_HERO.until.
 */
import { isPinnedNewsHeroActive } from '../utils/blogPinnedHero';

export const HOME_LCP_BANNER_DEFAULT = '/banners/campaign-cm-channel.webp';
export const HOME_NEWS_LCP_BANNER = '/banners/gta6-netflix-cover.webp';

/** @deprecated use homeLcpBanner() — kept for older imports */
export const HOME_LCP_BANNER = HOME_LCP_BANNER_DEFAULT;

export function homeLcpBanner(nowMs = Date.now()) {
  return isPinnedNewsHeroActive(nowMs)
    ? HOME_NEWS_LCP_BANNER
    : HOME_LCP_BANNER_DEFAULT;
}

/** First carousel slide before `/banners/` returns — keeps LCP in the first React paint. */
export function homeLcpSlide(nowMs = Date.now()) {
  const banner = homeLcpBanner(nowMs);
  if (banner === HOME_NEWS_LCP_BANNER) {
    return {
      id: 'campaign-gta6-netflix',
      kind: 'campaign',
      title: 'GTA 6 gameplay review',
      titleFa: 'نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6',
      banner,
      label: 'خبر',
      linkUrl: '/blog/khabar-gta-6-gameplay-netflix',
    };
  }
  return {
    id: 'campaign-cm-channel',
    kind: 'campaign',
    title: 'Coremega on Telegram',
    titleFa: 'کانال تلگرامی کورمگا فعال شد',
    banner,
    label: 'تلگرام',
    linkUrl: 'https://t.me/coremega_game',
  };
}

/**
 * Keep the live LCP campaign even if a stale banners API omits it.
 * Production homepage previously dropped the GTA news slide after fetch.
 */
export function mergeHomeBanners(apiList, nowMs = Date.now()) {
  const lcp = homeLcpSlide(nowMs);
  const list = Array.isArray(apiList) ? apiList.filter(Boolean) : [];
  if (!list.length) return [lcp];
  const idx = list.findIndex((item) => item.id === lcp.id);
  if (idx === 0) return list;
  if (idx > 0) {
    const next = [...list];
    const [lead] = next.splice(idx, 1);
    return [lead, ...next];
  }
  return [lcp, ...list];
}
