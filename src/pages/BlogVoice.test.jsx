/** @vitest-environment node */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const postSrc = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'BlogPost.jsx'),
  'utf8',
);
const listSrc = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'Blog.jsx'),
  'utf8',
);

describe('blog voice surfaces', () => {
  it('plays uploaded voice on the post and marks the list card', () => {
    expect(postSrc).toContain('post.voiceUrl');
    expect(postSrc).toContain('data-testid="blog-voice"');
    expect(postSrc).toContain('<audio');
    expect(postSrc).toContain('resolveMediaUrl(post.voiceUrl)');
    expect(listSrc).toContain('blog-voice-chip');
    expect(listSrc).toContain('وویس');
  });
});
