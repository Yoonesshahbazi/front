import SolarIcon, { CORE_ICONS } from './SolarIcon';
import { EXTRA_ICONS } from './solarIconExtra';

const ALL = { ...CORE_ICONS, ...EXTRA_ICONS };

/** Full icon set for dashboard / reviews (lazy routes). */
export default function SolarIconAll(props) {
  return <SolarIcon {...props} icons={ALL} />;
}
