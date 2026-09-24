import DOMPurify from 'dompurify';

/** Sanitize CMS/API HTML before dangerouslySetInnerHTML. */
export function sanitizeHtml(html) {
  return DOMPurify.sanitize(String(html ?? ''), {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target'],
  });
}
