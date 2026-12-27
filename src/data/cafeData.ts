import {
  CommunityGift,
  CounterHotspot,
  CraftStage,
  GalleryPhoto,
  MenuItem,
  OwnerHintContent,
  OwnerHintId,
  PassportStamp,
  SeatZone,
} from '../types/cafe';

export const CAFE_LOCATION = {
  name: { fa: 'آتلیه لِوَن', en: 'Atelier Levain' },
  address: {
    fa: 'خیابان فرشته، تقاطع مریم شرقی، پلاک ۱۸',
    en: 'No. 18 Maryam Sharghi St, Fereshteh',
  },
  metroNote: {
    fa: '۷ دقیقه پیاده تا ایستگاه مترو',
    en: '7 min walk from nearby metro station',
  },
  lat: 35.7885,
  lng: 51.4258,
  hours: { fa: 'همه‌روزه ۷:۳۰ تا ۲۳:۰۰', en: 'Daily 07:30 – 23:00' },
};

export const HERO_CAFE_IMAGE = './src/assets/images/cafe_interior_wide_1798358726866.jpg';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-main-hall',
    category: 'spaces',
    image: './src/assets/images/cafe_interior_wide_1798358726866.jpg',
    title: { fa: 'تالار اصلی و پیشخوان بلوط', en: 'Main Hall & Oak Counter' },
    subtitle: { fa: 'نور طبیعی صبحگاهی · معماری تراورتن', en: 'Morning Daylight · Travertine Stone' },
    caption: {
      fa: 'پنجره‌های قوسی بلند با نور طبیعی صبح، میزهای چوب بلوط و عطر نان تازهٔ خمیرترش در فضای اصلی کافه.',
      en: 'Tall steel-arched windows flood the limestone hall with daylight across the oak bread counter.',
    },
    aspect: 'wide',
    linkedView: 'reserve',
  },
  {
    id: 'gal-espresso-bar',
    category: 'spaces',
    image: './src/assets/images/cafe_espresso_bar_1798358726705.jpg',
    title: { fa: 'اسپرسو بار و دم‌آوری دستی', en: 'Walnut Espresso & Brew Bar' },
    subtitle: { fa: 'دم‌آوری سینگل‌اوریجین · ۹۳ درجه', en: 'Single-Origin Extraction · 93°C' },
    caption: {
      fa: 'باریستاها روزانه دانه‌های رُست روشن تا متوسط را روی پیشخوان گردو و سنگ آهک کالیبره می‌کنند.',
      en: 'Baristas dial in light-medium heirloom lots daily across honed walnut and limestone.',
    },
    aspect: 'standard',
    linkedView: 'menu',
  },
  {
    id: 'gal-olive-courtyard',
    category: 'spaces',
    image: './src/assets/images/cafe_courtyard_patio_1798358727364.jpg',
    title: { fa: 'حیاط درختان زیتون', en: 'Olive Courtyard Patio' },
    subtitle: { fa: 'فضای باز · مناسب گپ و مطالعه', en: 'Open Air · Shaded Bistro Seating' },
    caption: {
      fa: 'حیاط آرام با گلدان‌های سفالی درخت زیتون و سایه‌روشن آفتاب برای عصرهای دلنشین و نوشیدنی خنک.',
      en: 'Quiet courtyard framed by mature olive trees in terracotta planters and sunlit travertine.',
    },
    aspect: 'standard',
    linkedView: 'reserve',
  },
  {
    id: 'gal-stone-hearth',
    category: 'spaces',
    image: './src/assets/images/cafe_hearth_oven_1798358728688.jpg',
    title: { fa: 'تنور سنگی و اتاق تخمیر', en: 'Stone Deck Hearth & Cooling Racks' },
    subtitle: { fa: 'پخت در ۲۵۰° · ۶ بچ روزانه', en: '250°C Steam Deck · 6 Daily Drops' },
    caption: {
      fa: 'نان‌های خمیرترش پس از ۳۶ ساعت تخمیر سرد وارد تنور سنگی می‌شوند تا پوسته‌ای کاراملی و ترد بگیرند.',
      en: 'After 36 hours of cold cellar fermentation, loaves blister in our steam-injected stone deck.',
    },
    aspect: 'standard',
    linkedView: 'menu',
  },
  {
    id: 'gal-turkish-sand',
    category: 'craft',
    image: './src/assets/images/coffee_turkish_sand_1798358728693.jpg',
    title: { fa: 'قهوه ترک روی شن داغ', en: 'Sand-Brewed Copper Cezve' },
    subtitle: { fa: 'دم‌آوری سنتی · نبات زعفرانی', en: 'Heated Sand · Saffron Rock Candy' },
    caption: {
      fa: 'دم‌آوری ملایم در جذوه مسی دست‌کوب روی شن داغ با ترکیب دانه‌های برشته و عطر هل.',
      en: 'Slow-simmered in hammered copper on heated sand with a subtle green cardamom finish.',
    },
    aspect: 'standard',
    linkedView: 'menu',
  },
  {
    id: 'gal-matcha-tonic',
    category: 'craft',
    image: './src/assets/images/drink_matcha_tonic_1798358729094.jpg',
    title: { fa: 'ماچا تونیک و بهارنارنج', en: 'Ceremonial Matcha & Neroli Tonic' },
    subtitle: { fa: 'تک‌باغ اوجی · خنک و گازدار', en: 'Single-Cultivar Uji · Chilled' },
    caption: {
      fa: 'ماچای دست‌هم‌زده روی تونیک گیاهی بهارنارنج و یخ شفاف دست‌تراش.',
      en: 'Hand-whisked Kyoto matcha layered cleanly over sparkling orange-blossom botanical tonic.',
    },
    aspect: 'standard',
    linkedView: 'menu',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'croissant-cardamom',
    qrCode: 'ITEM:CROISSANT',
    category: 'bakery',
    moods: ['morning-focus', 'sweet-hangout'],
    name: {
      fa: 'کروسان کره قهوه‌ای و هل سبز',
      en: 'Cardamom Brown-Butter Croissant',
    },
    shortTag: { fa: 'پخت شماره ۴ · داغ', en: 'Batch #04 · Warm' },
    description: {
      fa: '۲۷ لایهٔ ترد و لایه‌لایه با کرهٔ طعم‌دار و عطر هل سبز تازه‌ساییده.',
      en: '27 crisp honeycomb layers laminated with cultured brown butter and freshly ground green cardamom.',
    },
    originStory: {
      fa: 'تخمیر ۷۲ ساعته با آرد سنگ‌ آسیاب و کرهٔ طبیعی پاستوریزه.',
      en: '72-hour cold lamination using stone-milled flour and grass-fed butter.',
    },
    tastingNotes: {
      fa: ['فندق برشته', 'هل سبز', 'کره کاراملی'],
      en: ['Toasted Hazelnut', 'Green Cardamom', 'Caramelized Butter'],
    },
    allergens: {
      fa: ['گلوتن', 'لبنیات', 'تخم‌مرغ'],
      en: ['Gluten', 'Dairy', 'Eggs'],
    },
    batchInfo: { fa: 'خروج از فر ۱۲ دقیقه پیش · ۴۱ درجه', en: 'Baked 12m ago · 41°C' },
    priceToman: 165000,
    crumbReward: 10,
    image: './src/assets/images/pastry_croissant_1798355584669.jpg',
    fallbackGlyph: 'croissant',
  },
  {
    id: 'levain-sourdough',
    qrCode: 'ITEM:SOURDOUGH',
    category: 'bakery',
    moods: ['morning-focus', 'rainy-comfort'],
    name: {
      fa: 'نان خمیرترش لِوَن سنتی',
      en: 'Heritage Country Levain Boule',
    },
    shortTag: { fa: 'تخمیر ۳۶ ساعته', en: '36h Wild Ferment' },
    description: {
      fa: 'پوستهٔ برشته و بافت ابری با استارتر وحشی ۹ سالهٔ آتلیه لِوَن.',
      en: 'Blistered crackling crust and custardy open crumb fermented with our 9-year wild starter.',
    },
    originStory: {
      fa: 'گندم ارگانیک آسیاب‌سنگ با رطوبت ۸۲٪ بدون مخمر صنعتی.',
      en: 'Organic stone-milled heritage wheat at 82% hydration with zero commercial yeast.',
    },
    tastingNotes: {
      fa: ['ترشی ملایم', 'گندم برشته', 'عطر مالت'],
      en: ['Mild Lactic Tang', 'Roasted Grain', 'Sweet Malt'],
    },
    allergens: {
      fa: ['گلوتن'],
      en: ['Gluten'],
    },
    batchInfo: { fa: 'فر سنگی · دمای ۴۴ درجه', en: 'Deck Oven · 44°C' },
    priceToman: 220000,
    crumbReward: 15,
    image: './src/assets/images/bread_sourdough_1798355585269.jpg',
    fallbackGlyph: 'sourdough',
  },
  {
    id: 'guji-cortado',
    qrCode: 'ITEM:CORTADO',
    category: 'coffee',
    moods: ['morning-focus', 'rainy-comfort'],
    name: {
      fa: 'کورتادو سینگل‌اوریجین اتیوپی',
      en: 'Ethiopian Guji Single-Origin Cortado',
    },
    shortTag: { fa: 'دمای ۹۳° · نسبت ۱:۲', en: '93°C · 1:2 Ratio' },
    description: {
      fa: 'دبل ریسترتو با میکروفوم مخملی و نت‌های ترنج، یاس و شکلات تلخ.',
      en: 'Double ristretto pulled over velvety microfoam with bergamot, jasmine, and dark cacao notes.',
    },
    originStory: {
      fa: 'دانه شسته‌شدهٔ ارتفاعات ۲۱۵۰ متری گوجی با رُست روشن تا متوسط.',
      en: 'Washed heirloom lot from 2,150m Guji highlands, roasted light-medium weekly.',
    },
    tastingNotes: {
      fa: ['برگاموت', 'شکلات تلخ', 'بادام برشته'],
      en: ['Bergamot', 'Dark Cacao', 'Roasted Almond'],
    },
    allergens: {
      fa: ['شیر تازه یا شیر جو دوسر'],
      en: ['Dairy or Oat Milk'],
    },
    batchInfo: { fa: 'کالیبره صبح · ۱۹ گرم به ۳۸ گرم', en: 'Dialed 07:30 · 19g in / 38g out' },
    priceToman: 145000,
    crumbReward: 10,
    image: './src/assets/images/coffee_cortado_1798355585644.jpg',
    fallbackGlyph: 'cortado',
  },
  {
    id: 'turkish-fal',
    qrCode: 'ITEM:TURKISH',
    category: 'coffee',
    moods: ['rainy-comfort', 'sweet-hangout'],
    name: {
      fa: 'قهوه ترک روی شن داغ',
      en: 'Sand-Brewed Turkish Coffee',
    },
    shortTag: { fa: 'دم‌آوری سنتی', en: 'Heated Sand Brew' },
    description: {
      fa: 'دم‌آوری آرام در جذوه مسی روی شن داغ همراه با فنجان سرامیکی سفید و نبات زعفرانی.',
      en: 'Slow-brewed in a copper cezve on hot sand, served in porcelain with saffron rock candy.',
    },
    originStory: {
      fa: 'آسیاب پودری ریز با ترکیب برزیل و اتیوپی و یک غنچه هل سبز.',
      en: 'Ultra-fine grind blending Brazil & Ethiopia beans with freshly cracked cardamom.',
    },
    tastingNotes: {
      fa: ['فندق دارک', 'هل معطر', 'خامه غلیظ'],
      en: ['Dark Hazelnut', 'Cardamom', 'Rich Foam'],
    },
    allergens: {
      fa: ['بدون آلرژن'],
      en: ['None'],
    },
    batchInfo: { fa: 'دم‌آوری ۳ دقیقه · همراه نبات زعفرانی', en: '3-min sand brew · Saffron candy' },
    priceToman: 135000,
    crumbReward: 15,
    image: './src/assets/images/coffee_turkish_sand_1798358728693.jpg',
    fallbackGlyph: 'turkish',
  },
  {
    id: 'pistachio-saffron-brioche',
    qrCode: 'ITEM:BRIOCHE',
    category: 'ton-vip',
    moods: ['sweet-hangout'],
    name: {
      fa: 'بریوش پسته رفسنجان و زعفران قائنات',
      en: 'Rafsanjan Pistachio & Saffron Brioche',
    },
    shortTag: { fa: 'ویژه دارندگان TON', en: 'TON Holder Drop' },
    description: {
      fa: 'نان گیس‌ بافت خمیرترش با شربت زعفران دم‌کرده و پسته برشتهٔ رفسنجان.',
      en: 'Braided sourdough brioche glazed in steeped saffron syrup and crushed Rafsanjan pistachios.',
    },
    originStory: {
      fa: 'تولید روزانه محدود فقط ۲۴ عدد ویژه اعضای باشگاه توکن $CRUMB.',
      en: 'Small daily drop of 24 knots reserved for TON-connected guests.',
    },
    tastingNotes: {
      fa: ['زعفران اصیل', 'پسته برشته', 'پوست پرتقال'],
      en: ['Persian Saffron', 'Roasted Pistachio', 'Orange Zest'],
    },
    allergens: {
      fa: ['گلوتن', 'لبنیات', 'مغز پسته'],
      en: ['Gluten', 'Dairy', 'Pistachio'],
    },
    batchInfo: { fa: 'بچ محدود · ۷ عدد باقی‌مانده', en: 'Limited Batch · 7 remaining' },
    priceToman: 195000,
    crumbReward: 20,
    image: './src/assets/images/pastry_brioche_1798355586691.jpg',
    fallbackGlyph: 'brioche',
  },
  {
    id: 'uji-matcha-yuzu',
    qrCode: 'ITEM:MATCHA',
    category: 'coffee',
    moods: ['morning-focus', 'sweet-hangout'],
    name: {
      fa: 'ماچا تونیک با عرقیات بهارنارنج',
      en: 'Ceremonial Matcha & Orange Blossom Tonic',
    },
    shortTag: { fa: 'هم‌زدن دستی با چاسن', en: 'Hand-Whisked' },
    description: {
      fa: 'ماچای تشریفاتی کیوتو روی تونیک خنک بهارنارنج و یخ شفاف.',
      en: 'First-harvest Kyoto matcha hand-whisked over chilled orange-blossom tonic.',
    },
    originStory: {
      fa: 'تک‌باغ اوجی ژاپن ترکیب‌شده با عرق بهارنارنج ارگانیک.',
      en: 'Single-cultivar Uji matcha paired with organic neroli blossom.',
    },
    tastingNotes: {
      fa: ['اومامی لطیف', 'بهارنارنج', 'خنک و گازدار'],
      en: ['Sweet Umami', 'Orange Blossom', 'Crisp Sparkle'],
    },
    allergens: {
      fa: ['بدون آلرژن'],
      en: ['None'],
    },
    batchInfo: { fa: 'تازه و بدون شکر افزوده', en: 'Whisked to order · Zero sugar' },
    priceToman: 185000,
    crumbReward: 12,
    image: './src/assets/images/drink_matcha_tonic_1798358729094.jpg',
    fallbackGlyph: 'matcha',
  },
];

// Coordinates aligned precisely to the generated cafe_interior_wide counter objects
export const COUNTER_HOTSPOTS: CounterHotspot[] = [
  {
    id: 'spot-sourdough',
    menuItemId: 'levain-sourdough',
    label: { fa: 'نان خمیرترش لِوَن', en: 'Country Levain Boule' },
    tempLabel: { fa: '۴۴° · روی کانتر بلوط', en: '44°C · Oak Counter' },
    xPercent: 78,
    yPercent: 75,
  },
  {
    id: 'spot-croissant',
    menuItemId: 'croissant-cardamom',
    label: { fa: 'کروسان کره و هل', en: 'Cardamom Croissant' },
    tempLabel: { fa: '۴۱° · پخت تازه', en: '41°C · Fresh Batch' },
    xPercent: 61,
    yPercent: 67,
  },
  {
    id: 'spot-cortado',
    menuItemId: 'guji-cortado',
    label: { fa: 'اسپرسو بار و کورتادو', en: 'Espresso Bar & Cortado' },
    tempLabel: { fa: '۹۳° · عصاره‌گیری زنده', en: '93°C · Dialed In' },
    xPercent: 67,
    yPercent: 49,
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    hour: { fa: 'ساعت ۰۰', en: 'Hour 00' },
    title: { fa: 'آسیاب سنگی گندم', en: 'Stoneground Milling' },
    summary: {
      fa: 'گندم ارگانیک هر هفته با سنگ آسیاب می‌شود تا روغن‌های طبیعی جوانه حفظ شوند.',
      en: 'Organic heritage wheat is stone-milled weekly so natural germ oils remain aromatic.',
    },
    detail: {
      fa: 'آسیاب سنگی عطر ملایم عسل و گندم را حفظ می‌کند و ارزش غذایی نان را چند برابر می‌سازد.',
      en: 'Unlike roller milling, stone-milling preserves subtle wildflower sweetness and minerals.',
    },
    metric: { fa: '۱۰۰٪ ارگانیک · استخراج ۸۲٪', en: '100% Organic · 82% Extraction' },
  },
  {
    hour: { fa: 'ساعت ۱۴', en: 'Hour 14' },
    title: { fa: 'استارتر وحشی و تا زدن', en: 'Wild Levain & Coil Folds' },
    summary: {
      fa: 'چهار مرحله تا زدن ملایم با دست بدون هیچ‌گونه مخمر تجاری.',
      en: 'Four gentle hand coil folds build airy gluten structure without commercial yeast.',
    },
    detail: {
      fa: 'استارتر مادر ۹ سالهٔ ما در دمای ۲۴ درجه فعال شده و سپس وارد سردخانه می‌شود.',
      en: 'Our 9-year mother starter activates gently before entering cold cellar maturation.',
    },
    metric: { fa: 'pH ۴.۲ · بدون مخمر صنعتی', en: 'pH 4.2 · Zero Commercial Yeast' },
  },
  {
    hour: { fa: 'ساعت ۳۶', en: 'Hour 36' },
    title: { fa: 'تخمیر سرد طولانی', en: 'Cold Cellar Proofing' },
    summary: {
      fa: 'استراحت در دمای ۴ درجه برای هضم بسیار آسان و طعم پیچیده و دلپذیر.',
      en: 'Overnight cold maturation at 4°C unlocks complex notes and effortless digestibility.',
    },
    detail: {
      fa: 'ورود خمیر سرد به فر سنگی بخاردار، پوستهٔ حباب‌دار و طلایی ایجاد می‌کند.',
      en: 'Cold loaves hit steam-injected stone decks at 250°C for a blistered crust.',
    },
    metric: { fa: '۳۶ ساعت در ۴° · فر سنگی ۲۵۰°', en: '36h @ 4°C · Steam Deck 250°C' },
  },
  {
    hour: { fa: '۰۷:۳۰ صبح', en: '07:30 AM' },
    title: { fa: 'رُست روزانه و پخت صبح', en: 'Daily Roast & Bake Drop' },
    summary: {
      fa: 'اولین نان‌ها همزمان با اولین شات اسپرسو گوجی از تنور خارج می‌شوند.',
      en: 'First loaves leave the hearth right as our Ethiopian Guji pulls its morning espresso crest.',
    },
    detail: {
      fa: 'زمان دقیق خروج هر بچ ثبت می‌شود تا همزمان با مسیر رسیدن شما رزرو شود.',
      en: 'Every oven batch is tracked live so guests walking over can reserve a loaf still warm.',
    },
    metric: { fa: '۶ نوبت پخت روزانه', en: '6 Daily Oven Batches' },
  },
];

export const SEAT_ZONES: SeatZone[] = [
  {
    id: 'window-bar',
    name: { fa: 'بار آفتاب‌گیر کنار پنجره', en: 'Sunlit Arched Window Bar' },
    seats: { fa: '۱ تا ۲ نفر', en: '1–2 Guests' },
    vibe: { fa: 'نور صبحگاهی، دید خیابان و میز چوب بلوط', en: 'Morning sunbeams, street view, oak bench' },
    powerOutlets: false,
  },
  {
    id: 'olive-patio',
    name: { fa: 'حیاط و ایوان درخت زیتون', en: 'Olive Courtyard Patio' },
    seats: { fa: '۲ تا ۴ نفر', en: '2–4 Guests' },
    vibe: { fa: 'هوای آزاد، گلدان‌های سفالی، مناسب پت', en: 'Open courtyard air, terracotta planters, pet-friendly' },
    powerOutlets: false,
  },
  {
    id: 'bakers-counter',
    name: { fa: 'پیشخوان تنور و باریستا', en: 'Baker’s Hearth Counter' },
    seats: { fa: '۱ تا ۳ نفر', en: '1–3 Guests' },
    vibe: { fa: 'تماشای زنده عصاره‌گیری و برش نان تازه', en: 'Front-row view of espresso extraction & scoring' },
    powerOutlets: true,
  },
  {
    id: 'study-booth',
    name: { fa: 'غرفه آرام کار و مطالعه', en: 'Quiet Timber Study Booth' },
    seats: { fa: '۲ تا ۶ نفر', en: '2–6 Guests' },
    vibe: { fa: 'فضای آکوستیک با پریز برق و اینترنت پرسرعت', en: 'Acoustic oak alcove with power & fast Wi-Fi' },
    powerOutlets: true,
  },
];

export const INITIAL_STAMPS: PassportStamp[] = [
  {
    id: 'stamp-croissant',
    qrCode: 'ITEM:CROISSANT',
    title: { fa: 'کروسان سپیده‌دم', en: 'Laminated Dawn' },
    subtitle: { fa: 'اسکن تگ کروسان', en: 'Scan Croissant tag' },
    unlocked: true,
  },
  {
    id: 'stamp-sourdough',
    qrCode: 'ITEM:SOURDOUGH',
    title: { fa: 'خمیرترش اصیل', en: 'Wild Levain' },
    subtitle: { fa: 'اسکن تگ نان سنتی', en: 'Scan Boule sign' },
    unlocked: false,
  },
  {
    id: 'stamp-cortado',
    qrCode: 'ITEM:CORTADO',
    title: { fa: 'عصاره‌گیری گوجی', en: 'Guji Extraction' },
    subtitle: { fa: 'اسکن کارت اسپرسو', en: 'Scan Espresso Bar card' },
    unlocked: false,
  },
  {
    id: 'stamp-brioche',
    qrCode: 'ITEM:BRIOCHE',
    title: { fa: 'پسته و زعفران', en: 'Saffron Drop' },
    subtitle: { fa: 'اسکن تگ ویژه TON', en: 'Scan TON VIP tag' },
    unlocked: false,
  },
];

export const INITIAL_COMMUNITY_GIFTS: CommunityGift[] = [
  {
    id: 'gift-1',
    fromHandle: '@sara_k',
    toHandle: 'دیوار مهربانی',
    itemName: 'کورتادو سینگل‌اوریجین اتیوپی',
    note: 'روز خوبی کنار پنجرهٔ آفتاب‌گیر داشته باشید!',
    claimed: false,
  },
  {
    id: 'gift-2',
    fromHandle: '@amir_coffee',
    toHandle: 'دیوار مهربانی',
    itemName: 'کروسان کره قهوه‌ای و هل سبز',
    note: 'مهمان من برای صبحانهٔ امروز.',
    claimed: false,
  },
];

export const IDEA_NOTES: Record<OwnerHintId, OwnerHintContent> = {
  environment: {
    title: {
      fa: 'صحنه تعاملی و حرکت فضایی (Spatial Parallax)',
      en: 'Interactive 2.5D Spatial Stage',
    },
    summary: {
      fa: 'عکاسی واقعی فضای کافه با زاویه دید سه‌بعدی، حرکت نرم ۶۰ فریم بر ثانیه بر اساس ژیروسکوپ موبایل یا نشانگر موس و نقاط انتخابی روی پیشخوان چوبی.',
      en: 'Editorial café photography framed inside a 60fps inertial 3D perspective stage driven smoothly by mobile tilt or cursor movement.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): تصویر عریض واقعی + پرسپکتیو نرم ۲.۵ بعدی و نقاط لمسی روی کانتر با سرعت بارگذاری بالا.',
        'گزینه ۲: اضافه کردن تور ۳۶۰ درجه پانوراما از سالن داخلی، حیاط و بخش تنور.',
        'گزینه ۳: تغییر خودکار تصویر صحنه بین صبح آفتابی و غروب گرم کافه.',
      ],
      en: [
        'Option A (Current): Wide architectural photography with smooth 2.5D depth and counter focus pins.',
        'Option B: Upgrade to an interactive 360° panorama tour across the hall, hearth, and courtyard.',
        'Option C: Swap between day and evening photography sets automatically by local time.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: جایگزینی عکاسی واقعی فضای خود کافه در این ساختار سریع و بدون افت فریم.',
      en: 'Best next step: Swap in bespoke 35mm photography of your actual bakehouse space.',
    },
  },
  gallery: {
    title: {
      fa: 'گالری معماری، فضاها و لایت‌باکس',
      en: 'Architectural Spaces Gallery & Lightbox',
    },
    summary: {
      fa: 'نمایش تمام فضاهای کافه (سالن اصلی، اسپرسو بار، حیاط درخت زیتون و تنور سنگی) با پیش‌نمایش تمام‌صفحه و اتصال مستقیم به رزرو همان فضا.',
      en: 'Curated architectural bento gallery showcasing the main hall, espresso bar, courtyard, and hearth with fullscreen lightbox inspection.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): دسته‌بندی فضاها و جزئیات نوشیدنی‌ها با بزرگ‌نمایی تمام‌صفحه.',
        'گزینه ۲: افزودن ویدئوهای کوتاه عمودی (Reels/Shorts) از لحظه خروج نان یا لاته آرت.',
      ],
      en: [
        'Option A (Current): Curated architectural filter + fullscreen lightbox with direct booking links.',
        'Option B: Add short looping atmosphere clips of morning espresso pulls and scoring.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: اتصال هر عکس گالری به بخش رزرو همان میز برای افزایش نرخ رزرو مستقیم.',
      en: 'Best next step: Link each room photograph directly to its reservation zone.',
    },
  },
  telegram: {
    title: {
      fa: 'یکپارچگی مینی‌اپ و ربات تلگرام',
      en: 'Telegram Bot & Mini App Integration',
    },
    summary: {
      fa: 'شناسایی خودکار @username مهمان هنگام باز شدن از طریق ربات تلگرام، فعال‌سازی ویبره لمسی (Haptic) و اسکنر بومی داخل اپلیکیشن.',
      en: 'Greets guests instantly via Telegram WebApp @username with zero sign-up friction and native haptic feedback.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): مینی‌اپ یکپارچه همراه با شبیه‌ساز پیش‌نمایش در مرورگر دسکتاپ.',
        'گزینه ۲: ارسال پیام خودکار در ربات تلگرام هنگام آماده شدن سفارش یا خروج پخت جدید.',
      ],
      en: [
        'Option A (Current): Unified Mini App + desktop browser preview toggle.',
        'Option B: Automated bot notifications when an espresso order or oven drop is ready.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: اتصال دامنه HTTPS به @BotFather و فعال‌سازی اعلان وضعیت سفارش.',
      en: 'Best next step: Connect your HTTPS endpoint in @BotFather and wire order-ready bot alerts.',
    },
  },
  'ton-loyalty': {
    title: {
      fa: 'باشگاه وفاداری با توکن $CRUMB روی شبکه TON',
      en: 'TON Crypto Loyalty ($CRUMB)',
    },
    summary: {
      fa: 'مشتریان از طریق سفارش، اسکن QR، رزرو میز و امتیاز بازی‌ها توکن $CRUMB می‌گیرند و آن را برای نوشیدنی، نان رایگان یا ویژگی‌های ویژه خرج می‌کنند.',
      en: 'Guests earn $CRUMB across orders, QR scans, bookings, and mini-games, then redeem rewards with a connected TON wallet.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): اتصال الزامی کیف‌پول TON (Tonkeeper / دمو) برای ثبت و مصرف توکن.',
        'گزینه ۲: امتیاز فوری داخل سایت برای همه کاربران + امکان انتقال دلخواه به کیف‌پول TON.',
      ],
      en: [
        'Option A (Current): Requires TON Wallet connection to claim and spend $CRUMB.',
        'Option B: Hybrid off-chain points with optional 1-tap withdrawal to TON Jetton.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: حالت ترکیبی (امتیاز فوری + اتصال اختیاری TON) بالاترین نرخ مشارکت مهمانان را دارد.',
      en: 'Best next step: Hybrid mode captures mainstream guests while keeping Web3 rewards intact.',
    },
  },
  'menu-mood': {
    title: {
      fa: 'منوی هوشمند با فیلتر حال‌وهوا و سفارشی‌سازی',
      en: 'Mood Pairing Menu & Barista Customization',
    },
    summary: {
      fa: 'علاوه بر دسته‌بندی عادی، مهمان می‌تواند بر اساس حال‌وهوای لحظه‌ای پیشنهاد بگیرد و نوع شیر یا شات اضافه را انتخاب کند.',
      en: 'Combines category tabs and live search with mood-based recommendations and inline milk/shot customization.',
    },
    options: {
      fa: [
        'گزینه ۱: اتصال موجودی نان‌ها به نرم‌افزار صندوق کافه (POS) برای نمایش تعداد واقعی.',
        'گزینه ۲: افزودن اشتراک هفتگی نان خمیرترش برای مشتریان دائمی.',
      ],
      en: [
        'Option A: Sync batch stock counts directly from your café POS.',
        'Option B: Offer recurring weekly sourdough loaf subscriptions.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: نمایش زمان خروج بچ بعدی فر کنار محصولات محبوب برای ترغیب به سفارش فوری.',
      en: 'Best next step: Display next-batch countdowns beside fast-selling pastries.',
    },
  },
  'route-sync': {
    title: {
      fa: 'مسیریابی زنده روی نقشه و هماهنگی با زمان پخت',
      en: 'Live Route ETA & Oven Batch Sync',
    },
    summary: {
      fa: 'محاسبه فاصله و زمان رسیدن مهمان (پیاده یا خودرو) روی نقشه تعاملی و همگام‌سازی خودکار با شمارشگر خروج نان داغ از فر.',
      en: 'Calculates live walking or driving ETA on an interactive map and compares arrival time with the next warm oven drop.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): نقشه OpenStreetMap/Leaflet + مسیریاب OSRM + لینک Google & Apple Maps.',
        'گزینه ۲: افزودن لینک مستقیم به اپلیکیشن‌های مسیریاب نشان و بلد.',
      ],
      en: [
        'Option A (Current): OpenStreetMap + OSRM street routing with external map deep-links.',
        'Option B: Add Neshan / Balad turn-by-turn deep links alongside Google & Apple Maps.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: افزودن دکمه‌های «مسیریابی با نشان / بلد» برای کاربران داخل شهر.',
      en: 'Best next step: Include local turn-by-turn map links alongside Google and Apple Maps.',
    },
  },
  'qr-scanner': {
    title: {
      fa: 'اسکنر دوربین QR برای میزها و ویترین',
      en: 'Camera QR Scanner for Tables & Counter Tags',
    },
    summary: {
      fa: 'مهمان بدون نصب اپلیکیشن اضافی با دوربین مرورگر یا تلگرام کد روی میز و کارت کنار نان‌ها را اسکن کرده و مهر «پاسپورت طعم» می‌گیرد.',
      en: 'Camera-based QR scanning links orders directly to a table number and unlocks Taste Passport stamps from shelf tags.',
    },
    options: {
      fa: [
        'گزینه ۱: قرار دادن QR اختصاصی روی هر میز (TABLE:04) برای سفارش‌گیری مستقیم.',
        'گزینه ۲: قرار دادن QR روی بسته‌های دانه قهوه جهت مشاهده راهنمای دم‌آوری.',
      ],
      en: [
        'Option A: Printed table-tent QR codes for table-side ordering.',
        'Option B: Coffee bag QR tags opening interactive pour-over brew recipes.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: استفاده همزمان از QR میز برای تسریع سفارش و QR ویترین برای گیمیفیکیشن.',
      en: 'Best next step: Pair table QR tents for speed with showcase tags for loyalty stamps.',
    },
  },
  'table-split': {
    title: {
      fa: 'تقسیم دُنگ میز و اشتراک‌گذاری سریع',
      en: 'Group Table Bill Splitter',
    },
    summary: {
      fa: 'محاسبه خودکار سهم هر نفر از صورت‌حساب گروهی (۲ تا ۶ نفر) به تومان همراه با متن آماده برای کپی و ارسال در چت.',
      en: 'Instant 2–6 way bill splitting inside the order bag with 1-tap copyable summary text.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): تقسیم مساوی سریع بین نفرات میز.',
        'گزینه ۲: انتخاب آیتم‌به‌آیتم توسط هر مهمان سر میز.',
      ],
      en: [
        'Option A (Current): Instant equal split across 2–6 friends.',
        'Option B: Itemized claim-your-own-item checkout.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: تقسیم سریع ۲ تا ۶ نفره تسویه میزهای گروهی را بسیار ساده‌تر می‌کند.',
      en: 'Best next step: Fast equal splits keep group checkouts smooth and quick.',
    },
  },
  'arcade-games': {
    title: {
      fa: 'آرکید و سرگرمی زمان انتظار سفارش',
      en: 'Wait-Time Café Arcade',
    },
    summary: {
      fa: 'مینی‌گیم‌های سریع هنگام انتظار برای آماده شدن قهوه که امتیاز آن مستقیم به توکن $CRUMB تبدیل می‌شود و بخش‌های تعاملی مثل فال قهوه را در دل خود دارد.',
      en: 'Fast wait-time mini-games converting scores into $CRUMB tokens alongside extra interactive experiences inside one arcade hub.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): بازی‌های نامحدود در نسخه دمو برای تست.',
        'گزینه ۲: محدود کردن کسب جایزه به ۱ بار به ازای هر سفارش واقعی + جدول امتیازات هفتگی.',
      ],
      en: [
        'Option A (Current): Unlimited demo rounds for exploration.',
        'Option B: Gate token rewards to once per real order + weekly café leaderboard.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: فعال‌سازی سقف جایزه روزانه و اهدای صبحانه رایگان به نفر اول جدول هفتگی.',
      en: 'Best next step: Cap daily token claims per receipt and award a weekly leaderboard prize.',
    },
  },
  'fal-ghahve': {
    title: {
      fa: 'فال قهوه تعاملی با پرداخت توکن $CRUMB',
      en: 'Interactive Fāl-e Ghahveh (Headless)',
    },
    summary: {
      fa: 'یکی از سرگرمی‌های داخل آرکید: مهمان عکس فنجان قهوه را بارگذاری می‌کند، ۲۵ توکن $CRUMB می‌پردازد و تصویر بدون نیاز به سرور، درون مرورگر تحلیل شده و فال شاعرانه نمایش داده می‌شود.',
      en: 'An interactive experience inside the Arcade: guests upload a cup photo, spend 25 $CRUMB, and the app analyzes grounds right inside the browser—zero backend needed.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): تحلیل ۱۰۰٪ مرورگری و بدون سرور (مناسب میزبانی استاتیک مثل GitHub Pages).',
        'گزینه ۲: در صورت تمایل در آینده، اتصال اختیاری به سرویس ابری برای تحلیل چندوجهی تصویر + کارت استوری.',
      ],
      en: [
        'Option A (Current): 100% headless browser-side pattern analysis (runs anywhere including GitHub Pages).',
        'Option B: Optional future upgrade to a serverless vision endpoint + shareable Instagram Story card.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: افزودن دکمه ساخت تصویر استوری با نام کافه، اشتراک‌گذاری ارگانیک مشتریان را چند برابر می‌کند.',
      en: 'Best next step: Add a branded Story-card export button for organic social sharing.',
    },
  },
  reservations: {
    title: {
      fa: 'رزرو بصری میز بر اساس فضا و امکانات',
      en: 'Atmospheric Table Reservations',
    },
    summary: {
      fa: 'انتخاب میز بر اساس نور پنجره، حیاط درخت زیتون، پیشخوان باریستا یا میز کار با پریز برق.',
      en: 'Guests pick the exact corner atmosphere they prefer—window bar, olive courtyard, counter, or power booth.',
    },
    options: {
      fa: [
        'گزینه ۱: تایید آنی در ساعت‌های خلوت و تایید پیامکی/تلگرامی در آخر هفته‌ها.',
        'گزینه ۲: قفل کردن ۳۰ $CRUMB یا بیعانه کوچک برای جلوگیری از رزروهای کنسلی.',
      ],
      en: [
        'Option A: Auto-confirm off-peak; host review for weekend brunch.',
        'Option B: Optional 30 $CRUMB hold to reduce no-shows.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: نمایش مشخصات هر فضا (پریز برق، فضای باز) در فرم رزرو و گالری.',
      en: 'Best next step: Highlight power outlets and courtyard rules cleanly inside each zone card.',
    },
  },
  soundscape: {
    title: {
      fa: 'صدای محیط زنده کافه (Soundscape)',
      en: 'Optional Café Ambient Soundscape',
    },
    summary: {
      fa: 'مهمانی که در خانه است می‌تواند صدای ملایم اسپرسو بار و باران را با یک کلیک روشن کند.',
      en: 'Synthesizes soft espresso bar & gentle rain ambience with zero extra audio downloads.',
    },
    options: {
      fa: [
        'گزینه ۱ (فعلی): صدای سبک تولیدشده با Web Audio API (به‌صورت پیش‌فرض خاموش).',
        'گزینه ۲: اتصال به پلی‌لیست اسپاتیفای یا رادیو اختصاصی کافه.',
      ],
      en: [
        'Option A (Current): Zero-bandwidth procedural ambience (muted by default).',
        'Option B: Embed your curated Spotify or house playlist.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: همیشه به‌صورت پیش‌فرض خاموش باشد تا کاربر به انتخاب خودش روشن کند.',
      en: 'Best next step: Keep muted by default so guests opt in deliberately.',
    },
  },
  'community-wall': {
    title: {
      fa: 'دیوار مهربانی (قهوه معلق)',
      en: 'Suspended Coffee Community Board',
    },
    summary: {
      fa: 'مهمان می‌تواند با توکن خود یک نوشیدنی یا شیرینی برای دوست تلگرامی‌اش یا یک غریبه روی دیوار کافه هدیه بگذارد.',
      en: 'Guests spend $CRUMB to gift an espresso to a friend’s handle or leave a suspended coffee for a neighbor.',
    },
    options: {
      fa: [
        'گزینه ۱: هدیه با توکن وفاداری $CRUMB.',
        'گزینه ۲: گزینه افزودن یک فنجان مهربانی هنگام تسویه سفارش نقدی یا آنلاین.',
      ],
      en: [
        'Option A: $CRUMB-powered gifting loop.',
        'Option B: 1-tap suspended coffee add-on at regular checkout.',
      ],
    },
    recommendation: {
      fa: 'پیشنهاد: این بخش پیوند عاطفی محله‌ای و نرخ بازگشت مشتریان را به‌شکل ملموس بالا می‌برد.',
      en: 'Best next step: Highlights neighborhood warmth and repeat community engagement.',
    },
  },
};
