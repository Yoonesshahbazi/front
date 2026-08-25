import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import KharidAccountPs5 from './KharidAccountPs5';

const vercel = JSON.parse(
  readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), '../../../vercel.json'),
    'utf8',
  ),
);

vi.mock('../../components/Seo', () => ({ default: () => null }));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));

describe('KharidAccountPs5 landing', () => {
  it('targets خرید اکانت PS5 with comparison CTAs and catalog links', () => {
    render(
      <MemoryRouter>
        <KharidAccountPs5 />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'خرید اکانت PS5' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'خرید اکانت قانونی PS5 یعنی چه؟',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'مقایسه قیمت بازی‌های PS5' }),
    ).toHaveAttribute('href', '/games');
    expect(
      screen.getAllByRole('link', { name: 'ظرفیت ۱، ۲ و ۳' })[0],
    ).toHaveAttribute('href', '/guides/ps-account-capacities');
    expect(screen.getByText('Coremega اکانت PS5 می‌فروشد؟')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Grand Theft Auto VI / جی‌تی‌ای ۶' }),
    ).toHaveAttribute('href', '/game/ps-gta6');
    expect(
      screen.getByRole('link', { name: 'راهنمای جی‌تی‌ای ۶' }),
    ).toHaveAttribute('href', '/guides/gta-6');
  });

  it('301s short aliases to the canonical PS5 landing so crawlers skip homepage HTML', () => {
    const aliases = ['/guides/ps5', '/guides/ps5/', '/kharid-account-ps5', '/kharid-account-ps5/'];
    for (const source of aliases) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/guides/kharid-account-ps5',
        permanent: true,
      });
    }
  });
});
