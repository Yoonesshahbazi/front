import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import BlogCover from './BlogCover';

describe('BlogCover', () => {
  it('uses card dimensions and prefers *-800.webp for blog media', () => {
    const { container } = render(
      <BlogCover
        src="https://coremega.ir/media/blog/cover-abc.webp"
        variant="card"
      />,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute(
      'src',
      'https://coremega.ir/media/blog/cover-abc-800.webp',
    );
    expect(img).toHaveAttribute('width', '400');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img.getAttribute('fetchpriority')).toBeNull();
    expect(img.getAttribute('sizes')).toContain('50vw');
  });

  it('marks the first guide tile as LCP-friendly when priority', () => {
    const { container } = render(
      <BlogCover
        src="/media/covers/ps-call-of-duty-black-ops-7.webp"
        variant="guide"
        priority
      />,
    );
    const img = container.querySelector('img');
    expect(img.getAttribute('src')).toContain(
      '/media/covers/ps-call-of-duty-black-ops-7-400.webp',
    );
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('fetchpriority', 'high');
    expect(img.getAttribute('srcset')).toContain('-400.webp 400w');
  });

  it('serves the FC 27 guide tile from the 400w WebP only (no full cover in srcset)', () => {
    const { container } = render(
      <BlogCover src="/covers/ps-ea-fc-27-v2.webp" variant="guide" priority />,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/covers/ps-ea-fc-27-v2-400.webp');
    expect(img.getAttribute('srcset')).toBe(
      '/covers/ps-ea-fc-27-v2-400.webp 400w',
    );
    expect(img.getAttribute('srcset')).not.toContain('900w');
  });

  it('falls back from missing card variant to full cover, then logo', () => {
    const { container } = render(
      <BlogCover src="/media/blog/cover-missing.webp" variant="card" />,
    );
    const img = container.querySelector('img');
    expect(img.getAttribute('src')).toContain('/media/blog/cover-missing-800.webp');
    fireEvent.error(img);
    expect(img.getAttribute('src')).toContain('/media/blog/cover-missing.webp');
    expect(img.getAttribute('src')).not.toContain('-800.webp');
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', '/logo.webp?v=5');
    expect(img.className).toContain('blog-cover-fallback');
  });
});
