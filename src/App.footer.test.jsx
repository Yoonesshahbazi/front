import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import App from './App';

vi.mock('./services/userApi', () => ({
  userApi: {
    me: vi.fn().mockResolvedValue({}),
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  },
}));

vi.mock('./services/api', () => ({
  api: {
    getBanners: vi.fn().mockResolvedValue([]),
    getStores: vi.fn().mockResolvedValue([]),
    getBlogHome: vi.fn().mockResolvedValue([]),
    getSyncMeta: vi.fn().mockResolvedValue(null),
    getGames: vi.fn().mockResolvedValue({ results: [], count: 0 }),
  },
}));

describe('site footer', () => {
  it('puts partnership in the footer nav with the other links', () => {
    render(<App />);
    const footer = screen.getByRole('navigation', { name: 'فوتر' });
    const link = within(footer).getByRole('link', { name: 'همکاری با ما' });
    expect(link).toHaveAttribute('href', '/partners');
    expect(link).toHaveClass('footer-link', 'footer-link-icon');
    expect(within(footer).queryByRole('link', { name: 'درباره ما' })).toBeNull();
    const links = within(footer).getAllByRole('link');
    expect(links.at(-2)).toHaveAccessibleName('تماس با ما');
    expect(links.at(-2)).toHaveAttribute('href', '/contact');
    expect(links.at(-1)).toHaveAccessibleName('قوانین و مقررات');
    expect(links.at(-1)).toHaveAttribute('href', '/terms');
    expect(
      within(screen.getByRole('navigation', { name: 'قانونی' })).queryByRole('link', {
        name: /همکاری|تماس|قوانین/,
      }),
    ).toBeNull();
  });

  it('keeps the official enamad snippet in the page HTML without noreferrer', () => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf8');
    const seal = html.slice(html.indexOf('class="enamad-seal"'), html.indexOf('</body>'));
    expect(seal).toContain(
      "href=\"https://trustseal.enamad.ir/?id=7606257&Code=eagcyMrOG0SmlJ5Lguah0ro19V1BIWMZ\"",
    );
    expect(seal).toContain('referrerpolicy="origin"');
    expect(seal).toContain('code="eagcyMrOG0SmlJ5Lguah0ro19V1BIWMZ"');
    expect(seal).toContain('src="https://trustseal.enamad.ir/logo.aspx?id=7606257&Code=eagcyMrOG0SmlJ5Lguah0ro19V1BIWMZ"');
    expect(seal).toContain("'/enamad-seal.png'");
    expect(seal).not.toMatch(/rel=["'][^"']*noreferrer/);
  });
});
