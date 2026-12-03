import { Platform } from 'react-native';

export const colors = {
  ink: '#101827',
  inkSoft: '#1A2436',
  inkDeep: '#0B111C',
  ivory: '#F5F3EE',
  ivoryMuted: '#EAE6DC',
  electric: '#315CFF',
  electricPressed: '#2149E0',
  lime: '#C7F36B',
  muted: '#788294',
  mutedOnDark: '#9BA5B8',
  white: '#FFFFFF',
  ruleLight: 'rgba(16, 24, 39, 0.12)',
  ruleDark: 'rgba(245, 243, 238, 0.15)',
} as const;

export const fonts = {
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace',
  }),
  sans: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
} as const;

export const spacing = {
  xs: 6,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 36,
} as const;
