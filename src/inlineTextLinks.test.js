import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(process.cwd(), 'src/index.css'), 'utf8');

describe('inline text links', () => {
  it('uses a distinct blue for mid-sentence links, not the orange CTA accent', () => {
    expect(css).toMatch(/--link-inline:\s*#6ea8ff/);
    expect(css).toMatch(/p a:not\(\.btn-accent\)[\s\S]*color:\s*var\(--link-inline\)/);
    expect(css).toMatch(/\.zoomg-body a:not\(\.blog-cta-link\)/);
    expect(css).toMatch(/p \.link-accent/);
    expect(css).toMatch(
      /p a:not\(\.btn-accent\)[\s\S]*color:\s*var\(--link-inline\);\s*text-decoration:\s*none/,
    );
  });
});
