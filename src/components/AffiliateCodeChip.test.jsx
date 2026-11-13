import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import AffiliateCodeChip from './AffiliateCodeChip';
import { api } from '../services/api';

const auth = vi.hoisted(() => ({
  isAuthenticated: false,
  flash: vi.fn(),
}));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => auth,
}));

vi.mock('../services/api', () => ({
  api: {
    getStoreDiscountCode: vi.fn(),
  },
}));

function AuthSink() {
  const { search } = useLocation();
  return <div>auth-form {search}</div>;
}

function renderChip(store, path = '/game/ps-gta6') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/game/:id" element={<AffiliateCodeChip store={store} hideCode />} />
        <Route path="/auth" element={<AuthSink />} />
      </Routes>
    </MemoryRouter>,
  );
}

const lockedStore = {
  id: 'gamaloop',
  showCodeOnSite: true,
  referralCode: '',
  hasDiscountCode: true,
  userDiscountPercent: 5,
};

describe('AffiliateCodeChip', () => {
  let writeText;

  beforeEach(() => {
    auth.isAuthenticated = false;
    auth.flash.mockClear();
    api.getStoreDiscountCode.mockReset();
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator.clipboard, 'writeText', {
      configurable: true,
      writable: true,
      value: writeText,
    });
  });

  it('shows a mask to guests and sends copy to the auth form', async () => {
    const user = userEvent.setup();
    renderChip({
      ...lockedStore,
      referralCode: 'COREMEGA',
    });

    const masked = screen.getByTestId('affiliate-code-value');
    expect(masked).toHaveTextContent('••••••••');
    expect(masked).toHaveClass('affiliate-code-chip__code--locked');
    expect(masked.querySelector('.affiliate-code-chip__veil')).toBeTruthy();
    expect(screen.queryByText('COREMEGA')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'کپی' }));

    expect(writeText).not.toHaveBeenCalled();
    expect(auth.flash).toHaveBeenCalledWith(
      'برای دیدن کد تخفیف وارد شو یا ثبت‌نام کن.',
      'info',
    );
    const sink = await screen.findByText(/auth-form/);
    expect(sink).toHaveTextContent('tab=login');
    expect(sink.textContent).toContain(encodeURIComponent('/game/ps-gta6'));
  });

  it('shows and copies the real code after login', async () => {
    auth.isAuthenticated = true;
    const user = userEvent.setup();
    renderChip({
      id: 'gamaloop',
      showCodeOnSite: true,
      referralCode: 'COREMEGA',
      userDiscountPercent: 5,
    });

    const revealed = screen.getByTestId('affiliate-code-value');
    expect(revealed).toHaveTextContent('COREMEGA');
    expect(revealed).not.toHaveClass('affiliate-code-chip__code--locked');
    expect(api.getStoreDiscountCode).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'کپی' }));

    expect(writeText).toHaveBeenCalledWith('COREMEGA');
    expect(auth.flash).toHaveBeenCalledWith('کد کپی شد.', 'success');
    expect(screen.queryByText(/auth-form/)).toBeNull();
  });

  it('loads the code from the account endpoint when the public payload is locked', async () => {
    auth.isAuthenticated = true;
    api.getStoreDiscountCode.mockResolvedValue({ referralCode: 'SECRET-9' });
    const user = userEvent.setup();
    renderChip(lockedStore);

    expect(screen.getByTestId('affiliate-code-value')).toHaveClass(
      'affiliate-code-chip__code--locked',
    );
    await waitFor(() => {
      expect(screen.getByTestId('affiliate-code-value')).toHaveTextContent('SECRET-9');
    });
    expect(api.getStoreDiscountCode).toHaveBeenCalledWith('gamaloop');

    await user.click(screen.getByRole('button', { name: 'کپی' }));
    expect(writeText).toHaveBeenCalledWith('SECRET-9');
  });
});
