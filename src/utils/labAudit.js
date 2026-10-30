/** PageSpeed / Lighthouse / GTmetrix / headless lab runs. */
const LAB_AUDIT_UA =
  /Chrome-Lighthouse|Lighthouse|PageSpeed Insights|PTST\/|HeadlessChrome/i;

export function isLabAuditBrowser(
  userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '',
  webdriver = typeof navigator !== 'undefined' ? Boolean(navigator.webdriver) : false,
) {
  if (webdriver) return true;
  return LAB_AUDIT_UA.test(String(userAgent || ''));
}
