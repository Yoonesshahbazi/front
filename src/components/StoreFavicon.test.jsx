import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import StoreFavicon from './StoreFavicon';

describe('StoreFavicon', () => {
  it('serves the tiny webp store mark by default', () => {
    const { container } = render(
      <StoreFavicon src="/stores/hajigame.png" width={20} height={20} />,
    );
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', '/stores/hajigame.webp');
    expect(img).toHaveAttribute('width', '20');
  });

  it('falls back to png when webp is missing', () => {
    const { container } = render(<StoreFavicon src="/stores/hajigame.png" />);
    const img = container.querySelector('img');
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', '/stores/hajigame.png');
  });
});
