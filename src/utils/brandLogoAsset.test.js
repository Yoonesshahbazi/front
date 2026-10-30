import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

function pngSize(file) {
  const buf = readFileSync(resolve(process.cwd(), file));
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

describe('brand logo asset', () => {
  it('uses the sphere+wordmark logo in front, Admin and Partner', () => {
    for (const f of [
      'public/logo.png',
      'src/assets/logo.png',
      '../Admin/public/logo.png',
      '../Partner/public/logo.png',
    ]) {
      expect(pngSize(f)).toEqual({ w: 796, h: 628 });
    }
  });

  it('keeps square app icons', () => {
    expect(pngSize('public/icon-512.png')).toEqual({ w: 512, h: 512 });
    expect(pngSize('public/favicon-48.png')).toEqual({ w: 48, h: 48 });
  });
});
