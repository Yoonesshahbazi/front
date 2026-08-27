import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import MediaImage from './MediaImage';

describe('MediaImage', () => {
  it('serves banner webp via picture with responsive srcset and jpeg fallback', () => {
    const { container } = render(
      <MediaImage
        src="/banners/campaign-cm-channel.webp"
        alt="بنر"
        priority
      />,
    );
    const source = container.querySelector('source');
    const img = container.querySelector('img');
    expect(container.querySelector('picture')).not.toBeNull();
    expect(source).toHaveAttribute(
      'srcset',
      '/banners/campaign-cm-channel-800.webp 800w, /banners/campaign-cm-channel.webp 1120w',
    );
    expect(img).toHaveAttribute('src', '/banners/campaign-cm-channel.jpg');
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img).toHaveAttribute('fetchpriority', 'high');
  });

  it('does not mark non-LCP images fetchpriority=low', () => {
    const { container } = render(
      <MediaImage src="/banners/campaign-cm-channel.webp" alt="بنر" />,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).not.toHaveAttribute('fetchpriority', 'low');
  });

  it('rewrites legacy cover png/jpg paths to webp', () => {
    const { container } = render(
      <MediaImage src="/covers/ps-halo-campaign-evolved.png" alt="Halo" />,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/covers/ps-halo-campaign-evolved.webp');
    expect(img).toHaveAttribute('loading', 'lazy');
  });

  it('serves media covers with a 400w srcset candidate', () => {
    const { container } = render(
      <MediaImage
        src="/media/covers/ps-doom-eternal-fe1bd5b40a.webp"
        alt="DOOM Eternal"
      />,
    );
    const img = container.querySelector('img');
    expect(img.getAttribute('srcset')).toContain(
      'ps-doom-eternal-fe1bd5b40a-400.webp 400w',
    );
    expect(img.getAttribute('srcset')).toContain(
      'ps-doom-eternal-fe1bd5b40a.webp 600w',
    );
  });

  it('falls back from missing cover webp to jpg', () => {
    const { container } = render(
      <MediaImage src="/covers/ps-marvels-wolverine.jpg" alt="Wolverine" />,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/covers/ps-marvels-wolverine.webp');
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', '/covers/ps-marvels-wolverine.jpg');
  });
});
