import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Auth from './Auth';
import { userApi } from '../services/userApi';

const flash = vi.fn();

vi.mock('../services/userApi', () => ({
  userApi: {
    forgotPassword: vi.fn(),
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

describe('Auth forgot password', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows forgot-password fields after clicking the link', () => {
    renderAuth();
    fireEvent.click(screen.getByRole('button', { name: 'فراموشی رمز عبور' }));
    expect(screen.getByText('بازیابی رمز عبور')).toBeInTheDocument();
    expect(screen.getByText('شماره تلفن ثبت‌نام')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'تأیید رمز جدید' })).toBeInTheDocument();
  });

  it('submits username, phone, and new password to forgot-password API', async () => {
    userApi.forgotPassword.mockResolvedValueOnce({
      message: 'رمز عبور با موفقیت تغییر کرد.',
    });
    renderAuth();
    const inputs = document.querySelectorAll('input');
    fireEvent.change(inputs[0], { target: { value: 'demo_user' } });
    fireEvent.click(screen.getByRole('button', { name: 'فراموشی رمز عبور' }));
    const phoneInput = document.querySelector('input[inputmode="tel"]');
    fireEvent.change(phoneInput, { target: { value: '09123456789' } });
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    fireEvent.change(passwordInputs[0], { target: { value: 'NewPass99!' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'NewPass99!' } });
    fireEvent.click(screen.getByRole('button', { name: 'تأیید رمز جدید' }));
    await waitFor(() => {
      expect(userApi.forgotPassword).toHaveBeenCalledWith({
        username: 'demo_user',
        phone: '09123456789',
        newPassword: 'NewPass99!',
        newPasswordConfirm: 'NewPass99!',
      });
    });
    expect(flash).toHaveBeenCalledWith('رمز عبور با موفقیت تغییر کرد.', 'success');
  });
});
