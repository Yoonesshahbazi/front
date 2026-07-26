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
import OrdersLinear from '../assets/icons/clipboard-list-linear.svg?react';
import OrdersBold from '../assets/icons/clipboard-list-bold.svg?react';
import TelegramLinear from '../assets/icons/plain-3-linear.svg?react';
import TelegramBold from '../assets/icons/plain-3-bold.svg?react';
import PasswordLinear from '../assets/icons/lock-password-linear.svg?react';
import PasswordBold from '../assets/icons/lock-password-bold.svg?react';
import LogoutLinear from '../assets/icons/logout-2-linear.svg?react';
import LogoutBold from '../assets/icons/logout-2-bold.svg?react';
import ShopLinear from '../assets/icons/shop-linear.svg?react';
import ShopBold from '../assets/icons/shop-bold.svg?react';
import StarLinear from '../assets/icons/star-linear.svg?react';
import StarBold from '../assets/icons/star-bold.svg?react';
import NotebookLinear from '../assets/icons/notebook-linear.svg?react';
import NotebookBold from '../assets/icons/notebook-bold.svg?react';
import LikeLinear from '../assets/icons/like-linear.svg?react';
import LikeBold from '../assets/icons/like-bold.svg?react';
import DislikeLinear from '../assets/icons/dislike-linear.svg?react';
import DislikeBold from '../assets/icons/dislike-bold.svg?react';
import UserPlusLinear from '../assets/icons/user-plus-linear.svg?react';
import UserPlusBold from '../assets/icons/user-plus-bold.svg?react';
import HeartLinear from '../assets/icons/heart-linear.svg?react';
import HeartBold from '../assets/icons/heart-bold.svg?react';
import MapPointLinear from '../assets/icons/map-point-linear.svg?react';
import MapPointBold from '../assets/icons/map-point-bold.svg?react';
import CheckLinear from '../assets/icons/check-circle-linear.svg?react';
import CheckBold from '../assets/icons/check-circle-bold.svg?react';
import CloseLinear from '../assets/icons/close-circle-linear.svg?react';
import CopyLinear from '../assets/icons/copy-linear.svg?react';
import CopyBold from '../assets/icons/copy-bold.svg?react';

const ICONS = {
  home: { linear: HomeLinear, bold: HomeBold },
  games: { linear: GamepadLinear, bold: GamepadBold },
  cart: { linear: BagLinear, bold: BagBold },
  user: { linear: UserLinear, bold: UserBold },
  about: { linear: InfoLinear, bold: InfoBold },
  orders: { linear: OrdersLinear, bold: OrdersBold },
  telegram: { linear: TelegramLinear, bold: TelegramBold },
  password: { linear: PasswordLinear, bold: PasswordBold },
  logout: { linear: LogoutLinear, bold: LogoutBold },
  shop: { linear: ShopLinear, bold: ShopBold },
  star: { linear: StarLinear, bold: StarBold },
  info: { linear: InfoLinear, bold: InfoBold },
  blog: { linear: NotebookLinear, bold: NotebookBold },
  like: { linear: LikeLinear, bold: LikeBold },
  dislike: { linear: DislikeLinear, bold: DislikeBold },
  invite: { linear: UserPlusLinear, bold: UserPlusBold },
  heart: { linear: HeartLinear, bold: HeartBold },
  navigate: { linear: MapPointLinear, bold: MapPointBold },
  check: { linear: CheckLinear, bold: CheckBold },
  close: { linear: CloseLinear, bold: CloseLinear },
  copy: { linear: CopyLinear, bold: CopyBold },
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
