import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import MediaImage from './MediaImage';

describe('MediaImage', () => {
  it('falls back from webp to jpeg when the preferred source errors', () => {
    const { container } = render(
      <MediaImage src="/banners/campaign-cm-channel.webp" alt="بنر" />,
    );
    const img = container.querySelector('img');
    expect(container.querySelector('picture')).not.toBeNull();
    expect(img).toHaveAttribute('src', '/banners/campaign-cm-channel.jpg');

    fireEvent.error(img);
    expect(container.querySelector('picture')).toBeNull();
    expect(img).toHaveAttribute('src', '/banners/campaign-cm-channel.jpg');
  });
});
