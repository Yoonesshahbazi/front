const YOUTUBE_IFRAME =
  /<iframe\b[^>]*\bsrc=["']https:\/\/www\.youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]+)["'][^>]*>\s*<\/iframe>/gi;

/** Turn an official trailer iframe into a placeholder React can mount safely. */
export function deferYoutubeEmbeds(html) {
  return String(html || '').replace(YOUTUBE_IFRAME, (tag, id) => {
    const title = tag.match(/\btitle=["']([^"']*)["']/i)?.[1] || 'ویدیو';
    return `<div class="blog-video-slot" data-youtube-id="${id}" data-video-title="${title}"></div>`;
  });
}

/** Path key so absolute, relative, and 400px siblings count as one image. */
export function blogImageKey(src) {
  let path = String(src || '').trim();
  if (!path) return '';
  try {
    if (/^https?:/i.test(path)) path = new URL(path).pathname;
  } catch {
    /* keep the raw path */
  }
  path = path.split('?')[0].split('#')[0];
  path = path.replace(/-(?:400|800)(?=\.[a-z0-9]+$)/i, '');
  return decodeURIComponent(path).replace(/\/+$/, '').toLowerCase();
}

/**
 * The article header already shows the cover. Drop that same photo when it
 * is the first image in the body, including its caption.
 */
export function omitLeadingCoverDuplicate(html, coverSrc) {
  const source = String(html || '');
  const cover = blogImageKey(coverSrc);
  if (!source || !cover) return source;

  const img = source.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/i);
  if (!img || blogImageKey(img[1]) !== cover) return source;

  const imgAt = img.index ?? 0;
  const before = source.slice(0, imgAt);
  const figureStart = before.lastIndexOf('<figure');
  const figureClosed = before.lastIndexOf('</figure>');
  if (figureStart > figureClosed) {
    const figureEnd = source.indexOf('</figure>', imgAt);
    if (figureEnd !== -1) {
      return `${source.slice(0, figureStart)}${source.slice(figureEnd + '</figure>'.length)}`;
    }
  }
  return `${source.slice(0, imgAt)}${source.slice(imgAt + img[0].length)}`;
}
