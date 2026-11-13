import { Helmet } from 'react-helmet-async';

export const SITE_ORIGIN = 'https://coremega.ir';
const DEFAULT_TITLE =
  'Coremega | شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی';
const DEFAULT_DESC =
  'Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید.';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/icon-512.png`;

/** Make relative media paths absolute for OG crawlers. */
export function absoluteAssetUrl(url) {
  if (!url) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  return `${SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

/**
 * Per-page title / description / OG / canonical for SPA.
 */
export default function Seo({
  title,
  description = DEFAULT_DESC,
  path = '/',
  /** When set, overrides path for <link rel="canonical"> / og:url (e.g. guide → game hub). */
  canonicalPath,
  image = DEFAULT_IMAGE,
  noindex = false,
  ogType = 'website',
  preloadImage,
  preloadSrcSet,
  preloadSizes,
  /** Origins to <link rel="preconnect"> — keep homepage-only to avoid unused hints. */
  preconnect = [],
}) {
  const fullTitle = title
    ? title.includes('Coremega')
      ? title
      : `${title} | Coremega`
    : DEFAULT_TITLE;
  const canon = canonicalPath || path;
  const url = `${SITE_ORIGIN}${canon.startsWith('/') ? canon : `/${canon}`}`;
  const ogImage = absoluteAssetUrl(image);
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';
  const preload = preloadImage
    ? absoluteAssetUrl(preloadImage)
    : '';
  const preconnectOrigins = Array.isArray(preconnect) ? preconnect : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={url} />
      {preconnectOrigins.map((origin) => (
        <link key={origin} rel="preconnect" href={origin} crossOrigin="" />
      ))}
      {preload ? (
        <link
          rel="preload"
          as="image"
          href={preload}
          imageSrcSet={preloadSrcSet || undefined}
          imageSizes={preloadSrcSet ? preloadSizes || undefined : undefined}
          type={preload.endsWith('.webp') ? 'image/webp' : undefined}
          fetchPriority="high"
        />
      ) : null}
      <meta property="og:type" content={ogType || 'website'} />
      <meta property="og:locale" content="fa_IR" />
      <meta property="og:site_name" content="Coremega" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
