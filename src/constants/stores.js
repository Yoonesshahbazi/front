/** Online store hubs featured on Coremega (slug = Store.id). */
export const FEATURED_ONLINE_STORES = [
  {
    id: 'dragonshop',
    name: 'Dragon Shop',
    nameFa: 'دراگون شاپ',
    logo: '/stores/dragonshop.png',
  },
  {
    id: 'hajigame',
    name: 'HajiGame',
    nameFa: 'حاجی گیم',
    logo: '/stores/hajigame.png',
  },
  {
    id: 'halagame',
    name: 'HalaGame',
    nameFa: 'حالا گیم',
    logo: '/stores/halagame.png',
  },
  {
    id: 'nakhlmarket',
    name: 'Nakhl Market',
    nameFa: 'نخل مارکت',
    logo: '/stores/nakhlmarket.png',
  },
  {
    id: 'yungcenter',
    name: 'Yung Center',
    nameFa: 'یانگ سنتر',
    logo: '/stores/yungcenter.png',
  },
];

export const FEATURED_STORE_IDS = FEATURED_ONLINE_STORES.map((s) => s.id);
