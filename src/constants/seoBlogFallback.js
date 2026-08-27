/**
 * Front failsafe for original SEO posts if production API has not been seeded yet.
 * API remains source of truth when the detail request succeeds.
 */
export const SEO_BLOG_FALLBACKS = {
  'khabar-gta-6-gameplay-netflix': {
    slug: 'khabar-gta-6-gameplay-netflix',
    title: 'GTA 6 Extended Look: eight systems',
    titleFa: 'هشت سیستم GTA 6 که نگاه تمدیدشده نت‌فلیکس نشان داد',
    excerptFa:
      'نگاه تمدیدشده رسمی GTA 6 روی نت‌فلیکس آمد: حدود ۲۶ دقیقه گیم‌پلی از PS5. اینجا هشت سیستمی را جدا می‌کنیم که نحوه بازی را نسبت به GTA 5 عوض می‌کند.',
    coverImage: '/media/blog-media/gta6-netflix-cover.jpg',
    sourceUrl: 'https://coremega.ir/original/khabar-gta-6-gameplay-netflix',
    publishedAt: '2026-08-28T00:00:00+03:30',
    isPublished: true,
    isIndexable: true,
    bodyFa: `
<section class="blog-story" aria-label="هشت سیستم GTA 6 از نگاه تمدیدشده نت‌فلیکس">
<p class="blog-story-kicker">خبر · GTA 6 · نت‌فلیکس</p>
<p class="blog-lead">راکستار ویدیوی رسمی <strong>Grand Theft Auto VI: An Extended Look</strong> را ۲۷ اوت ۲۰۲۶ اول روی نت‌فلیکس گذاشت. حدود ۲۶ دقیقه است. ضبط از <strong>PS5</strong>.</p>
<p class="blog-story-punch"><strong>هشت سیستم: جفت Jason و Lucia، دنیای زنده، Wanted شش‌ستاره، دزدی ماشین با Waink، Combat و Focus، Criminal Profile، فعالیت فرعی، و Vice City زنده.</strong></p>
<h2>دو قهرمان به‌عنوان یک واحد</h2>
<p>لوسیا و جیسون یک واحد کنترل‌پذیرند، نه دو کمپین جدا. وقتی با هم‌اند تعویض آنی است.</p>
<h2>تعامل با دنیا</h2>
<p>نگه داشتن تریگر و پرامپت زمینه‌ای؛ همان لایهٔ Red Dead Redemption 2 در Vice City.</p>
<h2>پلیس و سیستم Wanted</h2>
<p>شش ستاره برگشته. هویت زیر ستاره‌ها می‌ماند. فرار یعنی عوض کردن شکل.</p>
<h2>دزدی ماشین با Waink</h2>
<p>اپ Waink قفل، آلارم، ترکر، ارزش فروش و نوع ابزار را می‌گوید.</p>
<h2>مبارزه و سیستم Focus</h2>
<p>Focus زمان را کند می‌کند و نقاط ضعف را نشان می‌دهد. دنیا فقط تو را مسلح نکرده.</p>
<h2>Criminal Profile</h2>
<p>جدا از رابطه است. مسیر اجباری خوب و بد ندارد.</p>
<h2>فعالیت‌های فرعی</h2>
<p>مینی‌گیم آمار کاراکتر را تغذیه می‌کند؛ وقت‌کشی خالی نیست.</p>
<h2>Vice City زنده</h2>
<p>ترافیک و کلاب متراکم است. شبکه اجتماعی داخل بازی کار می‌کند.</p>
<p>مسیر خرید عوض نشده. ادیشن و ظرفیت را مشخص کن، بعد قیمت فروشگاه را همان روز ببین. کورمگا اکانت نمی‌فروشد.</p>
<ul>
<li><a href="/game/ps-gta6">مقایسه قیمت اکانت قانونی GTA 6</a></li>
<li><a href="/landing/gta6">لندینگ جی‌تی‌ای ۶</a></li>
<li><a href="/blog/gheymat-account-gta-6">مقاله کمپین — تاریخ تا قیمت</a></li>
</ul>
</section>
`.trim(),
  },
};

export function getSeoBlogFallback(slug) {
  return SEO_BLOG_FALLBACKS[String(slug || '')] || null;
}
