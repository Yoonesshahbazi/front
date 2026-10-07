import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Fc27Guide from './Fc27Guide';

vi.mock('../../components/Seo', () => ({
  default: ({ title, description, canonicalPath }) => (
    <div
      data-testid="seo"
      data-title={title}
      data-description={description}
      data-canonical={canonicalPath || ''}
    />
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
    expect(
      screen.getByRole('link', { name: 'خبر ارلی‌اکسس و امتیاز فیفا ۲۷' }),
    ).toHaveAttribute('href', '/blog/خبر-fc-27-ارلی-اکسس-امتیاز');
    expect(screen.getByRole('link', { name: 'خواندن خبر' })).toHaveAttribute(
      'href',
      '/blog/خبر-fc-27-ارلی-اکسس-امتیاز',
    );
    expect(screen.getByRole('link', { name: 'خبر Lite' })).toHaveAttribute(
      'href',
      '/blog/خبر-fc-27-lite-رایگان',
    );
    expect(screen.getByRole('link', { name: 'خبر امتیاز' })).toHaveAttribute(
      'href',
      '/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد',
    );
    expect(screen.getByRole('link', { name: 'خبر آپدیت' })).toHaveAttribute(
      'href',
      '/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم',
    );
    expect(screen.getAllByText(/FIFA 27/).length).toBeGreaterThan(0);
  });

  it('defers buy-intent SERP to the game price table via canonical', () => {
    render(
      <MemoryRouter>
        <Fc27Guide />
      </MemoryRouter>,
    );
    const seo = screen.getByTestId('seo');
    expect(seo).toHaveAttribute('data-title', 'راهنمای فیفا ۲۷ (FC 27 / FIFA 27)');
    expect(seo).toHaveAttribute('data-canonical', '/game/ps-ea-fc-27');
    expect(seo.getAttribute('data-description')).toMatch(/ظرفیت/);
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

  it('301s short buy aliases to the FC 27 game hub', () => {
    for (const source of ['/fifa', '/fifa-27', '/fc27']) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/game/ps-ea-fc-27',
        permanent: true,
      });
    }
  });

  it('301s /guides FIFA aliases to the guide page', () => {
    for (const source of ['/guides/fifa', '/guides/fifa-27', '/guides/fc27']) {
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
      '/game/ps-ea-sports-fc-27-ultimate-edition',
      '/game/ps-ea-sports-fc-27-ultimate-plus-edition',
      '/game/ps-fc-27',
      '/game/ps-ea-fc-27-ultimate',
    ]) {
      const rule = vercel.redirects.find((r) => r.source === source);
      expect(rule, source).toMatchObject({
        destination: '/game/ps-ea-fc-27',
        permanent: true,
      });
    }
  });
});
