import { describe, expect, it } from 'vitest';
import { shortBlogTitle } from './blogTitle';
import {
  extractGameLinksFromHtml,
  isOriginalBlogSource,
} from './blogGameLinks';
import { deliveryLabel } from './delivery';
import { sanitizeHtml } from './sanitizeHtml';

describe('blogTitle', () => {
  it('shortens long titles with ellipsis', () => {
    expect(shortBlogTitle('کوتاه')).toBe('کوتاه');
    expect(shortBlogTitle('الف '.repeat(40), 20)).toMatch(/…$/);
  });
});

describe('blogGameLinks', () => {
  it('extracts game links with labels', () => {
    const html =
      '<a href="https://coremega.ir/game/ps-fc-25">FC 25</a> <a href="/game/ps-halo">Halo</a>';
    const links = extractGameLinksFromHtml(html, { limit: 4 });
    expect(links).toEqual(
      expect.arrayContaining([
        { id: 'ps-fc-25', label: 'FC 25', to: '/game/ps-fc-25' },
        { id: 'ps-halo', label: 'Halo', to: '/game/ps-halo' },
      ]),
    );
  });

  it('detects original blog sources', () => {
    expect(isOriginalBlogSource('https://coremega.ir/original/x')).toBe(true);
    expect(isOriginalBlogSource('https://zoomg.ir/a')).toBe(false);
  });
});

describe('deliveryLabel', () => {
  it('formats days and prefers ready label', () => {
    expect(deliveryLabel(2)).toMatch(/تحویل/);
    expect(deliveryLabel({ deliveryLabel: 'تحویل فوری' })).toBe('تحویل فوری');
    expect(deliveryLabel(0)).toBe('');
  });
});

describe('sanitizeHtml', () => {
  it('strips script tags', () => {
    const out = sanitizeHtml('<p>ok</p><script>alert(1)</script>');
    expect(out).toContain('<p>ok</p>');
    expect(out).not.toContain('script');
  });
});
