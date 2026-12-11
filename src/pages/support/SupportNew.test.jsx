import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import SupportNew from './SupportNew';

const flash = vi.hoisted(() => vi.fn());
const createSupportTicket = vi.hoisted(() => vi.fn());

vi.mock('../../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    isAuthenticated: true,
    loading: false,
    flash,
  }),
}));

vi.mock('../../services/userApi', () => ({
  userApi: {
    supportCategories: vi.fn().mockResolvedValue([
      { slug: 'returns', title: 'مرجوع کالا' },
      { slug: 'other', title: 'سایر' },
    ]),
    createSupportTicket,
  },
}));

describe('SupportNew', () => {
  it('requires a category before sending', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SupportNew />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { name: 'ثبت تیکت' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'ارسال' }));
    expect(flash).toHaveBeenCalledWith('دسته موضوع را انتخاب کن.', 'error');
    expect(createSupportTicket).not.toHaveBeenCalled();
  });
});
