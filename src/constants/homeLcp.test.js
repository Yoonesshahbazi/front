import { describe, expect, it } from 'vitest';
import {
  HOME_LCP_BANNER_DEFAULT,
  HOME_NEWS_LCP_BANNER,
  homeLcpBanner,
  homeLcpSlide,
  mergeHomeBanners,
} from './homeLcp';

describe('homeLcpBanner', () => {
  it('uses the Netflix news cover while the gameplay pin is active', () => {
    expect(homeLcpBanner(Date.parse('2026-08-28T12:00:00+03:30'))).toBe(
      HOME_NEWS_LCP_BANNER,
    );
    expect(HOME_NEWS_LCP_BANNER).toBe('/banners/gta6-netflix-cover.webp');
  });

  it('seeds a tappable gameplay LCP slide while the pin is active', () => {
    const slide = homeLcpSlide(Date.parse('2026-08-28T12:00:00+03:30'));
    expect(slide.banner).toBe(HOME_NEWS_LCP_BANNER);
    expect(slide.id).toBe('campaign-gta6-netflix');
    expect(slide.linkUrl).toBe('/blog/khabar-gta-6-gameplay-netflix');
    expect(slide.titleFa).toBe('نقد و بررسی جی‌تی‌ای ۶؛ گیم‌پلی رسمی GTA 6');
  });

  it('falls back to the Telegram campaign after the pin', () => {
    expect(homeLcpBanner(Date.parse('2026-09-12T00:00:00+03:30'))).toBe(
      HOME_LCP_BANNER_DEFAULT,
    );
  });

  it('prepends the live LCP campaign when a stale API omits it', () => {
    const stale = [
      {
        id: 'campaign-cm-channel',
        titleFa: 'کانال تلگرامی کورمگا فعال شد',
        linkUrl: 'https://t.me/coremega_game',
      },
    ];
    const merged = mergeHomeBanners(stale, Date.parse('2026-08-28T12:00:00+03:30'));
    expect(merged[0].id).toBe('campaign-gta6-netflix');
    expect(merged[0].linkUrl).toBe('/blog/khabar-gta-6-gameplay-netflix');
    expect(merged[1].id).toBe('campaign-cm-channel');
  });

  it('uses the LCP slide when the banners API is empty', () => {
    const merged = mergeHomeBanners([], Date.parse('2026-08-28T12:00:00+03:30'));
    expect(merged).toHaveLength(1);
    expect(merged[0].id).toBe('campaign-gta6-netflix');
  });
});
