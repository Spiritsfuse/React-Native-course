import { Platform } from 'react-native';

/**
 * CampusStore "notebook" palette.
 * The whole app is styled like a page from a ruled college notebook:
 * cream paper, navy ink, a red margin line and a yellow highlighter.
 */
export const Palette = {
  paper: '#FBF7EE',
  paperDeep: '#F3ECDD',
  card: '#FFFFFF',
  ink: '#1D2A44',
  inkSoft: '#55607A',
  inkFaint: '#8A93A8',
  rule: '#C9D6EA',
  margin: '#E4572E',
  highlighter: '#FFE066',
  mint: '#BFE8CF',
  sky: '#CFE3FF',
  blush: '#FFD6CC',
} as const;

export const Fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, "Times New Roman", serif' }),
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: '"Courier New", Menlo, monospace' }),
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;
