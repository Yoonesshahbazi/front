import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from './About';

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/JsonLd', () => ({ default: () => null }));
vi.mock('../components/SolarIcon', () => ({
  default: ({ name }) => <span data-testid={`icon-${name}`} />,
}));
vi.mock('../services/api', () => ({
  api: { getSyncMeta: vi.fn().mockResolvedValue(null) },
}));

describe('About page', () => {
  it('lists phone, email, and the support ticket on the page', () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'پشتیبانی' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /0921 085 3895/ })).toHaveAttribute(
      'href',
      'tel:+989210853895',
    );
    expect(screen.getByRole('link', { name: /info@coremega\.ir/ })).toHaveAttribute(
      'href',
      'mailto:info@coremega.ir',
    );
    expect(screen.getByRole('link', { name: 'ثبت تیکت پشتیبانی' })).toHaveAttribute(
      'href',
      '/support',
    );
    expect(screen.getByText('هر روز، ۹ تا ۲۱، به وقت تهران')).toBeInTheDocument();
  });
});