import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Contact from './Contact';

vi.mock('../components/Seo', () => ({ default: () => null }));
vi.mock('../components/SolarIcon', () => ({
  default: ({ name }) => <span data-testid={`icon-${name}`} />,
}));

describe('Contact page', () => {
  it('shows the direct phone, telegram handle with icon, and about copy', () => {
    const { container } = render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );

    const phone = screen.getByRole('link', { name: /0921 085 3895/ });
    expect(phone).toHaveAttribute('href', 'tel:+989210853895');
    const phoneValue = phone.querySelector('.contact-channel__ltr');
    expect(phoneValue).toHaveAttribute('dir', 'ltr');
    expect(phoneValue).toHaveAttribute('data-latin-digits');
    expect(phoneValue).toHaveTextContent('0921 085 3895');
    const telegram = screen.getByRole('link', { name: '@coremega_game' });
    expect(telegram).toHaveAttribute('href', 'https://t.me/coremega_game');
    const telegramValue = telegram.querySelector('.contact-channel__ltr');
    expect(telegramValue).toHaveAttribute('dir', 'ltr');
    expect(telegramValue).toHaveAttribute('data-latin-digits');
    expect(telegramValue).toHaveTextContent('@coremega_game');
    expect(telegram.querySelector('[data-testid="icon-telegram"]')).toBeTruthy();
    const supportTelegram = screen.getByRole('link', { name: /@coremega_support/ });
    expect(supportTelegram).toHaveAttribute('href', 'https://t.me/coremega_support');
    const supportValue = supportTelegram.querySelector('.contact-channel__ltr');
    expect(supportValue).toHaveAttribute('dir', 'ltr');
    expect(supportValue).toHaveAttribute('data-latin-digits');
    expect(supportValue).toHaveTextContent('@coremega_support');
    const email = screen.getByRole('link', { name: /info@coremega\.ir/ });
    expect(email).toHaveAttribute('href', 'mailto:info@coremega.ir');
    const emailValue = email.querySelector('.contact-channel__ltr');
    expect(emailValue).toHaveAttribute('dir', 'ltr');
    expect(emailValue).toHaveAttribute('data-latin-digits');
    expect(screen.getByText('هر روز، ۹ تا ۲۱، به وقت تهران')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ثبت تیکت پشتیبانی' })).toHaveAttribute(
      'href',
      '/support',
    );
    expect(screen.getByRole('heading', { name: 'درباره ما' })).toBeInTheDocument();
    expect(screen.getByText(/ده تا تب فروشگاه/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'همکاری با فروشگاه‌ها' })).toHaveAttribute(
      'href',
      '/partners',
    );
    expect(screen.getByRole('link', { name: 'صفحهٔ کامل درباره ما' })).toHaveAttribute(
      'href',
      '/about',
    );

    const bg = container.querySelector('.contact-bg img');
    expect(bg).toHaveAttribute('src', '/contact/gta6-sunset.webp');
    expect(container.querySelector('.contact-bg')).toHaveAttribute('aria-hidden', 'true');
  });
});

