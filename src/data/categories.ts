import type { CategoryMeta, CategoryId } from '../types/game';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'general',
    name: 'زانیاری گشتی',
    subtitle: 'پرسیارە جۆراوجۆرەکان',
    icon: 'Sparkles',
    gradient: 'from-amber-400 to-orange-500',
    accentHex: '#f59e0b',
  },
  {
    id: 'food',
    name: 'خواردن و خواردنەوە',
    subtitle: 'چێشتلێنان و تامەکان',
    icon: 'UtensilsCrossed',
    gradient: 'from-rose-400 to-red-600',
    accentHex: '#f43f5e',
  },
  {
    id: 'animals',
    name: 'ئاژەڵان',
    subtitle: 'جیهانی گیانداران',
    icon: 'PawPrint',
    gradient: 'from-emerald-400 to-teal-600',
    accentHex: '#10b981',
  },
  {
    id: 'nature',
    name: 'سروشت',
    subtitle: 'دارستان و دیاردەکان',
    icon: 'Trees',
    gradient: 'from-green-400 to-emerald-600',
    accentHex: '#22c55e',
  },
  {
    id: 'history',
    name: 'مێژوو',
    subtitle: 'ڕووداو و شارستانیەت',
    icon: 'Landmark',
    gradient: 'from-yellow-400 to-amber-600',
    accentHex: '#eab308',
  },
  {
    id: 'science',
    name: 'زانست',
    subtitle: 'فیزیا، کیمیا و زیندەزانی',
    icon: 'FlaskConical',
    gradient: 'from-cyan-400 to-blue-600',
    accentHex: '#06b6d4',
  },
  {
    id: 'geography',
    name: 'جوگرافیا',
    subtitle: 'وڵاتان، شار و چیاکان',
    icon: 'Globe2',
    gradient: 'from-sky-400 to-indigo-600',
    accentHex: '#38bdf8',
  },
  {
    id: 'sports',
    name: 'وەرزش',
    subtitle: 'تۆپی پێ و یارییەکان',
    icon: 'Trophy',
    gradient: 'from-orange-400 to-red-500',
    accentHex: '#fb923c',
  },
  {
    id: 'technology',
    name: 'تەکنەلۆژیا',
    subtitle: 'ئەندازیاری و دیجیتاڵ',
    icon: 'Cpu',
    gradient: 'from-violet-400 to-purple-600',
    accentHex: '#a78bfa',
  },
  {
    id: 'entertainment',
    name: 'کات بەسەربردن و هونەر',
    subtitle: 'سینەما، مۆسیقا و ئەدەب',
    icon: 'Clapperboard',
    gradient: 'from-pink-400 to-fuchsia-600',
    accentHex: '#ec4899',
  },
  {
    id: 'custom',
    name: 'پرسیاری من',
    subtitle: 'پرسیارە تایبەتەکانی خۆت',
    icon: 'PenLine',
    gradient: 'from-fuchsia-500 to-pink-600',
    accentHex: '#d946ef',
  },
];

export const ALL_CATEGORY_IDS: CategoryId[] = CATEGORIES.map((c) => c.id);

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);

export const PLAYER_AVATAR_COLORS: string[] = [
  '#ef4444',
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
  '#f97316',
  '#14b8a6',
  '#6366f1',
];

export const PLAYER_AVATAR_EMOJIS: string[] = [
  '🦁',
  '🦅',
  '🐺',
  '🐯',
  '🦊',
  '🐼',
  '👑',
  '🔥',
  '⚡',
  '🌟',
  '🚀',
  '🎯',
  '🎮',
  '⚽',
  '🎸',
  '💎',
  '🧠',
  '🌸',
];

export const ANSWER_LETTERS: [string, string, string, string] = ['ا', 'ب', 'ج', 'د'];
