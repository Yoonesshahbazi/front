import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SupportPage from './SupportPage';
import SupportConversations from './SupportConversations';

vi.mock('../../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    isAuthenticated: true,
    loading: false,
    flash: vi.fn(),
  }),
}));

vi.mock('../../services/userApi', () => ({
  userApi: {
    supportTickets: vi.fn().mockResolvedValue({
      count: 1,
      results: [
        {
          id: 7,
          numberLabel: 'CM-1008',
          subject: 'ظرفیت اکانت',
          status: 'answered',
          statusLabel: 'پاسخ داده شده',
          userUnread: true,
          category: { slug: 'capacities', title: 'ظرفیت ها' },
          preview: 'اصلاح شد',
          lastMessageAt: '2026-12-11T08:00:00Z',
        },
      ],
    }),
    supportNotices: vi.fn().mockResolvedValue({
      count: 1,
      results: [
        {
          id: 3,
          kind: 'reply',
          summary: 'پشتیبانی به تیکت شما پاسخ داد.',
          ticketId: 7,
          subject: 'ظرفیت اکانت',
          numberLabel: 'CM-1008',
        },
      ],
    }),
  },
}));

describe('SupportPage', () => {
  it('opens conversations on an inner page and starts a new ticket from جدید', async () => {
    render(
      <MemoryRouter>
        <SupportPage />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { name: 'مکالمات' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ثبت تیکت' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'مشاهده' })).toHaveAttribute(
      'href',
      '/support/conversations',
    );
    expect(screen.getByRole('link', { name: 'جدید' })).toHaveAttribute('href', '/support/new');
    expect(screen.getByText('همکاران ما در سریعترین زمان پاسخگوی شما هستند')).toBeInTheDocument();
    expect(screen.queryByText('پشتیبانی به تیکت شما پاسخ داد.')).toBeNull();
    expect(screen.getByRole('link', { name: /@coremega_support/ })).toHaveAttribute(
      'href',
      'https://t.me/coremega_support',
    );
    expect(screen.queryByText('اصلاح شد')).toBeNull();
  });
});

describe('SupportConversations', () => {
  it('lists tickets on the inner page', async () => {
    render(
      <MemoryRouter>
        <SupportConversations />
      </MemoryRouter>,
    );
    const talk = await screen.findByRole('link', { name: /ظرفیت اکانت/ });
    expect(talk).toHaveAttribute('href', '/support/7');
  });
});
