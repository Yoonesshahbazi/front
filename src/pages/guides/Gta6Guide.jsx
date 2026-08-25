import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import Gta6Countdown from '../../components/Gta6Countdown';
import { breadcrumbJsonLd, faqJsonLd, howToJsonLd, organizationJsonLd } from '../../utils/jsonld';

const FAQ = [
  {
    q: 'جی‌تی‌ای ۶ کی منتشر می‌شود؟',
    a: 'طبق اعلام رسمی Rockstar، تاریخ انتشار ۱۹ نوامبر ۲۰۲۶ (حدود ۲۸ آبان ۱۴۰۵) روی PS5 و Xbox Series X|S است.',
  },
  {
    q: 'قیمت اکانت قانونی GTA 6 را از کجا ببینم؟',
    a: 'در صفحهٔ مقایسه قیمت Coremega برای Grand Theft Auto VI / GTA VI فروشگاه‌های همگام‌شده را یک‌جا می‌بینید. خرید در سایت همان فروشگاه انجام می‌شود. عدد دلاری ادیشن با قیمت تومان فروشگاه‌ها یکی نیست.',
  },
  {
    q: 'GTA 6 و GTA VI و جی تی ای 6 یکی هستند؟',
    a: 'بله. جی‌تی‌ای ۶، جی تی ای 6، GTA 6 و GTA VI همه به یک بازی اشاره دارند: Grand Theft Auto VI.',
  },
  {
    q: 'استاندارد بگیرم یا Ultimate؟',
    a: 'نسخهٔ استاندارد ۷۹.۹۹ دلار داستان اصلی را دارد. Ultimate Edition با ۹۹.۹۹ دلار محتوای اضافه (خودرو، سلاح، لباس و مأموریت انحصاری) می‌دهد. بعداً می‌شود با حدود ۲۰ دلار ارتقا داد. اسم ادیشن را در آفر فروشگاه بخوان.',
  },
  {
    q: 'نسخه PC بازی GTA 6 کی می‌آید؟',
    a: 'روی تاریخ لانچ کنسول‌ها نمی‌آید. Rockstar هنوز تاریخ PC اعلام نکرده. صفحهٔ قیمت Coremega برای اکانت قانونی پلی‌استیشن است.',
  },
  {
    q: 'Coremega اکانت GTA 6 می‌فروشد؟',
    a: 'خیر. Coremega مقایسه‌گر قیمت است؛ رتبهٔ قیمت دستکاری نمی‌شود و خرید در فروشگاه انجام می‌شود.',
  },
  {
    q: 'قبل از خرید اکانت قانونی GTA 6 چه چیزی را چک کنم؟',
    a: 'نوع ظرفیت (۱/۲/۳ در پلی‌استیشن)، موجودی، اسم ادیشن (استاندارد یا آلتیمیت) و شرایط فروشگاه را قبل از پرداخت دوباره ببینید.',
  },
];

const HOT_NEWS = [
  {
    title: 'پس‌فردا GTA 6 روی نت‌فلیکس',
    body: '۲۷ اوت نگاه تمدیدشده رسمی؛ لیک سایبرلیک این برنامه را کنسل نکرد. ساعت ایران اینجاست.',
    to: '/blog/khabar-gta-6-netflix-pasfarda',
    cta: 'خواندن خبر',
    image: '/media/blog-media/gta6-netflix-cover.jpg',
    imageAlt: 'کاور نگاه تمدیدشده GTA 6 روی نت‌فلیکس',
    kicker: 'خبر داغ',
    featured: true,
  },
  {
    title: 'لیک سایبرلیک و تعقیب راکستار',
    body: 'کلیپ گیم‌پلی GTA 6، تهدید انتشار کل بازی، و احضاریه مایکروسافت و دیسکورد.',
    to: '/blog/khabar-gta-6-cyberleek-lik-rockstar',
    cta: 'خبر لیک',
    image: '/blog-media/gta6-cyberleek-cover.jpg',
    imageAlt: 'کاور خبر لیک سایبرلیک و GTA 6',
    kicker: 'لیک',
  },
  {
    title: 'نگاه تمدیدشده نت‌فلیکس — ۲۷ اوت',
    body: 'جزئیات رویداد، لیک هفتهٔ پیش و لینک یادآوری.',
    to: '/blog/gta-6-netflix-extended-look-27-mordad',
    cta: 'خبر نت‌فلیکس',
    image: '/media/blog-media/gta6-netflix-cover.jpg',
    imageAlt: 'کاور نگاه تمدیدشده GTA 6 روی نت‌فلیکس',
    kicker: 'رویداد',
  },
];

const BUY_PATH = [
  {
    n: '۱',
    title: 'ادیشن را مشخص کن',
    body: 'استاندارد ۷۹.۹۹ دلار یا Ultimate ۹۹.۹۹ دلار؛ اسم ادیشن را با آفر فروشگاه یکی کن.',
    to: '#gta6-editions-heading',
    cta: 'استاندارد یا آلتیمیت',
  },
  {
    n: '۲',
    title: 'ظرفیت را انتخاب کن',
    body: 'برای استوری آفلاین معمولاً ۱؛ برای آنلاین و GTA Online معمولاً ۲ یا ۳.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
  {
    n: '۳',
    title: 'قیمت فروشگاه‌ها را مقایسه کن',
    body: 'جدول اکانت قانونی را ببین؛ دلار رسمی با تومان فروشگاه یکی نیست.',
    to: '/game/ps-gta6',
    cta: 'مقایسه قیمت فروشگاه‌ها',
  },
  {
    n: '۴',
    title: 'در فروشگاه بخر',
    body: 'Coremega فروشنده نیست. با «مشاهده در فروشگاه» پرداخت را آنجا تمام کن.',
    to: '/guides/legal-ps-accounts',
    cta: 'اکانت قانونی چیست؟',
  },
];

const BUY_CARDS = [
  {
    title: 'قیمت اکانت قانونی GTA 6',
    body: 'ظرفیت را فیلتر کنید و با «مشاهده در فروشگاه» خرید را در سایت همان فروشگاه تمام کنید.',
    to: '/game/ps-gta6',
    cta: 'صفحه قیمت GTA 6',
  },
  {
    title: 'مقاله کمپین جی‌تی‌ای ۶',
    body: 'اخبار، ظرفیت، مسیر خرید و رصد قیمت اکانت قانونی در یک مطلب.',
    to: '/blog/gheymat-account-gta-6',
    cta: 'خواندن مقاله کمپین',
  },
  {
    title: 'ظرفیت مناسب برای GTA VI',
    body: 'برای تجربه آنلاین/آفلاین معمولاً ظرفیت ۲ مطرح است؛ جزئیات را در راهنمای ظرفیت بخوانید.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
];

const EDITIONS = [
  {
    name: 'استاندارد',
    price: '۷۹.۹۹ دلار',
    note: 'داستان اصلی',
    points: [
      'کمپین تک‌نفره Grand Theft Auto VI',
      'عرضه روی PS5 و Xbox Series X|S',
      'نسخه فیزیکی هم کد دانلود است، نه دیسک کامل بازی',
    ],
  },
  {
    name: 'Ultimate Edition',
    price: '۹۹.۹۹ دلار',
    note: 'محتوای اضافه',
    points: [
      'همان بازی اصلی + خودرو، سلاح، لباس و مأموریت انحصاری',
      '۲۰ دلار گران‌تر از استاندارد',
      'بعد از خرید استاندارد هم می‌شود با حدود ۲۰ دلار ارتقا داد',
    ],
  },
];

function GuideArt({ src, alt, caption, className = '', eager = false }) {
  return (
    <figure className={`guide-gta-art ${className}`.trim()}>
      {src ? (
        <img
          src={src}
          alt={alt}
          width={1120}
          height={630}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : (
        <div className="guide-gta-art-ph" role="img" aria-label={alt} />
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export default function Gta6Guide() {
  const featured = HOT_NEWS.find((item) => item.featured);
  const restNews = HOT_NEWS.filter((item) => item.featured !== true);

  return (
    <div className="page about-page guide-landing guide-landing--gta">
      <Seo
        title="جی‌تی‌ای ۶ (GTA 6 / GTA VI) | قیمت اکانت قانونی و زمان انتشار"
        description="جی‌تی‌ای ۶ (GTA 6 / GTA VI): تاریخ ۱۹ نوامبر ۲۰۲۶، استاندارد ۷۹.۹۹ و آلتیمیت ۹۹.۹۹ دلار، PC با تأخیر، قیمت اکانت قانونی و ظرفیت در Coremega."
        path="/guides/gta-6"
        image="/banners/gta-6.webp"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'جی‌تی‌ای ۶', url: '/guides/gta-6' },
          ]),
          faqJsonLd(FAQ),
          howToJsonLd({
            name: 'خرید اکانت قانونی GTA 6 در ایران',
            description:
              'ادیشن و ظرفیت را مشخص کنید، قیمت فروشگاه‌ها را در Coremega مقایسه کنید، خرید را در سایت فروشگاه تمام کنید.',
            path: '/guides/gta-6',
            steps: BUY_PATH.map((step) => ({
              name: step.title,
              text: step.body,
              url: step.to.startsWith('#') ? `/guides/gta-6${step.to}` : step.to,
            })),
          }),
        ]}
      />

      <header className="guide-hero guide-gta-hero">
        <div className="guide-gta-hero-copy">
          <p className="guide-kicker">مسیر خرید قانونی در ایران · تا آبان</p>
          <h1>جی‌تی‌ای ۶ (GTA 6 / GTA VI)</h1>
          <div className="guide-hero-actions">
            <Link to="/game/ps-gta6" className="btn-accent">
              قیمت اکانت GTA 6
            </Link>
            <Link to="/guides/kharid-account-ps5" className="btn-plain">
              خرید اکانت PS5
            </Link>
            <Link to="/guides/legal-ps-accounts" className="btn-plain">
              اکانت قانونی چیست؟
            </Link>
          </div>
        </div>
        <GuideArt
          className="guide-gta-hero-art"
          src="/banners/gta-6.webp"
          alt="بنر جی‌تی‌ای ۶ — وایس سیتی و لوگو GTA VI"
          caption="وایس سیتی · ۱۹ نوامبر ۲۰۲۶"
          eager
        />
      </header>

      <div className="guide-gta-timer" data-testid="gta6-guide-countdown">
        <Gta6Countdown />
      </div>

      <ul className="guide-gta-stats" aria-label="خلاصه جی‌تی‌ای ۶">
        <li>
          <span>تاریخ عرضه</span>
          <strong>۱۹ نوامبر ۲۰۲۶</strong>
          <em>۲۸ آبان ۱۴۰۵</em>
        </li>
        <li>
          <span>پلتفرم لانچ</span>
          <strong>PS5 و Xbox</strong>
          <em>Series X|S · PC بعداً</em>
        </li>
        <li>
          <span>ادیشن رسمی</span>
          <strong>۷۹.۹۹ و ۹۹.۹۹ دلار</strong>
          <em>استاندارد و آلتیمیت</em>
        </li>
      </ul>

      <section className="about-section" aria-labelledby="gta6-buy-path-heading">
        <h2 id="gta6-buy-path-heading">مسیر خرید قانونی GTA 6 در ایران</h2>
        <p>
          مرجع Coremega فروش آگهی نیست. ادیشن و ظرفیت را همین‌جا مشخص می‌کنید، قیمت را در
          جدول می‌بینید، خرید را در فروشگاه تمام می‌کنید.
        </p>
        <ol className="guide-steps">
          {BUY_PATH.map((step) => (
            <li key={step.n} className="guide-step">
              <span className="guide-step-n" aria-hidden="true">
                {step.n}
              </span>
              <div className="guide-step-body">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {step.to.startsWith('#') ? (
                  <a href={step.to} className="link-accent">
                    {step.cta}
                  </a>
                ) : (
                  <Link to={step.to} className="link-accent">
                    {step.cta}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section guide-gta-hot" aria-label="خبرهای GTA 6">
        <h2>خبر داغ</h2>
        {featured ? (
          <Link to={featured.to} className="guide-gta-feature">
            <GuideArt
              src={featured.image}
              alt={featured.imageAlt}
              caption="نگاه تمدیدشده نت‌فلیکس — تصویر جلد خبر"
            />
            <div className="guide-gta-feature-copy">
              <p className="guide-gta-kicker">{featured.kicker}</p>
              <h3>{featured.title}</h3>
              <p>{featured.body}</p>
              <span className="link-accent">{featured.cta}</span>
            </div>
          </Link>
        ) : null}
        <div className="guide-gta-news-grid">
          {restNews.map((item) => (
            <Link key={item.to} to={item.to} className="guide-gta-news-card">
              <GuideArt src={item.image} alt={item.imageAlt} />
              <p className="guide-gta-kicker">{item.kicker}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="link-accent">{item.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="gta6-editions-heading">
        <h2 id="gta6-editions-heading">نسخه استاندارد یا Ultimate؟</h2>
        <p>
          راکستار دو نسخه اعلام کرده. قیمت زیر <strong>دلار رسمی</strong> است، نه قیمت
          تومان فروشگاه‌های ایران. اسم ادیشن را در{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت GTA 6
          </Link>{' '}
          با آفر فروشگاه یکی کنید.
        </p>
        <div className="guide-gta-edition-grid">
          {EDITIONS.map((item) => (
            <article key={item.name} className="guide-gta-edition">
              <p className="guide-gta-kicker">{item.note}</p>
              <h3>{item.name}</h3>
              <p className="guide-gta-edition-price">{item.price}</p>
              <ul className="about-list">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <ul className="about-list">
          <li>
            پاداش پیش‌خرید / خرید تا <strong>۲۰ نوامبر ۲۰۲۶</strong> (۲۹ آبان ۱۴۰۵): بسته{' '}
            <strong>Vintage Vice City Pack</strong> برای هر دو نسخه.
          </li>
          <li>
            جزئیات خرید و ظرفیت را در{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              مقاله کمپین جی‌تی‌ای ۶
            </Link>{' '}
            ببینید.
          </li>
        </ul>
      </section>

      <section className="about-section" aria-labelledby="gta6-pc-heading">
        <h2 id="gta6-pc-heading">نسخه PC همزمان منتشر نمی‌شود</h2>
        <p>
          لانچ ۱۹ نوامبر فقط <strong>PlayStation 5</strong> و{' '}
          <strong>Xbox Series X|S</strong> است. Rockstar هنوز تاریخ PC نداده؛ شایعهٔ ماه
          و سال را مبنای خرید نگذارید. اگر اکانت قانونی پلی‌استیشن می‌خواهید، مسیر همان{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            صفحه قیمت
          </Link>{' '}
          است.
        </p>
      </section>

      <section className="about-section" aria-labelledby="gta6-netflix-heading">
        <h2 id="gta6-netflix-heading">تریلر و نگاه تمدیدشده نت‌فلیکس</h2>
        <p>
          رویداد رسمی <strong>Grand Theft Auto VI: An Extended Look</strong> روز{' '}
          <strong>۲۷ آگوست ۲۰۲۶</strong> است. جدول به وقت ایران، مطابق{' '}
          <Link to="/blog/gta-6-netflix-extended-look-27-mordad" className="link-accent">
            مقاله نگاه تمدیدشده
          </Link>
          :
        </p>
        <div className="guide-gta-table-wrap">
          <table className="guide-gta-table">
            <caption className="visually-hidden">زمان پخش نگاه تمدیدشده GTA 6 به وقت ایران</caption>
            <thead>
              <tr>
                <th scope="col">کجا</th>
                <th scope="col">زمان به وقت ایران</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">نت‌فلیکس (انحصاری حدود ۶ ساعت)</th>
                <td>۲۷ اوت، ۲۲:۳۰ — شب پنجشنبه</td>
              </tr>
              <tr>
                <th scope="row">یوتیوب و سایت راکستار (عمومی)</th>
                <td>۲۸ اوت، ۴:۳۰ — صبح جمعه</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="about-list">
          <li>
            تریلرهای رسمی و صفحهٔ بازی:{' '}
            <a
              href="https://www.rockstargames.com/VI"
              rel="noopener noreferrer"
              target="_blank"
            >
              rockstargames.com/VI
            </a>
          </li>
          <li>
            از تریلرها تا الان چه درآمده:{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              مقاله کمپین
            </Link>
          </li>
        </ul>
      </section>

      <section className="about-section guide-gta-split">
        <div>
          <h2>زمان انتشار GTA 6</h2>
          <p>
            طبق اعلام Rockstar، تاریخ رسمی <strong>Grand Theft Auto VI</strong>{' '}
            <strong>۱۹ نوامبر ۲۰۲۶</strong> است — حدود <strong>۲۸ آبان ۱۴۰۵</strong> روی
            پلی‌استیشن ۵ و ایکس‌باکس Series. جزئیات خبر و مسیر خرید را در{' '}
            <Link to="/blog/gheymat-account-gta-6" className="link-accent">
              مقاله کمپین جی‌تی‌ای
            </Link>{' '}
            ببینید.
          </p>
        </div>
        <GuideArt
          src="/blog-media/gta6-cyberleek-banner.jpg"
          alt="بنر سایبرلیک و فضای Vice City برای جی‌تی‌ای ۶"
          caption="بنر سایبرلیک · فضای Vice City"
        />
      </section>

      <section className="about-section">
        <h2>قیمت اکانت قانونی GTA VI را چطور ببینیم؟</h2>
        <p>
          Coremega فروشنده نیست. وقتی فروشگاه‌ها آفر اکانت قانونی برای{' '}
          <strong>GTA 6</strong> ثبت کنند، در صفحهٔ{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            قیمت اکانت Grand Theft Auto VI
          </Link>{' '}
          جدول مقایسه را می‌بینید، ظرفیت را فیلتر می‌کنید و با «مشاهده در فروشگاه» خرید را
          آنجا تمام می‌کنید.
        </p>
        <div className="guide-pillar-grid guide-gta-buy-grid">
          {BUY_CARDS.map((item) => (
            <article key={item.title} className="guide-pillar-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link to={item.to} className="link-accent">
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
        <ul className="about-list">
          <li>
            بازی اصلی کاتالوگ: <Link to="/game/ps-gta6">ps-gta6</Link> — Grand Theft Auto
            VI / جی‌تی‌ای ۶
          </li>
          <li>
            اگر آفر جدا برای استاندارد و آلتیمیت آمد، اسم ادیشن را بخوان و قیمت را جدا
            مقایسه کنید — ۷۹.۹۹ و ۹۹.۹۹ دلار قیمت بین‌المللی است، نه تومان فروشگاه.
          </li>
          <li>
            قبل از پرداخت، ظرفیت و شرایط همان فروشگاه را دوباره چک کنید —{' '}
            <Link to="/blog/checklist-kharid-account-ghanooni" className="link-accent">
              چک‌لیست خرید اکانت قانونی
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>سوالات پرتکرار</h2>
        <dl className="about-faq guide-gta-faq">
          {FAQ.map((item) => (
            <div key={item.q} className="about-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-section guide-closing guide-gta-closing">
        <h2>ادامه مسیر</h2>
        <p className="guide-closing-lead">
          مسیر خرید قانونی GTA 6 در ایران همین است: ادیشن، ظرفیت، جدول قیمت، خرید در
          فروشگاه. صفحه قیمت را بوکمارک کنید.
        </p>
        <div className="guide-hero-actions">
          <Link to="/game/ps-gta6" className="btn-accent">
            رفتن به قیمت GTA 6
          </Link>
          <Link to="/blog" className="btn-plain">
            همه راهنماهای خرید
          </Link>
          <Link to="/games" className="btn-plain">
            کاتالوگ بازی‌ها
          </Link>
        </div>
      </section>
    </div>
  );
}
