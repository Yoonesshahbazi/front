import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import Gta6Countdown from './Gta6Countdown';

describe('Gta6Countdown', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-08-14T00:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the Vicountdown-style GTA VI launch timer', () => {
    render(<Gta6Countdown />);
    expect(
      screen.getByText('GRAND THEFT AUTO VI LAUNCHES IN'),
    ).toBeInTheDocument();
    expect(screen.getByText('DAYS')).toBeInTheDocument();
    expect(screen.getByText('HOURS')).toBeInTheDocument();
    expect(screen.getByText('MINUTES')).toBeInTheDocument();
    expect(screen.getByText('SECONDS')).toBeInTheDocument();
    expect(screen.getByText('۹۷')).toBeInTheDocument();
    expect(screen.getByText('NOVEMBER ۱۹, ۲۰۲۶')).toBeInTheDocument();
  });

  it('ticks every second', () => {
    render(<Gta6Countdown />);
    expect(screen.getAllByText('۰۰').length).toBeGreaterThanOrEqual(2);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getAllByText('۵۹')).toHaveLength(2);
  });
});
