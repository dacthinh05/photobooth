export type LayoutId = 'korean-strip' | 'korean-grid' | 'minimal-polaroid' | 'six-cut-strip' | 'single-portrait' | 'triple-horizontal';

export interface PhotoboothLayout {
  id: LayoutId;
  name: string;
  description: string;
  isPremium: boolean;
  minPhotos: number;
  maxPhotos: number;
  previewAspect: 'portrait' | 'square' | 'landscape';
}

export interface PhotoData {
  id: string;
  url?: string;
  color: string;
  label: string;
}

export const LAYOUTS: PhotoboothLayout[] = [
  {
    id: 'korean-strip',
    name: '인생네컷',
    description: 'Korean photo strip',
    isPremium: false,
    minPhotos: 4,
    maxPhotos: 4,
    previewAspect: 'portrait',
  },
  {
    id: 'korean-grid',
    name: '2×2 Grid',
    description: 'Clean square grid',
    isPremium: false,
    minPhotos: 4,
    maxPhotos: 4,
    previewAspect: 'portrait',
  },
  {
    id: 'minimal-polaroid',
    name: 'Polaroid',
    description: 'Minimal polaroid stack',
    isPremium: false,
    minPhotos: 4,
    maxPhotos: 4,
    previewAspect: 'portrait',
  },
  {
    id: 'six-cut-strip',
    name: '6-Cut Strip',
    description: 'Extended vertical strip',
    isPremium: false,
    minPhotos: 6,
    maxPhotos: 6,
    previewAspect: 'portrait',
  },
  {
    id: 'single-portrait',
    name: 'Single Portrait',
    description: 'One large photo',
    isPremium: false,
    minPhotos: 1,
    maxPhotos: 1,
    previewAspect: 'portrait',
  },
  {
    id: 'triple-horizontal',
    name: '3-Cut Horizontal',
    description: 'Wide landscape strip',
    isPremium: false,
    minPhotos: 3,
    maxPhotos: 3,
    previewAspect: 'landscape',
  },
];

export const FREE_LAYOUTS = LAYOUTS.filter(l => !l.isPremium);
export const PREMIUM_LAYOUTS = LAYOUTS.filter(l => l.isPremium);