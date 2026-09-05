import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');

describe('FC 27 SEO hub = game price table', () => {
  it('keeps only the canonical FC 27 game URL in sitemap (no edition aliases)', () => {
    const sitemapGen = readFileSync(join(root, 'scripts/generate-sitemap.mjs'), 'utf8');
    const sitemapXml = readFileSync(join(root, 'public/sitemap.xml'), 'utf8');

    expect(sitemapGen).toMatch(/isFc27GameId\(id\) && id !== FC27_CANONICAL_GAME_ID/);
    expect(sitemapXml).toContain('https://coremega.ir/game/ps-ea-fc-27');
    expect(sitemapXml).toContain('https://coremega.ir/guides/fc-27');

    for (const alias of [
      'ps-fc27-standard-edition',
      'ps-fc27-ultimate-edition',
      'ps-ea-fc-27-standard-edition',
      'ps-ea-fc-27-ultimate-edition',
      'ps-ea-sports-fc-27-ultimate-edition',
      'ps-ea-sports-fc-27-ultimate-plus-edition',
      'ps-fc-27',
    ]) {
      expect(sitemapXml).not.toContain(`https://coremega.ir/game/${alias}`);
    }

    const hubCount = (sitemapXml.match(/https:\/\/coremega\.ir\/game\/ps-ea-fc-27/g) || [])
      .length;
    expect(hubCount).toBe(1);
  });

  it('gives the game hub higher sitemap priority than the guide', () => {
    const sitemapGen = readFileSync(join(root, 'scripts/generate-sitemap.mjs'), 'utf8');
    expect(sitemapGen).toMatch(
      /path: '\/game\/ps-ea-fc-27'[\s\S]*?priority: '0\.98'/,
    );
    expect(sitemapGen).toMatch(
      /path: '\/guides\/fc-27'[\s\S]*?priority: '0\.7'/,
    );
  });
});
