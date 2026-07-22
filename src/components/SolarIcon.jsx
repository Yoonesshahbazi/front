import HomeLinear from '../assets/icons/home-2-linear.svg?react';
import HomeBold from '../assets/icons/home-2-bold.svg?react';
import GamepadLinear from '../assets/icons/gamepad-linear.svg?react';
import GamepadBold from '../assets/icons/gamepad-bold.svg?react';
import BagLinear from '../assets/icons/bag-3-linear.svg?react';
import BagBold from '../assets/icons/bag-3-bold.svg?react';
import UserLinear from '../assets/icons/user-linear.svg?react';
import UserBold from '../assets/icons/user-bold.svg?react';

const ICONS = {
  home: { linear: HomeLinear, bold: HomeBold },
  games: { linear: GamepadLinear, bold: GamepadBold },
  cart: { linear: BagLinear, bold: BagBold },
  user: { linear: UserLinear, bold: UserBold },
};

/**
 * Solar icon wrapper — SVGs live in src/assets/icons
 */
export default function SolarIcon({ name, active = false, size = 22, className = '' }) {
  const set = ICONS[name];
  if (!set) return null;
  const Cmp = active ? set.bold : set.linear;
  return (
    <Cmp
      className={`solar-icon ${className}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    />
  );
}
