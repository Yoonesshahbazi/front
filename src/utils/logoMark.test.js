import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('logo-mark.svg', () => {
  const svg = readFileSync(resolve(process.cwd(), 'public/logo-mark.svg'), 'utf8');

  it('exposes layered handles for wave motion (orb + two black cuts)', () => {
    expect(svg).toContain('id="orb"');
    expect(svg).toContain('id="wave-a"');
    expect(svg).toContain('id="wave-b"');
    expect(svg).toContain('id="waves"');
    expect(svg).toContain('cm-orb-grad');
  });
});
