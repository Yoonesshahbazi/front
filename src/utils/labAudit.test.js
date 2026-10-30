import { describe, expect, it } from 'vitest';
import { isLabAuditBrowser } from './labAudit';

describe('isLabAuditBrowser', () => {
  it('detects Lighthouse / PSI / GTmetrix / headless agents', () => {
    expect(isLabAuditBrowser('Mozilla/5.0 Chrome-Lighthouse', false)).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 Lighthouse', false)).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 (compatible; PageSpeed Insights)', false)).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 PTST/1.0', false)).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 HeadlessChrome/120', false)).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 (Macintosh) Chrome/120.0.0.0', false)).toBe(false);
  });

  it('treats navigator.webdriver as a lab run', () => {
    expect(isLabAuditBrowser('Mozilla/5.0 Chrome/120.0.0.0', true)).toBe(true);
    expect(isLabAuditBrowser('Mozilla/5.0 Chrome/120.0.0.0', false)).toBe(false);
  });
});
