import { describe, expect, it } from 'vitest';
import {
  absoluteAssetUrl,
  SITE_ORIGIN,
} from '../components/Seo';
import {
  bannerSrcSet,
  jpegFallbackPath,
  optimizeStaticImagePath,
  resolveMediaUrl,
} from '../utils/media';

describe('Seo.absoluteAssetUrl', () => {
  it('prefixes relative paths with site origin', () => {
    expect(absoluteAssetUrl('/logo.png')).toBe(`${SITE_ORIGIN}/logo.png`);
    expect(absoluteAssetUrl('https://cdn.example/x.png')).toBe(
      'https://cdn.example/x.png',
    );
  });
});

describe('media helpers', () => {
  it('optimizeStaticImagePath prefers webp for banners and covers', () => {
    expect(optimizeStaticImagePath('/banners/foo.png')).toBe('/banners/foo.webp');
    expect(optimizeStaticImagePath('/banners/foo.webp')).toBe('/banners/foo.webp');
    expect(optimizeStaticImagePath('/covers/x.jpg')).toBe('/covers/x.webp');
    expect(optimizeStaticImagePath('/covers/x.png')).toBe('/covers/x.webp');
  });

  it('jpegFallbackPath maps banner webp to jpg', () => {
    expect(jpegFallbackPath('/banners/a.webp')).toBe('/banners/a.jpg');
    expect(jpegFallbackPath('/covers/a.webp')).toBe('');
  });

  it('bannerSrcSet adds an 800w mobile candidate', () => {
    expect(bannerSrcSet('/banners/gta-6.webp')).toBe(
      '/banners/gta-6-800.webp 800w, /banners/gta-6.webp 1120w',
    );
  });

  it('resolveMediaUrl keeps absolute http(s) and rewrites static host paths', () => {
    expect(resolveMediaUrl('https://coremega.ir/banners/x.png')).toBe(
      '/banners/x.webp',
    );
    expect(resolveMediaUrl('/media/covers/a.webp')).toContain('/media/covers/a.webp');
  });
});
