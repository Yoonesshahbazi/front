import { describe, expect, it } from 'vitest';
import { GTA6_LAUNCH_MS, formatCountdownNum, pad2, remainingUntil } from './gta6Countdown';

describe('gta6Countdown', () => {
  it('pads two-digit units', () => {
    expect(pad2(0)).toBe('00');
    expect(pad2(9)).toBe('09');
    expect(pad2(13)).toBe('13');
  });

  it('renders Persian digits for the timer', () => {
    expect(formatCountdownNum(97)).toBe('۹۷');
    expect(formatCountdownNum(5, { pad: true })).toBe('۰۵');
    expect(formatCountdownNum(0, { pad: true })).toBe('۰۰');
  });

  it('splits remaining time into days hours minutes seconds', () => {
    const now = Date.parse('2026-11-18T04:00:00.000Z');
    expect(remainingUntil(GTA6_LAUNCH_MS, now)).toEqual({
      days: 1,
      hours: 1,
      minutes: 0,
      seconds: 0,
      done: false,
    });
  });

  it('is done at and after launch', () => {
    expect(remainingUntil(GTA6_LAUNCH_MS, GTA6_LAUNCH_MS).done).toBe(true);
    expect(
      remainingUntil(GTA6_LAUNCH_MS, GTA6_LAUNCH_MS + 60_000).days,
    ).toBe(0);
  });
});
