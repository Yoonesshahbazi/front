import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { UserAuthProvider, useUserAuth } from './UserAuthContext';

vi.mock('../services/userApi', () => ({
  userApi: {
    me: vi.fn(),
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  },
}));

import { userApi } from '../services/userApi';

function Probe() {
  const { user, isAuthenticated, loading } = useUserAuth();
  return (
    <div>
      <span data-testid="loading">{String(loading)}</span>
      <span data-testid="auth">{String(isAuthenticated)}</span>
      <span data-testid="name">{user?.username || ''}</span>
    </div>
  );
}

describe('UserAuthProvider', () => {
  beforeEach(() => {
    userApi.me.mockReset();
  });

  it('treats anonymous /auth/me payload as logged out', async () => {
    userApi.me.mockResolvedValue({});
    const { getByTestId } = render(
      <UserAuthProvider>
        <Probe />
      </UserAuthProvider>,
    );
    await waitFor(() => {
      expect(getByTestId('loading').textContent).toBe('false');
    });
    expect(getByTestId('auth').textContent).toBe('false');
    expect(getByTestId('name').textContent).toBe('');
  });
});
