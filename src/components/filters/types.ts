export type FilterId = 'original' | 'korean-clean' | 'retro-film' | 'cute-soft' | 'bw' | 'y2k';

export interface PhotoFilter {
  id: FilterId;
  name: string;
  cssFilter: string;
  isPremium: boolean;
}

export const FILTERS: PhotoFilter[] = [
  { id: 'original', name: 'Original', cssFilter: '', isPremium: false },
  {
    id: 'korean-clean',
    name: 'Korean Clean',
    cssFilter: 'brightness(1.1) contrast(0.9) saturate(1.05) blur(0.2px)',
    isPremium: false
  },
  {
    id: 'retro-film',
    name: 'Retro Film',
    cssFilter: 'sepia(0.2) contrast(1.1) brightness(0.95) saturate(1.2)',
    isPremium: false
  },
  {
    id: 'cute-soft',
    name: 'Cute Soft',
    cssFilter: 'saturate(1.3) hue-rotate(-10deg) brightness(1.1) contrast(0.95)',
    isPremium: false
  },
  { id: 'bw', name: 'B&W Classic', cssFilter: 'grayscale(1) contrast(1.1)', isPremium: false },
  { id: 'y2k', name: 'Ultra Y2K', cssFilter: 'saturate(1.6) hue-rotate(15deg) brightness(1.1)', isPremium: true },
];

export const FREE_FILTERS = FILTERS.filter(f => !f.isPremium);
export const PREMIUM_FILTERS = FILTERS.filter(f => f.isPremium);
