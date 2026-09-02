import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Fc27Guide from './Fc27Guide';

vi.mock('../../components/Seo', () => ({
  default: ({ title, description }) => (
    <div data-testid="seo" data-title={title} data-description={description} />
  ),
}));
vi.mock('../../components/JsonLd', () => ({ default: () => null }));

const vercel = JSON.parse(
  readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), '../../../vercel.json'),
    'utf8',
  ),
);

describe('Fc27Guide landing', () => {
  it('targets فیفا / FC 27 / FIFA 27 with price and guide CTAs', () => {
    render(
      <MemoryRouter>
        <Fc27Guide />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'فیفا ۲۷ (FC 27 / FIFA 27)' }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'قیمت اکانت فیفا ۲۷' })[0],
    ).toHaveAttribute('href', '/game/ps-ea-fc-27');
    expect(screen.getByRole('link', { name: 'راهنمای خرید FC 27' })).toHaveAttribute(
      'href',
      '/blog/gheymat-account-fc-27',
    );
    expect(screen.getByText('فیفا ۲۷ همان FC 27 است؟')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'فیفا ۲۵ و ۲۶ همان فیفا ۲۷ نیستند',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'فیفا ۲۷ کی می‌آید؟' })).toBeInTheDocument();
    expect(screen.getByText(/۲۵ سپتامبر ۲۰۲۶/)).toBeInTheDocument();
    expect(screen.getAllByText(/FIFA 27/).length).toBeGreaterThan(0);
  });

  it('uses purchase-intent title and description for CTR', () => {
    render(
      <MemoryRouter>
        <Fc27Guide />
      </MemoryRouter>,
    );
    const seo = screen.getByTestId('seo');
    expect(seo).toHaveAttribute(
      'data-title',
      'خرید فیفا ۲۷ | قیمت اکانت قانونی FC 27',
    );
    expect(seo).toHaveAttribute(
      'data-description',
      'قیمت اکانت قانونی فیفا ۲۷ (FC 27) را بین فروشگاه‌های واقعی مقایسه کنید؛ ظرفیت و ادیشن را ببینید، بعد مستقیم به صفحهٔ خرید بروید.',
    );
  });

  it('301s stale FC 25 stand-in cover files to the FC 27 v2 asset', () => {
    for (const source of ['/covers/ps-ea-fc-27.jpg', '/covers/ps-ea-fc-27.webp']) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/covers/ps-ea-fc-27-v2.webp',
        permanent: true,
      });
    }
  });

  it('301s FIFA aliases to the canonical FC 27 landing', () => {
    const aliases = [
      '/guides/fifa',
      '/guides/fifa-27',
      '/guides/fc27',
      '/fifa',
      '/fifa-27',
      '/fc27',
    ];
    for (const source of aliases) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/guides/fc-27',
        permanent: true,
      });
    }
  });

  it('301s FC27 edition catalog slugs onto the SEO hub game', () => {
    for (const source of [
      '/game/ps-fc27-standard-edition',
      '/game/ps-fc27-standard-edition/',
      '/game/ps-fc27-ultimate-edition',
      '/game/ps-ea-fc-27-ultimate-edition',
      '/game/ps-ea-fc-27-standard-edition',
    ]) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/game/ps-ea-fc-27',
        permanent: true,
      });
    }
  });
});
