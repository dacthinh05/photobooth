export type MemeId = string;
export type FrameId = string;

export interface MemePreset {
  id: MemeId;
  text: string;
  emoji?: string;
  isPremium: boolean;
}

export interface CuteFrame {
  id: FrameId;
  name: string;
  description: string;
  borderStyle: 'solid' | 'dashed' | 'dotted' | 'double' | 'groove' | 'ridge';
  borderColor: string;
  backgroundColor: string;
  borderWidth: number;
  borderRadius: number;
  isPremium: boolean;
  category: 'classic' | 'pastel' | 'minimal';
  // Advanced styling
  boxShadow?: string;
  pattern?: 'hearts' | 'dots' | 'stars' | 'flowers';
}

// Minimal, tasteful captions for Korean photobooth style
export const MEME_PRESETS: MemePreset[] = [
  { id: 'date-vn', text: new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }), isPremium: false },
  { id: 'date-ko', text: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, ''), isPremium: false },
  { id: 'time', text: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }), isPremium: false },
  { id: 'best-days', text: 'Best days with you', isPremium: false },
  { id: 'memories', text: 'Making memories', isPremium: false },
  { id: 'together', text: 'Together', isPremium: false },
  { id: 'chaos', text: 'Chaos since 2019', isPremium: false },
  { id: 'survived', text: 'We survived', isPremium: false },
];

// Frames inspired by Penci.vn designs
export const CUTE_FRAMES: CuteFrame[] = [
  // === MINIMAL CATEGORY ===
  {
    id: 'korean-classic',
    name: 'Korean Classic',
    description: 'Clean classic white',
    borderStyle: 'solid',
    borderColor: '#ffffff',
    backgroundColor: '#ffffff',
    borderWidth: 16,
    borderRadius: 0,
    category: 'minimal',
    isPremium: false,
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
  },
  {
    id: 'pure-monochrome',
    name: 'Pure Monochrome',
    description: 'Black & white minimal',
    borderStyle: 'solid',
    borderColor: '#000000',
    backgroundColor: '#000000',
    borderWidth: 12,
    borderRadius: 0,
    category: 'minimal',
    isPremium: false,
    boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
  },
  {
    id: 'retro-film',
    name: 'Retro Film',
    description: '90s film aesthetic',
    borderStyle: 'solid',
    borderColor: '#f5f5dc',
    backgroundColor: '#fffef0',
    borderWidth: 20,
    borderRadius: 4,
    category: 'minimal',
    isPremium: false,
    boxShadow: '0 6px 16px rgba(245,245,220,0.4)'
  },
  {
    id: 'modern-grey',
    name: 'Modern Grey',
    description: 'Sleek professional',
    borderStyle: 'solid',
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f8f8',
    borderWidth: 10,
    borderRadius: 12,
    category: 'minimal',
    isPremium: false,
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
  },
  {
    id: 'simple-white',
    name: 'Đơn Giản Trắng',
    description: 'Minimalist white',
    borderStyle: 'solid',
    borderColor: '#fafafa',
    backgroundColor: '#ffffff',
    borderWidth: 18,
    borderRadius: 8,
    category: 'minimal',
    isPremium: false,
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
  },

  // === PASTEL CATEGORY (Inspired by Penci.vn) ===
  {
    id: 'born-chiec-hong',
    name: 'Born Chiếc Hồng',
    description: 'Soft pink border',
    borderStyle: 'solid',
    borderColor: '#ffb3d9',
    backgroundColor: '#fff5fa',
    borderWidth: 14,
    borderRadius: 20,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 20px rgba(255,179,217,0.3)'
  },
  {
    id: 'cute-genz',
    name: 'Cute GenZ',
    description: 'Playful pink',
    borderStyle: 'solid',
    borderColor: '#ff9ec7',
    backgroundColor: '#fff0f6',
    borderWidth: 12,
    borderRadius: 24,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 8px 24px rgba(255,158,199,0.25)',
    pattern: 'hearts'
  },
  {
    id: 'korean-hearts',
    name: 'Korean Hearts',
    description: 'Pastel pink hearts',
    borderStyle: 'double',
    borderColor: '#ffb3d9',
    backgroundColor: '#fff5fa',
    borderWidth: 8,
    borderRadius: 16,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 4px 16px rgba(255,179,217,0.2)',
    pattern: 'hearts'
  },
  {
    id: 'sakura-spring',
    name: 'Sakura Spring',
    description: 'Cherry blossom',
    borderStyle: 'solid',
    borderColor: '#ffc0e0',
    backgroundColor: '#fff8fc',
    borderWidth: 16,
    borderRadius: 20,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 18px rgba(255,192,224,0.25)',
    pattern: 'flowers'
  },
  {
    id: 'mint-fresh',
    name: 'Mint Fresh',
    description: 'Soft mint',
    borderStyle: 'solid',
    borderColor: '#a8e6cf',
    backgroundColor: '#f0fff8',
    borderWidth: 14,
    borderRadius: 18,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 18px rgba(168,230,207,0.25)'
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    description: 'Light purple',
    borderStyle: 'solid',
    borderColor: '#d4b5f7',
    backgroundColor: '#f8f5ff',
    borderWidth: 14,
    borderRadius: 18,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 18px rgba(212,181,247,0.25)'
  },
  {
    id: 'peach-soft',
    name: 'Peach Soft',
    description: 'Warm peach',
    borderStyle: 'solid',
    borderColor: '#ffd4a3',
    backgroundColor: '#fff8f0',
    borderWidth: 14,
    borderRadius: 18,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 18px rgba(255,212,163,0.25)'
  },
  {
    id: 'vuon-hoa',
    name: 'Vườn Hoa',
    description: 'Botanical garden',
    borderStyle: 'solid',
    borderColor: '#c8e6c9',
    backgroundColor: '#fafffa',
    borderWidth: 16,
    borderRadius: 20,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 20px rgba(200,230,201,0.3)',
    pattern: 'flowers'
  },
  {
    id: 'baby-blue',
    name: 'Baby Blue',
    description: 'Soft sky blue',
    borderStyle: 'solid',
    borderColor: '#b3d9ff',
    backgroundColor: '#f5faff',
    borderWidth: 14,
    borderRadius: 18,
    category: 'pastel',
    isPremium: false,
    boxShadow: '0 6px 18px rgba(179,217,255,0.25)'
  },

  // === CLASSIC CATEGORY ===
  {
    id: 'vn-lotus',
    name: 'Vietnamese Lotus',
    description: 'Traditional gold',
    borderStyle: 'double',
    borderColor: '#d4af37',
    backgroundColor: '#fff9e6',
    borderWidth: 12,
    borderRadius: 8,
    category: 'classic',
    isPremium: true,
    boxShadow: '0 8px 24px rgba(212,175,55,0.3)',
    pattern: 'flowers'
  },
  {
    id: 'polaroid-vintage',
    name: 'Polaroid Vintage',
    description: 'Classic instant',
    borderStyle: 'solid',
    borderColor: '#f5f5f0',
    backgroundColor: '#ffffff',
    borderWidth: 20,
    borderRadius: 4,
    category: 'classic',
    isPremium: false,
    boxShadow: '0 4px 16px rgba(0,0,0,0.12)'
  },
  {
    id: 'doodle-fun',
    name: 'Doodle Fun',
    description: 'Hand-drawn playful',
    borderStyle: 'dashed',
    borderColor: '#ff9999',
    backgroundColor: '#fffef5',
    borderWidth: 8,
    borderRadius: 24,
    category: 'classic',
    isPremium: false,
    boxShadow: '0 4px 16px rgba(255,153,153,0.2)',
    pattern: 'dots'
  },
  {
    id: 'tot-nghiep-vang',
    name: 'Tốt Nghiệp Vàng',
    description: 'Graduation gold',
    borderStyle: 'solid',
    borderColor: '#f0d090',
    backgroundColor: '#fffcf0',
    borderWidth: 16,
    borderRadius: 12,
    category: 'classic',
    isPremium: false,
    boxShadow: '0 8px 24px rgba(240,208,144,0.3)',
    pattern: 'stars'
  },
  {
    id: 'gia-dinh-am-ap',
    name: 'Gia Đình Ấm Áp',
    description: 'Warm family',
    borderStyle: 'solid',
    borderColor: '#e8d4c0',
    backgroundColor: '#fffaf5',
    borderWidth: 14,
    borderRadius: 16,
    category: 'classic',
    isPremium: false,
    boxShadow: '0 6px 20px rgba(232,212,192,0.3)'
  },
  {
    id: 'sinh-nhat-vui',
    name: 'Sinh Nhật Vui',
    description: 'Birthday party',
    borderStyle: 'solid',
    borderColor: '#ffd4e5',
    backgroundColor: '#fff5fa',
    borderWidth: 14,
    borderRadius: 20,
    category: 'classic',
    isPremium: false,
    boxShadow: '0 6px 20px rgba(255,212,229,0.3)',
    pattern: 'stars'
  },
  {
    id: 'tinh-yeu-lang-man',
    name: 'Tình Yêu Lãng Mạn',
    description: 'Romantic love',
    borderStyle: 'double',
    borderColor: '#ffb3c1',
    backgroundColor: '#fff0f5',
    borderWidth: 10,
    borderRadius: 18,
    category: 'classic',
    isPremium: false,
    boxShadow: '0 8px 24px rgba(255,179,193,0.3)',
    pattern: 'hearts'
  },
  {
    id: 'le-hoi-do',
    name: 'Lễ Hội Đỏ',
    description: 'Festival red',
    borderStyle: 'solid',
    borderColor: '#ff6b6b',
    backgroundColor: '#fff5f5',
    borderWidth: 16,
    borderRadius: 12,
    category: 'classic',
    isPremium: true,
    boxShadow: '0 8px 24px rgba(255,107,107,0.3)',
    pattern: 'flowers'
  },
  {
    id: 'idol-star',
    name: 'Idol Star',
    description: 'K-pop inspired',
    borderStyle: 'solid',
    borderColor: '#e0b3ff',
    backgroundColor: '#faf5ff',
    borderWidth: 14,
    borderRadius: 20,
    category: 'classic',
    isPremium: true,
    boxShadow: '0 8px 24px rgba(224,179,255,0.3)',
    pattern: 'stars'
  },
];

export const FREE_MEMES = MEME_PRESETS.filter(m => !m.isPremium);
export const PREMIUM_MEMES = MEME_PRESETS.filter(m => m.isPremium);
export const FREE_FRAMES = CUTE_FRAMES.filter(f => !f.isPremium);
export const PREMIUM_FRAMES = CUTE_FRAMES.filter(f => f.isPremium);
