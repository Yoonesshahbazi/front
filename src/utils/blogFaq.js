/**
 * Extract FAQ Q/A pairs from SEO pillar HTML (`details.blog-faq-item`).
 * @param {string} html
 * @returns {{ q: string, a: string }[]}
 */
export function extractBlogFaq(html) {
  const src = String(html || '');
  if (!src.includes('blog-faq')) return [];
  const out = [];
  const itemRe =
    /<details\b[^>]*class=["'][^"']*blog-faq-item[^"']*["'][^>]*>([\s\S]*?)<\/details>/gi;
  let m;
  while ((m = itemRe.exec(src))) {
    const block = m[1] || '';
    const qMatch = block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    const aMatch = block.match(
      /<div\b[^>]*class=["'][^"']*blog-faq-a[^"']*["'][^>]*>([\s\S]*?)<\/div>/i,
    );
    const q = stripTags(qMatch?.[1] || '').trim();
    const a = stripTags(aMatch?.[1] || '').trim();
    if (q && a) out.push({ q, a });
  }
  return out;
}

function stripTags(value) {
  return String(value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}
