import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../../utils/jsonld';

const PATH = '/guides/kharid-account-ps5';

const FAQ = [
  {
    q: 'خرید اکانت PS5 یعنی چه؟',
    a: 'یعنی تهیهٔ اکانت قانونی بازی پلی‌استیشن ۵ از فروشگاه واقعی، با ظرفیت مشخص. در Coremega قیمت فروشگاه‌ها را مقایسه می‌کنید و خرید را در سایت همان فروشگاه تمام می‌کنید.',
  },
  {
    q: 'خرید اکانت قانونی PS5 با اکانت هکی چه فرقی دارد؟',
    a: 'اکانت قانونی از مسیر فروشگاه شفاف می‌آید و ظرفیت و پشتیبانی مشخص دارد. گزینهٔ مبهم یا هکی ممکن است ارزان‌تر دیده شود، اما ریسک قطع دسترسی و بن کنسول دارد.',
  },
  {
    q: 'برای خرید اکانت PS5 کدام ظرفیت را بگیرم؟',
    a: 'ظرفیت ۱ فقط آفلاین است. ظرفیت ۲ آنلاین و آفلاین است و برای بیشتر گیمرها مناسب‌تر است. ظرفیت ۳ فقط آنلاین است و معمولاً ارزان‌تر.',
  },
  {
    q: 'قیمت خرید اکانت PS5 را از کجا مقایسه کنم؟',
    a: 'در کاتالوگ Coremega بازی را باز کنید، ظرفیت را فیلتر کنید و جدول فروشگاه‌های همگام‌شده را ببینید. رتبهٔ قیمت دستکاری نمی‌شود.',
  },
  {
    q: 'Coremega اکانت PS5 می‌فروشد؟',
    a: 'خیر. شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. لینک «مشاهده در فروشگاه» شما را به صفحهٔ محصول همان فروشگاه می‌برد.',
  },
];

const STEPS = [
  {
    n: '۱',
    title: 'ظرفیت را انتخاب کنید',
    body: 'قبل از خرید اکانت PS5 مشخص کنید آفلاین می‌خواهید، آنلاین، یا هر دو.',
    to: '/guides/ps-account-capacities',
    cta: 'ظرفیت ۱، ۲ و ۳',
  },
  {
    n: '۲',
    title: 'قیمت را مقایسه کنید',
    body: 'بازی را در کاتالوگ پلی‌استیشن پیدا کنید و قیمت فروشگاه‌های واقعی را یک‌جا ببینید.',
    to: '/games',
    cta: 'کاتالوگ بازی‌های PS5',
  },
  {
    n: '۳',
    title: 'در فروشگاه بخرید',
    body: 'با لینک مستقیم به صفحهٔ محصول بروید و پرداخت را آنجا انجام دهید.',
    to: '/guides/legal-ps-accounts',
    cta: 'اکانت قانونی چیست؟',
  },
];

const POPULAR = [
  { to: '/game/ps-gta6', label: 'Grand Theft Auto VI / جی‌تی‌ای ۶' },
  { to: '/game/ps-spiderman2', label: 'Marvel’s Spider-Man 2' },
  { to: '/game/ps-battlefield-6', label: 'Battlefield 6' },
  { to: '/game/ps-borderlands4', label: 'Borderlands 4' },
  { to: '/game/ps-ea-fc-27', label: 'فیفا ۲۷ (FC 27)' },
  { to: '/game/ps-call-of-duty-black-ops-7', label: 'Call of Duty: Black Ops 7' },
  { to: '/game/ps-ghost-of-yotei', label: 'Ghost of Yotei' },
  { to: '/game/ps-resident-evil-requiem', label: 'Resident Evil Requiem' },
];

export default function KharidAccountPs5() {
  return (
    <div className="page about-page guide-landing">
      <Seo
        title="خرید اکانت PS5 | مقایسه قیمت قانونی | Coremega"
        description="خرید اکانت PS5 را قبل از پرداخت مقایسه کنید: قیمت اکانت قانونی پلی‌استیشن ۵، ظرفیت ۱ و ۲ و ۳، و لینک فروشگاه‌های واقعی در Coremega."
        path={PATH}
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'خرید اکانت PS5',
            url: `https://coremega.ir${PATH}`,
            inLanguage: 'fa-IR',
            description:
              'راهنمای خرید اکانت قانونی PS5 و مقایسه قیمت فروشگاه‌های واقعی.',
            isPartOf: { '@type': 'WebSite', name: 'Coremega', url: 'https://coremega.ir' },
          },
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'خرید اکانت PS5', url: PATH },
          ]),
          faqJsonLd(FAQ),
        ]}
      />

      <header className="guide-hero">
        <p className="guide-kicker">راهنمای خرید · پلی‌استیشن ۵</p>
        <h1>خرید اکانت PS5</h1>
        <p className="lead guide-hero-lead">
          اگر دنبال <strong>خرید اکانت PS5</strong> هستید، اول قیمت و ظرفیت را مقایسه
          کنید بعد بخرید. Coremega فروشگاه نیست؛ قیمت اکانت قانونی پلی‌استیشن ۵ را بین
          فروشگاه‌های واقعی یک‌جا نشان می‌دهد تا ارزان‌ترین عدد مبهم را با مسیر شفاف
          عوض کنید.
        </p>
        <div className="guide-hero-actions">
          <Link to="/games" className="btn-accent">
            مقایسه قیمت بازی‌های PS5
          </Link>
          <Link to="/guides/ps-account-capacities" className="btn-plain">
            ظرفیت ۱، ۲ و ۳
          </Link>
        </div>
      </header>

      <section className="about-section">
        <h2>خرید اکانت قانونی PS5 یعنی چه؟</h2>
        <p>
          در ایران «خرید اکانت PS5» معمولاً یعنی اکانت قانونی بازی پلی‌استیشن ۵ با
          ظرفیت مشخص — نه دیسک فیزیکی و نه گزینهٔ هکی. فروشگاه بازی را از PSN می‌خرد
          و با ظرفیت ۱، ۲ یا ۳ در اختیارتان می‌گذارد.
        </p>
        <p>
          فرق مهم این است که شما باید بدانید <em>از کدام فروشگاه</em> و با{' '}
          <em>کدام ظرفیت</em> می‌خرید. بدون این دو مورد، مقایسهٔ قیمت بی‌معنی است.
          توضیح کامل مسیر شفاف:{' '}
          <Link to="/guides/legal-ps-accounts" className="link-accent">
            اکانت قانونی چیست؟
          </Link>
        </p>
      </section>

      <section className="about-section">
        <h2>قبل از خرید اکانت PS5 این سه چیز را چک کنید</h2>
        <ol className="guide-steps">
          {STEPS.map((step) => (
            <li key={step.n} className="guide-step">
              <span className="guide-step-n" aria-hidden="true">
                {step.n}
              </span>
              <div className="guide-step-body">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <Link to={step.to} className="link-accent">
                  {step.cta}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section">
        <h2>ظرفیت اکانت PS5: ۱، ۲ یا ۳؟</h2>
        <p>
          قیمت خرید اکانت PS5 بدون ظرفیت گمراه‌کننده است. همان بازی در ظرفیت ۲ گران‌تر
          از ظرفیت ۳ دیده می‌شود؛ چون تجربه فرق دارد.
        </p>
        <ul className="about-list">
          <li>
            <strong>ظرفیت ۱</strong> — فقط آفلاین. برای تجربهٔ کوتاه آفلاین؛ با اینترنت
            ممکن است محدود شود.
          </li>
          <li>
            <strong>ظرفیت ۲</strong> — آنلاین و آفلاین. پیشنهاد اصلی بیشتر خریدهای اکانت
            PS5.
          </li>
          <li>
            <strong>ظرفیت ۳</strong> — فقط آنلاین. معمولاً ارزان‌تر؛ به اینترنت وابسته
            است.
          </li>
        </ul>
        <p>
          جزئیات و مثال‌ها در{' '}
          <Link to="/guides/ps-account-capacities" className="link-accent">
            راهنمای ظرفیت اکانت پلی‌استیشن
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>قیمت خرید اکانت PS5 را چطور مقایسه کنیم؟</h2>
        <p>
          Coremega جدول فروشگاه را برای هر بازی پلی‌استیشن می‌سازد. ارزان‌ترین قیمت
          واقعی همان ظرفیت را می‌بینید — رتبه با پول جابه‌جا نمی‌شود. بعد با «مشاهده در
          فروشگاه» خرید اکانت PS5 را در سایت همان فروشنده تمام می‌کنید.
        </p>
        <p>
          نزدیک انتشار بازی‌های بزرگ، قیمت ساعت‌به‌ساعت عوض می‌شود. زمان همگام‌سازی روی
          صفحهٔ هر بازی مشخص است. چک‌لیست کوتاه قبل از پرداخت:{' '}
          <Link to="/blog/checklist-kharid-account-ghanooni" className="link-accent">
            چک‌لیست خرید اکانت قانونی
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>بازی‌های پرطرفدار برای خرید اکانت PS5</h2>
        <p>
          از این صفحات وارد مقایسه قیمت شوید؛ هر کدام جدول فروشگاه و ظرفیت همان بازی
          را دارد. برای جی‌تی‌ای ۶ مسیر کامل خرید قانونی — ادیشن، ظرفیت، جدول — در{' '}
          <Link to="/landing/gta6" className="link-accent">
            راهنمای جی‌تی‌ای ۶
          </Link>{' '}
          است.
        </p>
        <ul className="about-list">
          {POPULAR.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="link-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          بقیهٔ کاتالوگ:{' '}
          <Link to="/games" className="link-accent">
            همه بازی‌های آنلاین
          </Link>
          .
        </p>
      </section>

      <section className="about-section">
        <h2>سوالات پرتکرار خرید اکانت PS5</h2>
        <dl className="about-faq">
          {FAQ.map((item) => (
            <div key={item.q} className="about-faq-item">
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-section guide-closing">
        <h2>شروع مقایسه</h2>
        <p className="guide-closing-lead">
          خرید اکانت PS5 را از قیمت و ظرفیت شروع کنید، نه از اولین تبلیغ. کاتالوگ را باز
          کنید و فروشگاه را خودتان انتخاب کنید.
        </p>
        <div className="guide-hero-actions">
          <Link to="/games" className="btn-accent">
            رفتن به کاتالوگ PS5
          </Link>
          <Link to="/landing/gta6" className="btn-plain">
            ویژه جی‌تی‌ای ۶
          </Link>
          <Link to="/about" className="btn-plain">
            مدل Coremega
          </Link>
        </div>
      </section>
    </div>
  );
}
