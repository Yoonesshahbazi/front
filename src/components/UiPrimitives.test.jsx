import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';
import Pagination from './Pagination';
import SegmentedTabs from './SegmentedTabs';

vi.mock('./SolarIcon', () => ({
  default: ({ name }) => <span data-testid={`icon-${name}`} />,
}));

describe('EmptyState', () => {
  it('renders title and button action', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <EmptyState title="خالی" description="چیزی نیست" actionLabel="افزودن" onAction={onAction} />,
    );
    expect(screen.getByText('خالی')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'افزودن' }));
    expect(onAction).toHaveBeenCalled();
  });

  it('renders link action inside router', () => {
    render(
      <MemoryRouter>
        <EmptyState title="خالی" actionLabel="برو" actionTo="/games" />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'برو' })).toHaveAttribute('href', '/games');
  });
});

describe('ConfirmDialog', () => {
  it('calls onConfirm / onCancel', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
      <ConfirmDialog
        open
        title="حذف؟"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    );
    expect(screen.getByText('حذف؟')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'بله' }));
    expect(onConfirm).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'خیر' }));
    expect(onCancel).toHaveBeenCalled();
  });

  it('renders nothing when closed', () => {
    const { container } = render(
      <ConfirmDialog open={false} onConfirm={() => {}} onCancel={() => {}} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('Pagination', () => {
  it('hides when only one page', () => {
    const { container } = render(
      <Pagination page={1} count={5} pageSize={10} onChange={() => {}} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('notifies onChange for next page', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Pagination page={1} count={30} pageSize={10} onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: 'بعدی' }));
    expect(onChange).toHaveBeenCalledWith(2);
  });
});

describe('SegmentedTabs', () => {
  it('fires onChange for button tabs', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SegmentedTabs
        value="a"
        onChange={onChange}
        items={[
          { id: 'a', label: 'الف' },
          { id: 'b', label: 'ب' },
        ]}
      />,
    );
    await user.click(screen.getByRole('tab', { name: 'ب' }));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});
