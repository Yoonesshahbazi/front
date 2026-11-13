import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import JsonLd from '../../components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from '../../utils/jsonld';

const FAQ = [
  {
    q: 'اکانت قانونی چیست؟',
    a: 'اکانتی است که از مسیر فروشگاه‌های واقعی و با ظرفیت شفاف عرضه می‌شود؛ در مقابل گزینه‌های مبهم یا غیررسمی که ریسک قطع دسترسی و پشتیبانی ضعیف دارند.',
  },
  {
    q: 'اکانت قانونی فقط برای پلی‌استیشن است؟',
    a: 'خیر. مفهوم مسیر شفاف خرید برای پلی‌استیشن و ایکس‌باکس یکسان است. در Coremega هر دو کنسول را می‌توانید مقایسه کنید؛ جزئیات ظرفیت ۱/۲/۳ بیشتر برای اکانت پلی‌استیشن رایج است.',
  },
  {
    q: 'Coremega اکانت می‌فروشد؟',
    a: 'خیر. Coremega شبکه معرفی مشتری به فروشگاه‌ها و مراکز نصب بازی است. قیمت و موجودی را بین فروشگاه‌ها می‌بینید و خرید را در سایت همان فروشگاه انجام می‌دهید.',
  },
  {
    q: 'چرا قیمت اکانت قانونی بین فروشگاه‌ها فرق دارد؟',
    a: 'نوع ظرفیت، موجودی لحظه‌ای، سیاست هر فروشگاه و زمان همگام‌سازی قیمت‌ها باعث اختلاف می‌شود. جدول مقایسه همین اختلاف را شفاف می‌کند.',
  },
  {
    q: 'قبل از خرید اکانت قانونی چه چیزی را چک کنم؟',
    a: 'نوع ظرفیت (در پلی‌استیشن معمولاً ۱/۲/۳)، موجودی، شرایط فروشگاه و قیمت نهایی را در صفحهٔ محصول همان فروشگاه دوباره بررسی کنید.',
  },
];

const STEPS = [
  {
    n: '۱',
    title: 'ظرفیت را بشناسید',
    body: 'برای پلی‌استیشن، ظرفیت ۱/۲/۳ تجربهٔ آنلاین و آفلاین را عوض می‌کند.',
    to: '/guides/ps-account-capacities',
    cta: 'راهنمای ظرفیت‌ها',
  },
  {
    n: '۲',
    title: 'قیمت را مقایسه کنید',
    body: 'بازی را در کاتالوگ پیدا کنید و جدول فروشگاه‌های واقعی را یک‌جا ببینید.',
    to: '/games',
    cta: 'کاتالوگ آنلاین',
  },
  {
    n: '۳',
    title: 'در فروشگاه بخرید',
    body: 'با لینک مشاهده در فروشگاه خرید را آنجا تکمیل کنید؛ Coremega واسط فروش نیست.',
    to: '/about',
    cta: 'مدل Coremega',
  },
];

const PILLARS = [
  {
    title: 'مسیر شفاف',
    body: 'فروشگاه مشخص، ظرفیت مشخص، خرید در همان سایت فروشگاه.',
  },
  {
    title: 'مقایسه بدون دستکاری',
    body: 'ارزان‌ترین قیمت واقعی نمایش داده می‌شود؛ درآمد از رفرال است نه جابه‌جایی رتبه.',
  },
  {
    title: 'تصمیم قبل از پرداخت',
    body: 'ظرفیت و شرایط را اینجا می‌سنجید، بعد در فروشگاه پرداخت می‌کنید.',
  },
];

export default function LegalPsAccounts() {
  return (
    <div className="page about-page guide-landing">
      <Seo
        title="اکانت قانونی چیست | خرید و مقایسه قیمت"
        description="اکانت قانونی یعنی مسیر خرید شفاف از فروشگاه واقعی. در Coremega قیمت و ظرفیت اکانت قانونی پلی‌استیشن و ایکس‌باکس را قبل از خرید مقایسه کنید."
        path="/guides/legal-ps-accounts"
      />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'خانه', url: '/' },
            { name: 'اکانت قانونی', url: '/guides/legal-ps-accounts' },
          ]),
          faqJsonLd(FAQ),
        ]}
      />

      <header className="guide-hero">
        <p className="guide-kicker">راهنمای خرید</p>
        <h1>اکانت قانونی چیست؟</h1>
        <p className="lead guide-hero-lead">
          وقتی «اکانت قانونی» را سرچ می‌کنید، دنبال مسیر شفاف خرید هستید — نه ارزان‌ترین
          عدد مبهم. اینجا یعنی فروشگاه واقعی، ظرفیت مشخص، و مقایسهٔ قیمت قبل از پرداخت.
        </p>
        <div className="guide-hero-actions">
          <Link to="/games" className="btn-accent">
            مقایسه قیمت اکانت قانونی
          </Link>
          <Link to="/guides/kharid-account-ps5" className="btn-plain">
            خرید اکانت PS5
          </Link>
          <Link to="/guides/ps-account-capacities" className="btn-plain">
            ظرفیت ۱، ۲ و ۳
          </Link>
          <Link to="/landing/gta6" className="btn-plain">
            ویژه جی‌تی‌ای ۶
          </Link>
          <Link to="/guides/fc-27" className="btn-plain">
            فیفا ۲۷
          </Link>
        </div>
      </header>

      <section className="about-section guide-pillars" aria-label="چرا اکانت قانونی">
        <h2 className="visually-hidden">چرا اکانت قانونی مهم است</h2>
        <div className="guide-pillar-grid">
          {PILLARS.map((item) => (
            <article key={item.title} className="guide-pillar-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>چرا «قانونی» مهم است</h2>
        <p>
          در اکانت قانونی معمولاً می‌دانید چه ظرفیتی می‌گیرید، فروشگاه کیست و خرید کجا
          انجام می‌شود. گزینه‌های غیرشفاف ممکن است ارزان‌تر به نظر برسند، اما ریسک قطع
          دسترسی، پشتیبانی ضعیف یا شرایط نامشخص دارند.
        </p>
        <p>
          Coremega فقط فروشگاه‌ها و آفرهایی را کنار هم می‌چیند که در کاتالوگ همگام
          شده‌اند تا قبل از خرید، قیمت و ظرفیت را یک‌جا ببینید — برای پلی‌استیشن و
          ایکس‌باکس.
        </p>
        <p>
          برای جی‌تی‌ای ۶ مسیر مشخص است: ادیشن و ظرفیت در{' '}
          <Link to="/landing/gta6" className="link-accent">
            راهنمای GTA 6
          </Link>
          ، بعد{' '}
          <Link to="/game/ps-gta6" className="link-accent">
            جدول قیمت اکانت قانونی
          </Link>
          ، خرید در سایت فروشگاه آنلاین.
        </p>
      </section>

      <section className="about-section">
        <h2>مسیر پیشنهادی خرید</h2>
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
        <h2>Coremega چه نقشی دارد</h2>
        <ul className="about-list">
          <li>
            <strong>شبکه معرفی است، فروشنده نیست</strong> — خرید در سایت فروشگاه انجام
            می‌شود.
          </li>
          <li>
            <strong>ظرفیت‌ها را شفاف می‌کند</strong> — در پلی‌استیشن ظرفیت ۱، ۲ و ۳ را
            جدا می‌بینید.
          </li>
          <li>
            <strong>رتبهٔ قیمت دستکاری نمی‌شود</strong> — ارزان‌ترین قیمت واقعی نمایش
            داده می‌شود؛ درآمد از مدل رفرال است.
          </li>
        </ul>
      </section>

      <section className="about-section">
        <h2>سوالات پرتکرار</h2>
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
        <h2>ادامه مسیر</h2>
        <p className="guide-closing-lead">
          آماده‌اید قیمت را ببینید؟ از کاتالوگ شروع کنید یا اول ظرفیت را یاد بگیرید.
        </p>
        <div className="guide-hero-actions">
          <Link to="/games" className="btn-accent">
            شروع مقایسه
          </Link>
          <Link to="/games/physical" className="btn-plain">
            فروشگاه حضوری
          </Link>
          <Link to="/blog" className="btn-plain">
            راهنماهای خرید در بلاگ
          </Link>
        </div>
      </section>
    </div>
  );
}
