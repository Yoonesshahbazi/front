import { SEO_NEWS_ORIGINAL_SLUGS } from './blogIndexability.js';

const SITE = 'https://coremega.ir';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Coremega',
    url: SITE,
    logo: `${SITE}/icon-512.png`,
    description:
      'مقایسه‌گر قیمت اکانت قانونی پلی‌استیشن و ایکس‌باکس بین فروشگاه‌های واقعی',
    sameAs: [],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Coremega',
    url: SITE,
    inLanguage: 'fa-IR',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : `${SITE}${it.url}`,
    })),
  };
}

export function gameProductJsonLd(game, { storeKind = 'online' } = {}) {
  if (!game?.id) return null;
  const name = game.titleFa || game.title || game.id;
  const offers = (game.offers || []).filter(
    (o) => o && o.inStock !== false && Number(o.price) > 0,
  );
  const best = game.bestOffer;
  const prices = offers.map((o) => Number(o.price)).filter((n) => n > 0);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: (game.description || `مقایسه قیمت اکانت قانونی ${name}`).slice(
      0,
      300,
    ),
    sku: String(game.id),
    url: `${SITE}/game/${game.id}`,
    category: storeKind === 'physical' ? 'Physical stores' : 'Online stores',
  };
  if (game.cover || game.banner) {
    data.image = [game.cover || game.banner].filter(Boolean);
  }
  if (prices.length >= 2) {
    data.offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'IRR',
      lowPrice: String(Math.round(Math.min(...prices))),
      highPrice: String(Math.round(Math.max(...prices))),
      offerCount: String(prices.length),
      availability: 'https://schema.org/InStock',
      url: `${SITE}/game/${game.id}`,
    };
  } else {
    const price = best?.price ?? best?.finalPrice ?? prices[0];
    if (price != null && Number(price) > 0) {
      data.offers = {
        '@type': 'Offer',
        priceCurrency: 'IRR',
        price: String(Math.round(Number(price))),
        availability: 'https://schema.org/InStock',
        url: `${SITE}/game/${game.id}`,
      };
    }
  }
  return data;
}

export function articleJsonLd(post) {
  if (!post?.slug) return null;
  const original = String(post.sourceUrl || '').startsWith(
    'https://coremega.ir/original/',
  );
  const authorName = original
    ? 'تیم محتوای کورمگا'
    : post.siteNameFa || post.siteName || 'Coremega';
  const isNews = SEO_NEWS_ORIGINAL_SLUGS.has(String(post.slug || ''));
  return {
    '@context': 'https://schema.org',
    '@type': isNews ? 'NewsArticle' : 'Article',
    inLanguage: 'fa-IR',
    headline: post.titleFa || post.title,
    description: (post.excerptFa || post.excerpt || '').slice(0, 200),
    datePublished: post.publishedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    image: post.coverImage || undefined,
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    author: {
      '@type': 'Organization',
      name: authorName,
      url: original ? `${SITE}/about` : undefined,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Coremega',
      logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` },
    },
  };
}

export function howToJsonLd({ name, description, path, steps } = {}) {
  if (!name || !steps?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description: description || undefined,
    inLanguage: 'fa-IR',
    url: path ? `${SITE}${path}` : undefined,
    step: steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
      url: step.url
        ? step.url.startsWith('http')
          ? step.url
          : `${SITE}${step.url}`
        : undefined,
    })),
  };
}

export function faqJsonLd(qaList) {
  if (!qaList?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qaList.map((q) => ({
      '@type': 'Question',
      name: q.q,
      acceptedAnswer: { '@type': 'Answer', text: q.a },
    })),
  };
}

/** Store hub page — CollectionPage pointing at Coremega comparison, not the merchant site. */
export function storeHubJsonLd(store) {
  if (!store?.id) return null;
  const name = store.nameFa || store.name || store.id;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `فروشگاه ${name} در کورمگا`,
    description: `لیست بازی و موجودی اکانت قانونی از ${name} در کورمگا`,
    url: `${SITE}/store/${store.id}`,
    isPartOf: { '@type': 'WebSite', name: 'Coremega', url: SITE },
  };
  if (store.logo) {
    data.image = store.logo.startsWith('http')
      ? store.logo
      : `${SITE}${store.logo.startsWith('/') ? '' : '/'}${store.logo}`;
  }
  return data;
}
