import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Auth from './Auth';
import { userApi } from '../services/userApi';

const flash = vi.fn();

vi.mock('../services/userApi', () => ({
  userApi: {
    changePassword: vi.fn(),
  },
}));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    login: vi.fn(),
    register: vi.fn(),
    isAuthenticated: false,
    loading: false,
    flash,
  }),
  UserAuthProvider: ({ children }) => children,
  consumePendingOrder: () => null,
  consumePendingOutbound: () => null,
  peekPendingOutbound: () => null,
}));

vi.mock('../context/CartContext', () => ({
  useCart: () => ({ add: vi.fn() }),
  CartProvider: ({ children }) => children,
}));

function renderAuth() {
  return render(
    <MemoryRouter initialEntries={['/auth']}>
      <Auth />
    </MemoryRouter>,
  );
}

describe('Auth change password', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows new password fields after toggling change password', () => {
    renderAuth();
    fireEvent.click(screen.getByRole('button', { name: 'تغییر گذرواژه' }));
    expect(screen.getByText('رمز جدید')).toBeInTheDocument();
    expect(screen.getByText('تکرار رمز عبور')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'تأیید رمز' })).toBeInTheDocument();
  });

  it('submits username, old password, and new password to API', async () => {
    userApi.changePassword.mockResolvedValueOnce({ message: 'رمز عبور با موفقیت تغییر کرد.' });
    renderAuth();
    const inputs = document.querySelectorAll('input');
    fireEvent.change(inputs[0], { target: { value: 'demo_user' } });
    fireEvent.change(inputs[1], { target: { value: 'OldPass99!' } });
    fireEvent.click(screen.getByRole('button', { name: 'تغییر گذرواژه' }));
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    fireEvent.change(passwordInputs[1], { target: { value: 'NewPass99!' } });
    fireEvent.change(passwordInputs[2], { target: { value: 'NewPass99!' } });
    fireEvent.click(screen.getByRole('button', { name: 'تأیید رمز' }));
    await waitFor(() => {
      expect(userApi.changePassword).toHaveBeenCalledWith({
        username: 'demo_user',
        oldPassword: 'OldPass99!',
        newPassword: 'NewPass99!',
        newPasswordConfirm: 'NewPass99!',
      });
    });
    expect(flash).toHaveBeenCalledWith('رمز عبور با موفقیت تغییر کرد.', 'success');
  });
});
