import type { ThemeId } from '../types/game';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  subtitle: string;
  metaColor: string;
  swatchGradient: string;
  accentHex: string;
  cardBgHex: string;
  shareStops: [string, string, string];
  shareGlow: string;
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'classic',
    name: 'کلاسیک',
    subtitle: 'مۆر و شین',
    metaColor: '#1e1b4b',
    swatchGradient: 'linear-gradient(135deg, #3b0764 0%, #1d4ed8 55%, #ef4444 100%)',
    accentHex: '#ef4444',
    cardBgHex: '#1b1647',
    shareStops: ['#1b1647', '#3b0764', '#1d4ed8'],
    shareGlow: 'rgba(251, 191, 36, 0.28)',
  },
  {
    id: 'fire',
    name: 'شەوی ئاگرین',
    subtitle: 'سوور و ڕەش',
    metaColor: '#14080c',
    swatchGradient: 'linear-gradient(135deg, #09090b 0%, #7f1d1d 55%, #f97316 100%)',
    accentHex: '#f97316',
    cardBgHex: '#1f0d12',
    shareStops: ['#0d0608', '#450a0a', '#b91c1c'],
    shareGlow: 'rgba(249, 115, 22, 0.34)',
  },
  {
    id: 'newroz',
    name: 'نەورۆز',
    subtitle: 'سەوز و زێڕین',
    metaColor: '#072219',
    swatchGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 55%, #facc15 100%)',
    accentHex: '#facc15',
    cardBgHex: '#0a2b20',
    shareStops: ['#052117', '#065f46', '#15803d'],
    shareGlow: 'rgba(250, 204, 21, 0.34)',
  },
];

export const THEME_MAP: Record<ThemeId, ThemeMeta> = THEMES.reduce(
  (acc, theme) => {
    acc[theme.id] = theme;
    return acc;
  },
  {} as Record<ThemeId, ThemeMeta>
);
