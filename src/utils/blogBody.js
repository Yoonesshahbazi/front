const YOUTUBE_IFRAME =
  /<iframe\b[^>]*\bsrc=["']https:\/\/www\.youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]+)["'][^>]*>\s*<\/iframe>/gi;

const LOCAL_POSTER = /^\/blog-media\/[a-z0-9-]+\.webp$/i;

function attr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

/** Turn an official trailer iframe into a local poster. The player mounts on click. */
export function deferYoutubeEmbeds(html) {
  return String(html || '').replace(YOUTUBE_IFRAME, (tag, id) => {
    const title = attr(tag.match(/\btitle=["']([^"']*)["']/i)?.[1] || 'ویدیو');
    const poster = tag.match(/\bdata-poster=["']([^"']+)["']/i)?.[1] || '';
    if (LOCAL_POSTER.test(poster)) {
      return (
        `<button type="button" class="blog-video-poster" data-youtube-id="${id}" aria-label="${title}">` +
        `<img src="${poster}" alt="" width="1280" height="720" decoding="async" />` +
        `<span class="blog-video-play" aria-hidden="true"></span>` +
        `</button>`
      );
    }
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
