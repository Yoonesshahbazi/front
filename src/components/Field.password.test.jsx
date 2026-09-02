import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Field from './Field';

describe('Field password toggle', () => {
  it('shows eye toggle on the left and reveals password on click', async () => {
    const user = userEvent.setup();
    render(
      <Field
        label="رمز عبور"
        type="password"
        value="secret123"
        onChange={() => {}}
      />,
    );

    const input = screen.getByLabelText('رمز عبور');
    expect(input).toHaveAttribute('type', 'password');

    const toggle = screen.getByRole('button', { name: 'نمایش رمز عبور' });
    expect(toggle.className).toContain('cm-field__password-toggle');

    await user.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'پنهان کردن رمز عبور' })).toBeInTheDocument();
  });
});
