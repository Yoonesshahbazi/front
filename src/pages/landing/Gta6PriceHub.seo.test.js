import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  gameDetailSeoTitle,
  gta6LegalPathSeoDesc,
} from '../../utils/pageSeo.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');

describe('GTA 6 price SERP = game hub', () => {
  it('uses buy/price title on the legal table URL', () => {
    expect(gameDetailSeoTitle({ id: 'ps-gta6', seoTitle: 'x' })).toBe(
      'قیمت اکانت جی تی ای ۶ | خرید اکانت قانونی GTA 6',
    );
    expect(gta6LegalPathSeoDesc()).toMatch(/قیمت اکانت جی تی ای ۶/);
  });

  it('keeps game hub above landing in sitemap priority', () => {
    const sitemapGen = readFileSync(join(root, 'scripts/generate-sitemap.mjs'), 'utf8');
    expect(sitemapGen).toMatch(
      /path: '\/game\/ps-gta6'[\s\S]*?priority: '0\.98'/,
    );
    expect(sitemapGen).toMatch(
      /path: '\/landing\/gta6'[\s\S]*?priority: '0\.85'/,
    );
  });

  it('prerender landing title drops competing قیمت phrasing', () => {
    const prerender = readFileSync(join(root, 'scripts/prerender-meta.mjs'), 'utf8');
    const start = prerender.indexOf("path: '/landing/gta6'");
    const end = prerender.indexOf("path: '/blog/khabar-gta-6-gameplay-netflix'");
    const block = prerender.slice(start, end);
    expect(block).toContain(
      'انتشار جی‌تی‌ای ۶ | نقد و بررسی و پیش‌فروش GTA 6 | Coremega',
    );
    expect(block).not.toContain('پیش‌فروش و قیمت GTA 6');
  });
});
