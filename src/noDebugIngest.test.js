import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir, acc = []) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'node_modules' || ent.name === 'dist') continue;
    const p = join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (/\.(js|jsx|mjs|css)$/.test(ent.name) && !/\.test\./.test(ent.name))
      acc.push(p);
  }
  return acc;
}

describe('production source', () => {
  it('does not POST debug ingest to 127.0.0.1:7640', () => {
    const files = walk(join(process.cwd(), 'src'));
    const hits = files.filter((f) =>
      readFileSync(f, 'utf8').includes('127.0.0.1:7640'),
    );
    expect(hits).toEqual([]);
  });
});
