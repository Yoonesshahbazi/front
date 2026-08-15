import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GuideQuickLinks from './GuideQuickLinks';

describe('GuideQuickLinks', () => {
  it('puts PS5 and FIFA in separate cards with icons, and keeps the legal-account link', () => {
    const { container } = render(
      <MemoryRouter>
        <GuideQuickLinks />
      </MemoryRouter>,
    );

    const ps5 = screen.getByRole('link', { name: 'خرید اکانت PS5' });
    const fifa = screen.getByRole('link', { name: 'فیفا ۲۷' });
    const legal = screen.getByRole('link', { name: 'اکانت قانونی چیست؟' });

    expect(ps5).toHaveAttribute('href', '/guides/kharid-account-ps5');
    expect(fifa).toHaveAttribute('href', '/guides/fc-27');
    expect(legal).toHaveAttribute('href', '/guides/legal-ps-accounts');

    expect(ps5).toHaveClass('guide-quick-card');
    expect(fifa).toHaveClass('guide-quick-card');
    expect(legal).toHaveClass('guide-quick-text');
    expect(ps5.querySelector('.guide-quick-icon svg')).toBeTruthy();
    expect(fifa.querySelector('.guide-quick-icon svg')).toBeTruthy();
    expect(container.querySelectorAll('.guide-quick-card')).toHaveLength(2);
  });
});
