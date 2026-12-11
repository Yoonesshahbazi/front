import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { unwrapList } from '../utils/pagination';
import { shortBlogTitle } from '../utils/blogTitle';

const GTA6_IDS = new Set([
  'ps-gta6',
  'ps-gta-vi',
  'ps-gta-vi-standard-edition',
  'ps-gta-vi-ultimate-edition',
]);

const FC27_IDS = new Set(['ps-ea-fc-27']);
const DAWNWALKER_IDS = new Set(['ps-the-blood-of-dawnwalker']);
const BF6_IDS = new Set(['ps-battlefield-6']);

function tokensFromGame(game) {
  const raw = [game?.title, game?.titleFa, game?.id]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const parts = raw
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/[\s/_-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3 && t !== 'the' && t !== 'and' && t !== 'ps5' && t !== 'ps4');
  // keep distinctive tokens; drop generic
  const ban = new Set(['game', 'بازی', 'اکانت', 'قانونی', 'قیمت', 'grand', 'theft', 'auto']);
  const base = parts.filter((t) => !ban.has(t));
  if (GTA6_IDS.has(game?.id) || /gta\s*6|gta\s*vi|جی.?تی.?ای\s*۶/.test(raw)) {
    base.push('gta', 'gta6', 'جی‌تی‌ای', 'وی');
  }
  if (FC27_IDS.has(game?.id) || /fc\s*27|fifa\s*27|فیفا/.test(raw)) {
    base.push('fc', 'fifa', 'فیفا', 'fc27');
  }
  return [...new Set(base)].slice(0, 10);
}

function scorePost(post, tokens) {
  const hay = `${post.titleFa || ''} ${post.title || ''} ${post.excerptFa || ''} ${post.excerpt || ''}`.toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (hay.includes(t)) score += t.length >= 5 ? 2 : 1;
  }
  return score;
}

export default function RelatedBlogLinks({ game, limit = 3 }) {
  const [posts, setPosts] = useState([]);
  const tokens = useMemo(() => tokensFromGame(game), [game]);

  useEffect(() => {
    let alive = true;
    api
      .getBlogPosts({ page: 1, pageSize: 40 })
      .then((data) => {
        if (!alive) return;
        const { results } = unwrapList(data);
        setPosts(Array.isArray(results) ? results : []);
      })
      .catch(() => {
        if (alive) setPosts([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  const related = useMemo(() => {
    if (!tokens.length || !posts.length) return [];
    return posts
      .map((p) => ({ p, score: scorePost(p, tokens) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.p);
  }, [posts, tokens, limit]);

  if (!related.length) {
    const pillarSlug = game?.storyPillarSlug;
    return (
      <aside className="related-blog">
        <h2>از بلاگ Coremega</h2>
        <p className="muted">
          راهنما و اخبار بازی را در{' '}
          <Link to="/blog" className="link-accent">
            بلاگ
          </Link>{' '}
          بخوانید؛ برای خرید اکانت قانونی به مقایسه قیمت برگردید.
        </p>
        <ul className="related-blog-list">
          {pillarSlug ? (
            <li>
              <Link to={`/blog/${pillarSlug}`}>
                راهنمای خرید و جزئیات {game?.titleFa || game?.title}
              </Link>
            </li>
          ) : null}
          {GTA6_IDS.has(game?.id) ? (
            <>
              <li>
                <Link to="/blog/خبر-gta-6-ممنوعیت-عراق">
                  عراق GTA 6 را ممنوع کرد؛ جریمه حدود ۲۰ هزار دلار
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-آنلاین-تابستان-2027">
                  گزارش Kotaku می‌گوید آنلاین GTA 6 تا تابستان ۲۰۲۷ نیست
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-آپدیت-سوم-ماموریت">
                  آپدیت سوم GTA 6 مأموریت‌های گیرکرده را باز کرد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-امتیاز-کاربران-متاکریتیک-5-6">
                  امتیاز کاربران GTA 6 در متاکریتیک ۵٫۶ شد؛ متاسکور ۹۹
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-پورت-جعلی-pc-بدافزار-60-فریم">
                  پورت جعلی PC بازی GTA 6 بدافزار بود؛ ۶۰ فریم واقعی نیست
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-فروش-53-میلیون-هفته-اول">
                  فروش هفته اول GTA 6 به برآورد ۵۳ میلیون نسخه رسید
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-بیلد-ایکس-باکس-روی-pc-بازی-نمی-شود">
                  بیلد لیک‌شده GTA 6 روی PC هنوز بازی نمی‌شود
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-آپدیت-اول-کرش-wanted">
                  آپدیت اول GTA 6 کرش و Wanted را درست کرد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-بزرگ-ترین-لانچ-پلی-استیشن">
                  GTA 6 بزرگ‌ترین لانچ تاریخ PlayStation شد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-برآورد-فروش-آخر-هفته">
                  برآورد آخر هفته GTA 6 به ۴۴٫۹ میلیون نسخه رسید
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-امتیاز-99-متاکریتیک">
                  GTA 6 با امتیاز ۹۹ صدر جدول متاکریتیک شد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-اقرار-هکر-لیک-لندن">
                  هکر لیک ۲۰۲۲ GTA 6 در دادگاه لندن اقرار کرد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-نظرسنجی-مرخصی">
                  ۱۲٫۵ میلیون گیمر برای GTA 6 مرخصی می‌خواهند
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-کره-جنوبی-ممنوع-نشد">
                  GTA 6 در کره جنوبی ممنوع نشد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-پوستر-نقشه-leonida">
                  پوستر نقشه Leonida از ویترین لو رفت
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-برآورد-پیش-فروش">
                  برآورد یک میلیارد پیش‌فروش تأیید نشد
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-تریلر-پیش-لود">
                  تریلر پیش‌لود GTA 6؛ فوتیج تازه ۳۰ ثانیه‌ای
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-پیش-لود-شروع-شد">
                  پیش‌لود GTA 6 باز شد؛ حدود ۲۱۲ گیگ
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-جعبه-کد-دانلود">
                  جعبه فیزیکی GTA 6 فقط کد دانلود
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-جزئیات-edge-بنزین-پلیس">
                  جزئیات تازه GTA 6؛ بنزین، قطار و پلیس دقیق‌تر
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-gameplay-netflix">
                  نقد و بررسی جی‌تی‌ای ۶
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-netflix-pasfarda">
                  پس‌فردا GTA 6 روی نت‌فلیکس؛ لیک کنسلش نکرد
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-netflix-saat-iran">
                  نگاه تمدیدشده GTA 6؛ یوتیوب ۴:۳۰ بامداد ایران
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-cyberleek-lik-rockstar">
                  لیک سایبرلیک؛ راکستار دنبال اسمشه
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-merkhasi-artesh-amerika">
                  مرخصی جی‌تی‌ای ۶ برای سربازان ارتش آمریکا
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-taaviz-lucia-jason">
                  تعویض Lucia و Jason در GTA 6
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-lucia-katesin">
                  لیک شبانه و کات‌سین Lucia
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-gta-6-faaliat-janebi">
                  فعالیت‌های جانبی GTA 6
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-جی-تی-ای-6-خواب-وزن">
                  خواب و وزن لوسیا و جیسون
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-اسلحه-npc">
                  اسلحه GTA 6 و واکنش مردم
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta6-ساعت-باز-شدن-gta-6-دور-دنیا-یکی-نیست">
                  ساعت لانچ GTA 6 دور دنیا یکی نیست
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-آلبوم-the-album">
                  لیست آهنگ GTA 6
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-پوستر-فروشگاه">
                  پوستر GTA 6 روی دیوار فروشگاه
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-پیش-لود-قیمت-کد-داخل-جعبه">
                  پیش‌لود ۱۲ نوامبر، قیمت و کد داخل جعبه
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-pc-استریم-انحصاری-نیست">
                  GTA 6 روی PC نمیاد؛ استریم Xbox انحصاری نیست
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-مصاحبه-love-جیسون-لوسیا">
                  راکستار از Jason و Lucia گفت؛ LOVE Magazine
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-تابلو-vice-city-میامی">
                  تابلوی Vice City روی سقف میامی
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-gta-6-heat-پلیس">
                  بعد از فرار؛ پلیس ولت نمی‌کنه
                </Link>
              </li>
              <li>
                <Link to="/blog/gheymat-account-gta-6">
                  کمپین جی‌تی‌ای ۶ — اخبار و قیمت اکانت
                </Link>
              </li>
              <li>
                <Link to="/landing/gta6">انتشار جی‌تی‌ای ۶ / GTA 6</Link>
              </li>
            </>
          ) : null}
          {FC27_IDS.has(game?.id) ? (
            <>
              <li>
                <Link to="/guides/fc-27">فیفا ۲۷ / FC 27 / FIFA 27</Link>
              </li>
              <li>
                <Link to="/blog/خبر-fc-27-ارلی-اکسس-امتیاز">
                  ارلی‌اکسس فیفا ۲۷ و رای امتیاز
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-fc-27-lite-رایگان">
                  فیفا ۲۷ Lite رایگان روز لانچ
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-fc-27-امتیاز-متاکریتیک-نقد">
                  FC 27 نمرهٔ ۷۵؛ منتقدها راضی، کاربرها نه
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-fc-27-آپدیت-v1-0-4-فصل-دوم">
                  آپدیت v1.0.4 و فصل دوم ۲۲ اکتبر
                </Link>
              </li>
              <li>
                <Link to="/blog/gheymat-account-fc-27">
                  راهنمای خرید اکانت FC 27
                </Link>
              </li>
            </>
          ) : null}
          {DAWNWALKER_IDS.has(game?.id) ? (
            <>
              <li>
                <Link to="/blog/barrasi-the-blood-of-dawnwalker">
                  نقد گیمرانه Dawnwalker
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-dawnwalker-boss-dadgah">
                  باس‌های دادگاه Dawnwalker
                </Link>
              </li>
              <li>
                <Link to="/blog/khabar-dawnwalker-infamy-ahkam">
                  احکام Infamy دادگاه
                </Link>
              </li>
              <li>
                <Link to="/blog/خبر-the-blood-of-dawnwalker-dawnwalker-یک-میلیون-فروخت-استودیو-نویسنده-میخواد">
                  Dawnwalker زد یک میلیون
                </Link>
              </li>
            </>
          ) : null}
          {BF6_IDS.has(game?.id) ? (
            <>
              <li>
                <Link to="/blog/خبر-مود-تازه-battlefield-6-شبیه-بتلرویال-سریع-وارزون-است">
                  مود سریع Redsec در Battlefield 6
                </Link>
              </li>
              <li>
                <Link to="/blog/gheymat-account-battlefield-6">
                  راهنمای خرید اکانت Battlefield 6
                </Link>
              </li>
            </>
          ) : null}
          <li>
            <Link to="/guides/kharid-account-ps5">خرید اکانت PS5</Link>
          </li>
          <li>
            <Link to="/guides/ps-account-capacities">ظرفیت ۱، ۲ و ۳ چیست؟</Link>
          </li>
          <li>
            <Link to="/guides/legal-ps-accounts">اکانت قانونی چیست؟</Link>
          </li>
          <li>
            <Link to="/games">همه بازی‌های آنلاین</Link>
          </li>
        </ul>
      </aside>
    );
  }

  return (
    <aside className="related-blog">
      <h2>مطالب مرتبط از بلاگ</h2>
      <ul className="related-blog-list">
        {related.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              {shortBlogTitle(post.titleFa || post.title, 72)}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/blog" className="link-accent">
            مشاهده همه مطالب بلاگ
          </Link>
        </li>
      </ul>
    </aside>
  );
}
