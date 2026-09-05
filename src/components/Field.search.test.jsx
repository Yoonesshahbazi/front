import { describe, expect, it, vi } from 'vitest';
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

  it('hides the chip while typing so the query stays editable', async () => {
    const user = userEvent.setup();
    render(
      <Field
        type="search"
        value="fc 27"
        onChange={() => {}}
        aria-label="جستجوی بازی"
      />,
    );

    await user.click(screen.getByLabelText('جستجوی بازی'));
    expect(document.querySelector('.cm-field__search-chip')).toBeNull();
    expect(screen.getByRole('button', { name: 'حذف کلیدواژه' })).toHaveClass(
      'cm-field__search-clear--plain',
    );
  });
});
