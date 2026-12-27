export type Lang = 'fa' | 'en';

export type ThemeMode = 'morning' | 'golden';

export type ViewId = 'space' | 'gallery' | 'menu' | 'route' | 'arcade' | 'reserve';

export type MenuCategory = 'all' | 'bakery' | 'coffee' | 'ton-vip';

export type MoodId = 'all' | 'morning-focus' | 'rainy-comfort' | 'sweet-hangout';

export interface BilingualText {
  fa: string;
  en: string;
}

export interface GalleryPhoto {
  id: string;
  category: 'spaces' | 'craft';
  image: string;
  title: BilingualText;
  subtitle: BilingualText;
  caption: BilingualText;
  aspect: 'wide' | 'standard';
  linkedView?: ViewId;
}

export interface MenuItem {
  id: string;
  qrCode: string;
  category: Exclude<MenuCategory, 'all'>;
  moods: Exclude<MoodId, 'all'>[];
  name: BilingualText;
  shortTag: BilingualText;
  description: BilingualText;
  originStory: BilingualText;
  tastingNotes: { fa: string[]; en: string[] };
  allergens: { fa: string[]; en: string[] };
  batchInfo: BilingualText;
  priceToman: number;
  crumbReward: number;
  image?: string;
  fallbackGlyph: 'croissant' | 'sourdough' | 'cortado' | 'brioche' | 'matcha' | 'turkish';
}

export interface CartItem {
  id: string; // item.id + customization key
  item: MenuItem;
  quantity: number;
  milkOption?: string;
  extraShot?: boolean;
}

export interface TelegramUserInfo {
  id: number;
  username?: string;
  firstName: string;
  isSimulated: boolean;
}

export interface TonWalletState {
  connected: boolean;
  address: string | null;
  shortAddress: string | null;
  walletName: string | null;
}

export interface LoyaltyTransaction {
  id: string;
  label: string;
  amount: number;
  timestamp: string;
}

export interface PassportStamp {
  id: string;
  qrCode: string;
  title: BilingualText;
  subtitle: BilingualText;
  unlocked: boolean;
}

export interface CommunityGift {
  id: string;
  fromHandle: string;
  toHandle: string;
  itemName: string;
  note: string;
  claimed: boolean;
}

export interface ReservationRecord {
  id: string;
  zoneId: string;
  zoneName: string;
  date: string;
  time: string;
  guests: number;
  note: string;
  createdAt: string;
}

export interface CounterHotspot {
  id: string;
  menuItemId: string;
  label: BilingualText;
  tempLabel: BilingualText;
  xPercent: number;
  yPercent: number;
}

export interface CraftStage {
  hour: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
  metric: BilingualText;
}

export interface SeatZone {
  id: string;
  name: BilingualText;
  seats: BilingualText;
  vibe: BilingualText;
  powerOutlets: boolean;
}

export type OwnerHintId =
  | 'environment'
  | 'gallery'
  | 'telegram'
  | 'ton-loyalty'
  | 'menu-mood'
  | 'route-sync'
  | 'qr-scanner'
  | 'table-split'
  | 'arcade-games'
  | 'fal-ghahve'
  | 'reservations'
  | 'soundscape'
  | 'community-wall';

export interface OwnerHintContent {
  title: BilingualText;
  summary: BilingualText;
  options: { fa: string[]; en: string[] };
  recommendation: BilingualText;
}
