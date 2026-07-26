import SegmentedTabs from './SegmentedTabs';

const TABS = [
  { id: 'online', to: '/games', label: 'آنلاین', icon: 'games' },
  { id: 'physical', to: '/games/physical', label: 'حضوری', icon: 'shop' },
];

/** Online vs physical storefront channel switcher. */
export default function ChannelTabs({ active = 'online', className = '' }) {
  return (
    <SegmentedTabs
      items={TABS}
      value={active}
      ariaLabel="کانال فروشگاه"
      className={className}
    />
  );
}
