import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Gta6Guide from './Gta6Guide';

vi.mock('../../components/Seo', () => ({ default: () => null }));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));

describe('Gta6Guide landing', () => {
  it('covers Persian and English GTA 6 intents with price CTA', () => {
    render(
      <MemoryRouter>
        <Gta6Guide />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /جی‌تی‌ای ۶.*GTA 6.*GTA VI/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'قیمت اکانت GTA 6' })).toHaveAttribute(
      'href',
      '/game/ps-gta6',
    );
    expect(screen.getAllByText(/GTA 6/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GTA VI/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'خواندن خبر' }),
    ).toHaveAttribute('href', '/blog/khabar-gta-6-merkhasi-artesh-amerika');
  });
});
