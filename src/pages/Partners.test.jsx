import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Partners from './Partners';

const flash = vi.fn();
const createPartnership = vi.fn();
const getPage = vi.fn().mockResolvedValue({ bodyHtml: '' });

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({ flash }),
}));

vi.mock('../services/api', () => ({
  api: {
    createPartnership: (...args) => createPartnership(...args),
    getPage: (...args) => getPage(...args),
  },
}));

vi.mock('../components/Seo', () => ({
  default: () => null,
}));

vi.mock('../assets/icons/success-done.svg?react', () => ({
  default: () => <span data-testid="success-icon" />,
}));

vi.mock('../components/SolarIcon', () => ({
  default: () => null,
}));

function renderPartners() {
  return render(
    <MemoryRouter>
      <Partners />
    </MemoryRouter>,
  );
}

describe('Partners page', () => {
  beforeEach(() => {
    flash.mockReset();
    createPartnership.mockReset();
    createPartnership.mockResolvedValue({ id: 1 });
  });

  it('shows Coremega placeholders and optional telegram on online tab', () => {
    renderPartners();
    expect(screen.getByPlaceholderText('Coremega')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('https://coremega.ir')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('@coremega_game')).toBeInTheDocument();
    expect(
      screen.getByLabelText(/آیدی کانال تلگرام \(اختیاری\)/i),
    ).toBeInTheDocument();
  });

  it('requires telegram channel on physical tab', async () => {
    const user = userEvent.setup();
    renderPartners();
    await user.click(screen.getByRole('tab', { name: /فروشگاه حضوری/i }));
    expect(screen.getByLabelText(/^آیدی کانال تلگرام$/i)).toBeRequired();
    expect(screen.getByLabelText(/^آدرس پستی$/i)).toBeRequired();
  });

  it('submits physical partnership with telegram and flashes pending status', async () => {
    const user = userEvent.setup();
    renderPartners();

    await user.click(screen.getByRole('tab', { name: /فروشگاه حضوری/i }));
    await user.type(screen.getByLabelText(/نام نماینده/i), 'علی');
    await user.type(screen.getByLabelText(/شماره تلفن/i), '09121234567');
    await user.type(screen.getByLabelText(/نام فروشگاه/i), 'Coremega Shop');
    await user.type(screen.getByLabelText(/^آیدی کانال تلگرام$/i), '@coremega_game');
    await user.type(screen.getByLabelText(/^آدرس پستی$/i), 'تهران');

    // Custom Select (not native <select>)
    await user.click(screen.getByRole('button', { name: /انتخاب کنید/i }));
    await user.click(screen.getByRole('option', { name: /۲ روزه|2 روزه/i }));

    await user.click(screen.getByRole('button', { name: 'PS5' }));
    await user.click(screen.getByRole('checkbox', { name: /قوانین/i }));
    await user.click(screen.getByRole('button', { name: /ارسال درخواست/i }));

    await waitFor(() => {
      expect(createPartnership).toHaveBeenCalled();
    });

    const payload = createPartnership.mock.calls[0][0];
    expect(payload.kind).toBe('physical');
    expect(payload.telegramChannel).toBe('@coremega_game');
    expect(payload.storeName).toBe('Coremega Shop');
    expect(payload.deliveryDays).toBe(2);
    expect(flash).toHaveBeenCalledWith(
      expect.stringMatching(/درخواست همکاری/),
      'pending',
    );
    expect(
      await screen.findByRole('heading', { name: /تبریک، درخواست شما ثبت شد/i }),
    ).toBeInTheDocument();
  });
});
