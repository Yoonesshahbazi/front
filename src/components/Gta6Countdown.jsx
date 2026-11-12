import { useEffect, useState } from 'react';
import {
  GTA6_LAUNCH_MS,
  formatCountdownNum,
  remainingUntil,
} from '../utils/gta6Countdown';
import { toPersianDigits } from '../utils/digits';

const UNITS = [
  { key: 'days', label: 'DAYS' },
  { key: 'hours', label: 'HOURS' },
  { key: 'minutes', label: 'MINUTES' },
  { key: 'seconds', label: 'SECONDS' },
];

export default function Gta6Countdown({ compact = false }) {
  const [parts, setParts] = useState(() => remainingUntil(GTA6_LAUNCH_MS));

  useEffect(() => {
    const tick = () => setParts(remainingUntil(GTA6_LAUNCH_MS));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="gta6-countdown"
      dir="ltr"
      aria-label="Grand Theft Auto VI launch countdown"
    >
      <p className="gta6-countdown-kicker">GRAND THEFT AUTO VI LAUNCHES IN</p>
      <div className="gta6-countdown-row" aria-live="polite">
        {UNITS.map((unit, i) => (
          <div key={unit.key} className="gta6-countdown-cell">
            {i > 0 ? (
              <span className="gta6-countdown-colon" aria-hidden="true">
                :
              </span>
            ) : null}
            <div className="gta6-countdown-unit">
              <span className="gta6-countdown-num">
                {formatCountdownNum(parts[unit.key], {
                  pad: unit.key !== 'days',
                })}
              </span>
              {compact ? null : (
                <span className="gta6-countdown-label">{unit.label}</span>
              )}
            </div>
          </div>
        ))}
      </div>
      {compact ? null : parts.done ? (
        <p className="gta6-countdown-live">OUT NOW</p>
      ) : (
        <p className="gta6-countdown-date">
          {toPersianDigits('NOVEMBER 19, 2026')}
        </p>
      )}
    </section>
  );
}
