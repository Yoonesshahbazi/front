import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Auth from './Auth';
import { userApi } from '../services/userApi';

const flash = vi.fn();
const refresh = vi.fn();

vi.mock('../services/userApi', () => ({
  userApi: {
    forgotPassword: vi.fn(),
  },
}));

vi.mock('../context/UserAuthContext', () => ({
  useUserAuth: () => ({
    login: vi.fn(),
    register: vi.fn(),
    refresh,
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

  it('shows forgot password form with phone and new password fields', () => {
    renderAuth();
    fireEvent.click(screen.getByRole('button', { name: 'فراموشی رمز عبور' }));
    expect(screen.getByText('بازیابی رمز عبور')).toBeInTheDocument();
    expect(screen.getByText('شماره تلفن همراه')).toBeInTheDocument();
    expect(screen.getByText('رمز جدید')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'تأیید رمز جدید' })).toBeInTheDocument();
  });

  it('submits username, phone, and new password to forgot-password API', async () => {
    userApi.forgotPassword.mockResolvedValueOnce({ message: 'رمز عبور با موفقیت تغییر کرد.' });
    renderAuth();
    fireEvent.click(screen.getByRole('button', { name: 'فراموشی رمز عبور' }));
    const inputs = document.querySelectorAll('input');
    fireEvent.change(inputs[0], { target: { value: 'realyoones' } });
    fireEvent.change(inputs[1], { target: { value: '09121234567' } });
    fireEvent.change(inputs[2], { target: { value: 'Yoones8875' } });
    fireEvent.change(inputs[3], { target: { value: 'Yoones8875' } });
    fireEvent.click(screen.getByRole('button', { name: 'تأیید رمز جدید' }));
    await waitFor(() => {
      expect(userApi.forgotPassword).toHaveBeenCalledWith({
        username: 'realyoones',
        phone: '09121234567',
        newPassword: 'Yoones8875',
        newPasswordConfirm: 'Yoones8875',
      });
    });
    expect(refresh).toHaveBeenCalled();
    expect(flash).toHaveBeenCalledWith('رمز عبور با موفقیت تغییر کرد.', 'success');
  });
});
