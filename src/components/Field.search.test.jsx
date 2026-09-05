import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Field from './Field';

describe('Field search chip', () => {
  it('shows the query as a chip with a Solar close button', () => {
    render(
      <Field
        type="search"
        value="fc 27"
        onChange={() => {}}
        aria-label="جستجوی بازی"
      />,
    );

    expect(document.querySelector('.cm-field--chip')).toBeTruthy();
    expect(document.querySelector('.cm-field__search-chip-text')).toHaveTextContent(
      'fc 27',
    );
    const clear = screen.getByRole('button', { name: 'حذف کلیدواژه' });
    expect(clear.querySelector('.solar-icon')).toBeTruthy();
  });

  it('clears the keyword when the close icon is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(
      <Field
        type="search"
        value="fc 27"
        onChange={onChange}
        onClear={onClear}
        aria-label="جستجوی بازی"
      />,
    );

    await user.click(screen.getByRole('button', { name: 'حذف کلیدواژه' }));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: { value: '' } }),
    );
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('keeps the keyword chip after focus instead of expanding into a square input', async () => {
    const user = userEvent.setup();
    render(
      <Field
        type="search"
        value="fc 27"
        onChange={() => {}}
        aria-label="جستجوی بازی"
      />,
    );

    const input = screen.getByLabelText('جستجوی بازی');
    await user.click(input);
    expect(document.querySelector('.cm-field__search-chip')).toBeTruthy();
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('role', 'searchbox');
    expect(input).toHaveAttribute('spellcheck', 'false');
  });

  it('lets the query become editable once the user types', async () => {
    const user = userEvent.setup();
    function Harness() {
      const [q, setQ] = useState('fc 27');
      return (
        <Field
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="جستجوی بازی"
        />
      );
    }
    render(<Harness />);
    const input = screen.getByLabelText('جستجوی بازی');
    await user.click(input);
    expect(document.querySelector('.cm-field__search-chip')).toBeTruthy();
    await user.type(input, 'x');
    expect(document.querySelector('.cm-field__search-chip')).toBeNull();
    expect(input).toHaveValue('fc 27x');
  });
});
