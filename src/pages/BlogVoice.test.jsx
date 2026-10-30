/** @vitest-environment node */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { splitVoiceUrls, voiceTrackTitle } from '../utils/blogVoice';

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
    expect(postSrc).toContain('splitVoiceUrls');
    expect(postSrc).toContain('voiceTrackTitle');
    expect(postSrc).toContain('blog-voice-track-name');
    expect(postSrc).toContain('resolveMediaUrl(src)');
    expect(listSrc).toContain('blog-voice-chip');
    expect(listSrc).toContain('وویس');
  });

  it('splits zip-extracted voice paths for multiple players', () => {
    expect(splitVoiceUrls('/media/voice/a.mp3\n/media/voice/b.m4a')).toEqual([
      '/media/voice/a.mp3',
      '/media/voice/b.m4a',
    ]);
  });

  it('reads a song title from the stored voice filename', () => {
    expect(
      voiceTrackTitle('/media/voice/Love-Is-A-Long-Road-a1b2c3d4e5.mp3'),
    ).toBe('Love Is A Long Road');
    expect(voiceTrackTitle('/media/voice/note.mp3')).toBe('note');
    expect(voiceTrackTitle('')).toBe('وویس');
  });
});
