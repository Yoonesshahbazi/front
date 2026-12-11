/**
 * Home-shell icons only. Dashboard / reviews use SolarIconAll.
 */
import HomeLinear from '../assets/icons/home-2-linear.svg?react';
import HomeBold from '../assets/icons/home-2-bold.svg?react';
import GamepadLinear from '../assets/icons/gamepad-linear.svg?react';
import GamepadBold from '../assets/icons/gamepad-bold.svg?react';
import BagLinear from '../assets/icons/bag-3-linear.svg?react';
import BagBold from '../assets/icons/bag-3-bold.svg?react';
import UserLinear from '../assets/icons/user-linear.svg?react';
import UserBold from '../assets/icons/user-bold.svg?react';
import InfoLinear from '../assets/icons/info-circle-linear.svg?react';
import InfoBold from '../assets/icons/info-circle-bold.svg?react';
import TelegramLinear from '../assets/icons/plain-3-linear.svg?react';
import TelegramBold from '../assets/icons/plain-3-bold.svg?react';
import ShopLinear from '../assets/icons/shop-linear.svg?react';
import ShopBold from '../assets/icons/shop-bold.svg?react';
import NotebookLinear from '../assets/icons/notebook-linear.svg?react';
import NotebookBold from '../assets/icons/notebook-bold.svg?react';
import CheckLinear from '../assets/icons/check-circle-linear.svg?react';
import CheckBold from '../assets/icons/check-circle-bold.svg?react';
import CloseLinear from '../assets/icons/close-circle-linear.svg?react';
import HeartLinear from '../assets/icons/heart-linear.svg?react';
import HeartBold from '../assets/icons/heart-bold.svg?react';
import MapPointLinear from '../assets/icons/map-point-linear.svg?react';
import MapPointBold from '../assets/icons/map-point-bold.svg?react';
import MagniferLinear from '../assets/icons/magnifer-linear.svg?react';
import MagniferBold from '../assets/icons/magnifer-bold.svg?react';
import ArrowRightLinear from '../assets/icons/alt-arrow-right-linear.svg?react';
import ClipboardLinear from '../assets/icons/clipboard-list-linear.svg?react';
import ClipboardBold from '../assets/icons/clipboard-list-bold.svg?react';
import HeadsetLinear from '../assets/icons/headphones-round-linear.svg?react';
import HeadsetBold from '../assets/icons/headphones-round-bold.svg?react';
import ChatLinear from '../assets/icons/chat-round-linear.svg?react';
import ChatBold from '../assets/icons/chat-round-bold.svg?react';
import LetterLinear from '../assets/icons/letter-linear.svg?react';
import LetterBold from '../assets/icons/letter-bold.svg?react';

export const CORE_ICONS = {
  home: { linear: HomeLinear, bold: HomeBold },
  games: { linear: GamepadLinear, bold: GamepadBold },
  cart: { linear: BagLinear, bold: BagBold },
  user: { linear: UserLinear, bold: UserBold },
  about: { linear: InfoLinear, bold: InfoBold },
  telegram: { linear: TelegramLinear, bold: TelegramBold },
  shop: { linear: ShopLinear, bold: ShopBold },
  blog: { linear: NotebookLinear, bold: NotebookBold },
  info: { linear: InfoLinear, bold: InfoBold },
  check: { linear: CheckLinear, bold: CheckBold },
  close: { linear: CloseLinear, bold: CloseLinear },
  heart: { linear: HeartLinear, bold: HeartBold },
  navigate: { linear: MapPointLinear, bold: MapPointBold },
  search: { linear: MagniferLinear, bold: MagniferBold },
  back: { linear: ArrowRightLinear, bold: ArrowRightLinear },
  terms: { linear: ClipboardLinear, bold: ClipboardBold },
  headset: { linear: HeadsetLinear, bold: HeadsetBold },
  chat: { linear: ChatLinear, bold: ChatBold },
  letter: { linear: LetterLinear, bold: LetterBold },
};

export default function SolarIcon({
  name,
  active = false,
  size = 22,
  className = '',
  icons = CORE_ICONS,
}) {
  const set = icons[name];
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
