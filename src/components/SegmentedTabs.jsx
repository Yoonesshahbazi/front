import { Link } from 'react-router-dom';
import SolarIcon from './SolarIcon';
import { toPersianDigits } from '../utils/digits';

/**
 * Pill segmented control (active = orange + dark text).
 * items: { id, label, icon?, count?, to? }
 * If `to` is set, renders a Link; otherwise a button + onChange.
 */
export default function SegmentedTabs({
  items = [],
  value,
  onChange,
  ariaLabel = 'بخش‌ها',
  className = '',
}) {
  return (
    <div
      className={`segmented-tabs ${className}`.trim()}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const active = value === item.id;
        const classNames = active ? 'segmented-tab active' : 'segmented-tab';
        const content = (
          <>
            {item.icon ? (
              <SolarIcon name={item.icon} active={active} size={18} />
            ) : null}
            <span>{item.label}</span>
            {item.count != null ? (
              <span className="segmented-tab-count">
                {toPersianDigits(item.count)}
              </span>
            ) : null}
          </>
        );
        if (item.to) {
          return (
            <Link
              key={item.id}
              to={item.to}
              className={classNames}
              aria-current={active ? 'page' : undefined}
              role="tab"
              aria-selected={active}
            >
              {content}
            </Link>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={classNames}
            onClick={() => onChange?.(item.id)}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
