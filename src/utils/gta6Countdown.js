import { toPersianDigits } from './digits';

/** Official console launch: 19 Nov 2026, 05:00 UTC (midnight US Eastern). */
export const GTA6_LAUNCH_ISO = '2026-11-19T05:00:00.000Z';
export const GTA6_LAUNCH_MS = Date.parse(GTA6_LAUNCH_ISO);

export function remainingUntil(targetMs, nowMs = Date.now()) {
  const diff = Math.max(0, Number(targetMs) - Number(nowMs));
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    done: diff <= 0,
  };
}

export function pad2(n) {
  return String(Math.max(0, Number(n) || 0)).padStart(2, '0');
}

export function formatCountdownNum(n, { pad = false } = {}) {
  const raw = pad ? pad2(n) : String(Math.max(0, Number(n) || 0));
  return toPersianDigits(raw);
}
