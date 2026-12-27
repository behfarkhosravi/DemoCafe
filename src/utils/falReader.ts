import { Lang } from '../types/cafe';

export interface HeadlessFalResult {
  symbol: string;
  reading: string;
  advice: string;
  luckyTime: string;
}

interface ReadingTemplate {
  symbol: { fa: string; en: string };
  reading: { fa: string; en: string };
  advice: { fa: string; en: string };
  luckyTime: { fa: string; en: string };
}

const READINGS: ReadingTemplate[] = [
  {
    symbol: { fa: 'شاخهٔ زیتون و نور پنجره', en: 'Olive Branch in Morning Light' },
    reading: {
      fa: 'در مرکز فنجان نقش شاخه‌ای آرام دیده می‌شود که از یک گرهٔ کوچک به سمت روشنِ لبهٔ فنجان کشیده شده است. این نشانه از عبورِ یک تردید قدیمی و رسیدن به تصمیمی شفاف و بی‌شتاب می‌گوید. گفت‌وگویی صمیمی در روزهای پیش‌رو فضای کار یا دلتان را آرام‌تر می‌کند.',
      en: 'Near the heart of the cup, dark grounds taper into a steady branch reaching toward the bright porcelain rim. It signals an old hesitation settling into clarity without rush. A thoughtful conversation over coffee opens a calmer chapter ahead.',
    },
    advice: {
      fa: 'امروز کار نیمه‌تمام ساده‌تر را به پایان برسانید؛ سبک‌بالی عجیبی می‌آورد.',
      en: 'Finish the simplest lingering task first today—it clears space for everything else.',
    },
    luckyTime: { fa: 'عصر امروز، همزمان با نور طلایی پیش از غروب', en: 'Late afternoon, right before golden hour' },
  },
  {
    symbol: { fa: 'جادهٔ گشوده تا افق', en: 'Open Courtyard Path' },
    reading: {
      fa: 'خطوط کشیده و پیوسته در کف فنجان شبیه مسیری است که پیچ‌وخم خود را پشت سر گذاشته و حالا صاف پیش می‌رود. نشانه‌ای از حرکت، سفر کوتاه یا آغاز پروژه‌ای تازه با قدم‌های مطمئن دیده می‌شود. آنچه منتظر تاییدش هستید زودتر از انتظار به جریان می‌افتد.',
      en: 'Sweeping lines across the base straighten out cleanly toward the rim, echoing a road clearing after turns. Expect movement—either a welcome outing or steady momentum on an idea you paused. Confirmation arrives sooner than you expect.',
    },
    advice: {
      fa: 'یک پیام کوتاه برای کسی که مدتی است در ذهن‌تان بوده ارسال کنید.',
      en: 'Send a brief message to someone who has quietly crossed your mind this week.',
    },
    luckyTime: { fa: 'فردا صبح بین ۹ تا ۱۱', en: 'Tomorrow morning, 09:00 – 11:00' },
  },
  {
    symbol: { fa: 'هلال ماه نو کنار رگهٔ روشن', en: 'Crescent Moon Beside Clear Rim' },
    reading: {
      fa: 'قوسی ظریف در بخش بالایی تفاله‌ها تشکیل شده که لبه‌هایش کاملاً سفید و روشن است. هلال ماه نو نشانهٔ بذر فکری تازه است که هنوز کوچک است اما ریشهٔ محکمی دارد. نیازی نیست همهٔ جزئیات را همین امروز بدانید؛ مسیر قدم‌به‌قدم روشن می‌شود.',
      en: 'A clean crescent arc sits high along the bright glaze, surrounded by calm open space. A crescent marks a fresh idea still quiet at the edges yet rooted deeply. You do not need every answer tonight—clarity unfolds one step at a time.',
    },
    advice: {
      fa: 'یک ایدهٔ کوچک را امروز روی کاغذ بنویسید، حتی در سه خط.',
      en: 'Write down one small idea in three simple lines before ending your day.',
    },
    luckyTime: { fa: 'ساعات آرام شب، حوالی ساعت ۲۱', en: 'Quiet evening hours around 21:00' },
  },
  {
    symbol: { fa: 'کلید کوچک کنار فواره', en: 'Key Beside a Courtyard Fountain' },
    reading: {
      fa: 'تجمع فشردهٔ دانه‌های قهوه در میانه با دنباله‌ای باریک، شکل کلیدی قدیمی را ساخته است. این نقش نشان می‌دهد راه‌حل مسئله‌ای که پیچیده به نظر می‌رسید در تغییر یک زاویهٔ کوچک نهفته است. همکاری یا مشورت با یک دوست خوش‌فکر دری تازه باز می‌کند.',
      en: 'Dense grounds gather into a rounded ring with a slim stem—an heirloom key resting calmly near center. What felt knotted unlocks through one subtle shift in perspective. Sharing notes with a trusted friend reveals the missing piece.',
    },
    advice: {
      fa: 'از یک نگاه بیرونی کمک بگیرید یا از زاویهٔ دیگری به موضوع نگاه کنید.',
      en: 'Invite an outside perspective or step away for ten minutes before deciding.',
    },
    luckyTime: { fa: 'نزدیک ظهر، همزمان با اولین استراحت روز', en: 'Midday, during your next quiet break' },
  },
  {
    symbol: { fa: 'پرواز پرستو به سوی بالا', en: 'Swallow Rising Toward the Rim' },
    reading: {
      fa: 'دو بال گشوده در بخش بالایی فنجان دیده می‌شود که جهتش رو به بیرون و بالاست. پرستو پیام‌آور خبر خوب، مهمانی دلپذیر و سبک شدن از دغدغه‌های کوچک هفتهٔ گذشته است. انرژی شما در چند روز آینده بسیار روان و اثرگذار خواهد بود.',
      en: 'Two balanced wings lift cleanly along the upper curve of the cup. The swallow brings cheerful news, warm company, and a lift in creative energy after a busy stretch. Momentum favors bold yet gentle action.',
    },
    advice: {
      fa: 'دعوت یا دیداری را که ممکن بود به تعویق بیندازید با لبخند بپذیرید.',
      en: 'Say yes to an unplanned coffee or gathering rather than postponing it.',
    },
    luckyTime: { fa: 'بین ساعت ۱۶ تا ۱۸ عصر', en: 'Between 16:00 and 18:00' },
  },
  {
    symbol: { fa: 'فانوس روشن در مه', en: 'Warm Lantern Through Mist' },
    reading: {
      fa: 'هاله‌ای دایره‌ای با نقطه‌ای پررنگ در قلب فنجان، تصویری شبیه فانوس گرم می‌سازد. این نشانه می‌گوید در جمع یا کار خود نقشی راهنما و آرامش‌بخش دارید، حتی وقتی خودتان متوجه نیستید. ثبات و حوصلهٔ شما به‌زودی نتیجهٔ ملموس و دلگرم‌کننده‌ای می‌دهد.',
      en: 'A soft ring enclosing a luminous center glows like a brass lantern in morning mist. Your steady patience is quietly anchoring people around you. Trust your own rhythm—what you have been tending is about to bear fruit.',
    },
    advice: {
      fa: 'سرعت را کمی کم کنید و از همین لحظهٔ اکنون با یک نوشیدنی گرم لذت ببرید.',
      en: 'Slow the pace deliberately today and savor one unhurried hour.',
    },
    luckyTime: { fa: 'طلوع یا آغاز صبح فردا', en: 'Early morning daylight tomorrow' },
  },
  {
    symbol: { fa: 'تپهٔ سرو و جوی آب', en: 'Cypress Hill & Stream' },
    reading: {
      fa: 'نقشی بلند و استوار در پایین فنجان در کنار خطی مواج دیده می‌شود. این ترکیب نشانهٔ پایداری در کنار انعطاف‌پذیری است؛ یعنی ریشه‌دار می‌مانید اما با جریان تازه همراه می‌شوید. خبری مالی یا شغلی به شکل آرام و مثبت سامان می‌گیرد.',
      en: 'A tall upright silhouette stands beside a gentle winding current along the base. It mirrors grounded resilience paired with graceful adaptability. Practical plans around work or finances settle smoothly into place.',
    },
    advice: {
      fa: 'اولویت امروزتان را فقط روی دو کار اصلی بگذارید و بقیه را رها کنید.',
      en: 'Anchor your day on just two meaningful priorities and let noise wait.',
    },
    luckyTime: { fa: 'سه روز آینده، حوالی ساعت ۱۱ صبح', en: 'Within 3 days, near 11:00 AM' },
  },
  {
    symbol: { fa: 'سیمرغ و دو ستارهٔ کوچک', en: 'Twin Stars & Rising Crest' },
    reading: {
      fa: 'طرح‌های متقارن در دو سمت فنجان با دو نقطهٔ کوچک در حاشیهٔ روشن همراه شده است. این هم‌زمانی نشانهٔ هماهنگی بین دو خواسته یا دو مسیر است که فکر می‌کردید با هم نمی‌سازند. انتخابی شجاعانه و اصیل برایتان گشایش تازه می‌آورد.',
      en: 'Balanced symmetry bridges both sides of the cup with two bright points near the rim. Two goals you worried might compete are actually beginning to support one another. Choosing what feels authentic brings sudden ease.',
    },
    advice: {
      fa: 'به حس درونی خود اعتماد کنید؛ بهترین گزینه همان است که آرامش بیشتری دارد.',
      en: 'Trust the option that brings quiet excitement rather than obligation.',
    },
    luckyTime: { fa: 'پایان همین هفته', en: 'By the end of this week' },
  },
];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode cup image'));
    img.src = src;
  });
}

export async function analyzeCoffeeCupHeadless(
  imageDataUrl: string,
  question: string,
  lang: Lang
): Promise<HeadlessFalResult> {
  const img = await loadImage(imageDataUrl);

  // Sample uploaded cup pixels on a compact offscreen canvas
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  let centerDark = 0;
  let rimDark = 0;
  let asymmetry = 0;

  if (ctx) {
    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);
    let leftSum = 0;
    let rightSum = 0;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        const darkness = 255 - lum;
        const dx = x - size / 2;
        const dy = y - size / 2;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < size * 0.22) centerDark += darkness;
        else if (dist < size * 0.44) rimDark += darkness;

        if (x < size / 2) leftSum += darkness;
        else rightSum += darkness;
      }
    }
    asymmetry = Math.abs(leftSum - rightSum);
  }

  // Natural delay so pattern inspection feels deliberate
  await new Promise((r) => window.setTimeout(r, 650));

  const featureSignature = Math.round(centerDark * 0.13 + rimDark * 0.07 + asymmetry * 0.03);
  const questionSeed = question.trim() ? hashString(question.trim()) : 0;
  const picked = READINGS[(featureSignature + questionSeed) % READINGS.length];

  const questionPrefix = question.trim()
    ? lang === 'fa'
      ? `در پاسخ به نیت «${question.trim()}»: `
      : `Regarding "${question.trim()}": `
    : '';

  return {
    symbol: picked.symbol[lang],
    reading: `${questionPrefix}${picked.reading[lang]}`,
    advice: picked.advice[lang],
    luckyTime: picked.luckyTime[lang],
  };
}
