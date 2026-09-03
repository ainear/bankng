export interface CurrencyRateItem {
  code: string;
  name: string;
  flag: string;
  buyCash: number;
  buyTransfer: number;
  sell: number;
  change: number; // Percentage change compared to previous session
}

export interface GoldRateItem {
  name: string;
  brand: string;
  buyPrice: number; // in million VND / tael (lượng)
  sellPrice: number; // in million VND / tael (lượng)
  spread: number;
  change: number;
}

export const INITIAL_CURRENCY_RATES: CurrencyRateItem[] = [
  { code: "USD", name: "Đô la Mỹ", flag: "🇺🇸", buyCash: 25420, buyTransfer: 25450, sell: 25790, change: 0.12 },
  { code: "EUR", name: "Đồng Euro", flag: "🇪🇺", buyCash: 27180, buyTransfer: 27260, sell: 28410, change: -0.08 },
  { code: "JPY", name: "Yên Nhật", flag: "🇯🇵", buyCash: 168.2, buyTransfer: 169.5, sell: 177.8, change: 0.45 },
  { code: "GBP", name: "Bảng Anh", flag: "🇬🇧", buyCash: 32450, buyTransfer: 32610, sell: 33790, change: 0.22 },
  { code: "AUD", name: "Đô la Úc", flag: "🇦🇺", buyCash: 16420, buyTransfer: 16510, sell: 17120, change: -0.15 },
  { code: "SGD", name: "Đô la Singapore", flag: "🇸🇬", buyCash: 19180, buyTransfer: 19280, sell: 19990, change: 0.05 },
  { code: "CAD", name: "Đô la Canada", flag: "🇨🇦", buyCash: 18240, buyTransfer: 18350, sell: 19020, change: 0.10 },
  { code: "CHF", name: "Franc Thụy Sĩ", flag: "🇨🇭", buyCash: 28950, buyTransfer: 29090, sell: 30180, change: -0.04 },
  { code: "CNY", name: "Nhân dân tệ", flag: "🇨🇳", buyCash: 3510, buyTransfer: 3545, sell: 3660, change: 0.03 },
  { code: "THB", name: "Baht Thái", flag: "🇹🇭", buyCash: 735, buyTransfer: 755, sell: 810, change: 0.18 },
  { code: "KRW", name: "Won Hàn Quốc", flag: "🇰🇷", buyCash: 17.5, buyTransfer: 18.2, sell: 20.4, change: -0.32 },
];

export const INITIAL_GOLD_RATES: GoldRateItem[] = [
  { name: "SJC 1L - 10L (TP.HCM)", brand: "SJC", buyPrice: 87.5, sellPrice: 89.5, spread: 2.0, change: 0.35 },
  { name: "SJC 1L - 10L (Hà Nội)", brand: "SJC", buyPrice: 87.5, sellPrice: 89.5, spread: 2.0, change: 0.35 },
  { name: "Nhẫn SJC 99.99 1-5 chỉ", brand: "SJC", buyPrice: 86.8, sellPrice: 88.2, spread: 1.4, change: 0.42 },
  { name: "DOJI AVPL (Hà Nội)", brand: "DOJI", buyPrice: 87.6, sellPrice: 89.5, spread: 1.9, change: 0.28 },
  { name: "DOJI AVPL (TP.HCM)", brand: "DOJI", buyPrice: 87.6, sellPrice: 89.5, spread: 1.9, change: 0.28 },
  { name: "Nhẫn Tròn DOJI Hưng Thịnh", brand: "DOJI", buyPrice: 86.9, sellPrice: 88.3, spread: 1.4, change: 0.38 },
  { name: "PNJ Vàng miếng 24K", brand: "PNJ", buyPrice: 86.8, sellPrice: 88.2, spread: 1.4, change: 0.30 },
  { name: "Bảo Tín Minh Châu (VRTL)", brand: "BTMC", buyPrice: 87.2, sellPrice: 89.3, spread: 2.1, change: 0.25 },
];

interface MarketRatesState {
  currencies: CurrencyRateItem[];
  gold: GoldRateItem[];
  updatedTime: string;
  referenceBank: string;
  lastFetchedAt: number;
}

let currentMarketRates: MarketRatesState = {
  currencies: INITIAL_CURRENCY_RATES,
  gold: INITIAL_GOLD_RATES,
  updatedTime: new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }),
  referenceBank: "Vietcombank & SJC Việt Nam",
  lastFetchedAt: Date.now(),
};

export function getMarketRatesData(): MarketRatesState {
  return currentMarketRates;
}

export function setMarketRatesData(data: {
  currencies?: CurrencyRateItem[];
  gold?: GoldRateItem[];
  updatedTime?: string;
  referenceBank?: string;
}): MarketRatesState {
  currentMarketRates = {
    ...currentMarketRates,
    ...data,
    currencies: data.currencies ?? currentMarketRates.currencies,
    gold: data.gold ?? currentMarketRates.gold,
    lastFetchedAt: Date.now(),
  };
  return currentMarketRates;
}
