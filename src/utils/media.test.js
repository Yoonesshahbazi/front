import { describe, expect, it } from 'vitest';
import {
  absoluteAssetUrl,
  SITE_ORIGIN,
} from '../components/Seo';
import {
  bannerSrcSet,
  blogCardCoverUrl,
  guessGameCoverPath,
  jpegFallbackPath,
  optimizeStaticImagePath,
  resolveMediaUrl,
  storePngFallback,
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
  it('optimizeStaticImagePath prefers webp for banners, covers, and stores', () => {
    expect(optimizeStaticImagePath('/banners/foo.png')).toBe('/banners/foo.webp');
    expect(optimizeStaticImagePath('/banners/foo.webp')).toBe('/banners/foo.webp');
    expect(optimizeStaticImagePath('/covers/x.jpg')).toBe('/covers/x.webp');
    expect(optimizeStaticImagePath('/covers/x.png')).toBe('/covers/x.webp');
    expect(optimizeStaticImagePath('/stores/hajigame.png')).toBe(
      '/stores/hajigame.webp',
    );
  });

  it('guessGameCoverPath maps game ids to static webp covers', () => {
    expect(guessGameCoverPath('ps-astro')).toBe('/covers/ps-astro.webp');
    expect(guessGameCoverPath('../evil')).toBe('');
  });

  it('rewrites the FC 25 stand-in cover to the FC 27 v2 file', () => {
    expect(optimizeStaticImagePath('/covers/ps-ea-fc-27.jpg')).toBe(
      '/covers/ps-ea-fc-27-v2.webp',
    );
    expect(optimizeStaticImagePath('/covers/ps-ea-fc-27.webp')).toBe(
      '/covers/ps-ea-fc-27-v2.webp',
    );
    expect(guessGameCoverPath('ps-ea-fc-27')).toBe('/covers/ps-ea-fc-27-v2.webp');
    expect(resolveMediaUrl('/covers/ps-ea-fc-27.jpg')).toBe(
      '/covers/ps-ea-fc-27-v2.webp',
    );
  });

  it('storePngFallback maps store webp back to png', () => {
    expect(storePngFallback('/stores/hajigame.webp')).toBe('/stores/hajigame.png');
    expect(storePngFallback('/covers/x.webp')).toBe('');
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

  it('blogCardCoverUrl points list tiles at *-800.webp siblings', () => {
    expect(
      blogCardCoverUrl(
        'https://coremega.ir/media/blog/cover-d553bb739d-2cd8450b97.webp',
      ),
    ).toBe(
      'https://coremega.ir/media/blog/cover-d553bb739d-2cd8450b97-800.webp',
    );
    expect(blogCardCoverUrl('/media/covers/ps-foo.webp')).toBe(
      '/media/covers/ps-foo.webp',
    );
    expect(
      blogCardCoverUrl('/media/blog/cover-abc-800.webp'),
    ).toBe('/media/blog/cover-abc-800.webp');
  });

  it('resolveMediaUrl keeps absolute http(s) and rewrites static host paths', () => {
    expect(resolveMediaUrl('https://coremega.ir/banners/x.png')).toBe(
      '/banners/x.webp',
    );
    expect(resolveMediaUrl('/media/covers/a.webp')).toContain('/media/covers/a.webp');
  });

  it('resolveMediaUrl proxies Arvan S3 covers through same-origin /media', () => {
    expect(
      resolveMediaUrl(
        'https://coremega-media-staging.s3.ir-thr-at1.arvanstorage.ir/media/covers/ps-foo.webp',
      ),
    ).toBe('/media/covers/ps-foo.webp');
  });
});
