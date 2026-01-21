export enum EthMonth {
  Meskerem = "Meskerem",
  Tikimt = "Tikimt",
  Hidar = "Hidar",
  Tahsas = "Tahsas",
  Tir = "Tir",
  Yekatit = "Yekatit",
  Megabit = "Megabit",
  Miyazya = "Miyazya",
  Ginbot = "Ginbot",
  Sene = "Sene",
  Hamle = "Hamle",
  Nehase = "Nehase",
  Pagume = "Pagume"
}

export const EthMonthAmharic: Record<EthMonth, string> = {
  [EthMonth.Meskerem]: "መስከረም",
  [EthMonth.Tikimt]: "ጥቅምት",
  [EthMonth.Hidar]: "ህዳር",
  [EthMonth.Tahsas]: "ታህሳስ",
  [EthMonth.Tir]: "ጥር",
  [EthMonth.Yekatit]: "የካቲት",
  [EthMonth.Megabit]: "መጋቢት",
  [EthMonth.Miyazya]: "ሚያዝያ",
  [EthMonth.Ginbot]: "ግንቦት",
  [EthMonth.Sene]: "ሰኔ",
  [EthMonth.Hamle]: "ሐምሌ",
  [EthMonth.Nehase]: "ነሐሴ",
  [EthMonth.Pagume]: "ጳጉሜ"
};

export const EthWeekdayAmharic = ["ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "አርብ", "ቅዳሜ", "እሁድ"];

export interface Church {
  name: string;
  location: string;
}

export interface Holiday {
  month: EthMonth;
  day: number;
  name: string;
  details: string;
  churches: Church[];
}

export interface EthDate {
  year: number;
  month: number; // 1-13
  day: number;   // 1-30
}