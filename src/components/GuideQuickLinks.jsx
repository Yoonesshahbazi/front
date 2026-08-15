import { Link } from 'react-router-dom';
import SolarIcon from './SolarIcon';

const CARDS = [
  {
    to: '/guides/kharid-account-ps5',
    icon: 'shop',
    label: 'خرید اکانت PS5',
  },
  {
    to: '/guides/fc-27',
    icon: 'games',
    label: 'فیفا ۲۷',
  },
];

export default function GuideQuickLinks() {
  return (
    <nav className="guide-quick-links" aria-label="راهنماهای پرکاربرد">
      {CARDS.map((item) => (
        <Link key={item.to} to={item.to} className="guide-quick-card">
          <span className="guide-quick-icon">
            <SolarIcon name={item.icon} size={20} active />
          </span>
          <span className="guide-quick-label">{item.label}</span>
        </Link>
      ))}
      <Link to="/guides/legal-ps-accounts" className="guide-quick-text">
        <SolarIcon name="info" size={16} />
        <span>اکانت قانونی چیست؟</span>
      </Link>
    </nav>
  );
}
