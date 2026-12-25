import { CONTACT_EMAIL, CONTACT_PHONE_TEL, SUPPORT_TELEGRAM_URL, TELEGRAM_URL } from '../constants/social.js';
import {
  SEO_NEWS_ORIGINAL_SLUGS,
  hasWeakBlogSlug,
} from './blogIndexability.js';
import { storeHubSeoDesc, storeHubSeoTitle } from './pageSeo.js';

const SITE = 'https://coremega.ir';

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Coremega',
    url: SITE,
    logo: `${SITE}/icon-512.png`,
    description:
      'شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی',
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_TEL.replace('tel:', ''),
    sameAs: [TELEGRAM_URL, SUPPORT_TELEGRAM_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_PHONE_TEL.replace('tel:', ''),
      email: CONTACT_EMAIL,
      contactType: 'customer support',
      availableLanguage: 'fa',
      url: `${SITE}/support`,
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Saturday',
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
        ],
        opens: '09:00',
        closes: '21:00',
      },
    },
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
  const pageUrl = `${SITE}/game/${game.id}`;
  const about = {
    '@type': 'VideoGame',
    name,
    sku: String(game.id),
  };
  if (storeKind === 'physical') {
    about.gamePlatform = 'PlayStation / Xbox (in-person stores)';
  }
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    name: `قیمت اکانت قانونی ${name}`,
    description: (game.description || `مقایسه قیمت اکانت قانونی ${name}`).slice(
      0,
      300,
    ),
    url: pageUrl,
    isPartOf: { '@type': 'WebSite', name: 'Coremega', url: SITE },
    about,
  };
  if (game.cover || game.banner) {
    const image = [game.cover || game.banner].filter(Boolean);
    data.image = image;
    about.image = image;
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
  const slug = String(post.slug || '');
  const isNews =
    SEO_NEWS_ORIGINAL_SLUGS.has(slug) ||
    (!hasWeakBlogSlug(slug) && /^(خبر-|khabar-)/.test(slug));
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
    name: storeHubSeoTitle(name, { storeId: store.id }),
    description: storeHubSeoDesc(name, { storeId: store.id }),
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
