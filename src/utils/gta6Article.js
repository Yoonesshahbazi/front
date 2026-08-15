/** Inline GTA VI collage between «خلاصهٔ ماجرا» and the FAQ on the campaign post. */

export const GTA6_CAMPAIGN_SLUG = 'gheymat-account-gta-6';

export const GTA6_COLLAGE_FIGURE = `
<figure class="blog-inline-art">
  <picture>
    <source type="image/webp" srcset="/blog-media/gta6-collage.webp" />
    <img src="/blog-media/gta6-collage.jpg" width="1024" height="576" alt="آرتورک Grand Theft Auto VI" loading="lazy" />
  </picture>
</figure>
`.trim();

export function insertGta6InlineArt(html) {
  const src = String(html || '');
  if (!src || src.includes('gta6-collage')) return src;
  const marker = /(<section\b[^>]*class=["'][^"']*blog-faq[^"']*["'][^>]*>)/i;
  if (!marker.test(src)) return src;
  return src.replace(marker, `${GTA6_COLLAGE_FIGURE}\n$1`);
}
