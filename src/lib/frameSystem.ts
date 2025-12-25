/**
 * PHOTOBOOTH FRAME SYSTEM
 * Comprehensive frame definitions for Vietnamese photobooth styles
 */

export type FrameId = string;
export type FrameTheme = 'minimal' | 'cute' | 'wedding' | 'retro' | 'korean' | 'youth' | 'classic';

export interface FrameConfig {
    id: FrameId;
    name: string;
    nameVi: string;
    description: string;
    theme: FrameTheme;

    // Border styling
    borderWidth: number; // px
    borderStyle: 'solid' | 'double' | 'dashed' | 'dotted' | 'groove' | 'ridge' | 'none';
    borderColor: string;
    borderRadius: number; // px

    // Background
    backgroundColor: string;
    backgroundGradient?: string; // CSS gradient
    backgroundTexture?: 'paper' | 'fabric' | 'grain' | 'noise';

    // Effects
    boxShadow?: string;
    innerShadow?: string;

    // Decorative elements
    cornerDecoration?: 'hearts' | 'stars' | 'flowers' | 'dots' | 'ribbons' | 'tape';
    cornerSize?: number; // px

    // Advanced styling
    pattern?: 'hearts' | 'stars' | 'flowers' | 'dots' | 'stripes' | 'polka';
    patternOpacity?: number;

    isPremium: boolean;
    tags: string[];
}

// ============================================
// FRAME PRESETS (30+ Frames)
// ============================================

export const PHOTOBOOTH_FRAMES: FrameConfig[] = [
    // === MINIMAL / CLEAN THEME (6 frames) ===
    {
        id: 'minimal-pure-white',
        name: 'Pure White',
        nameVi: 'Trắng Tinh Khiết',
        description: 'Clean white border',
        theme: 'minimal',
        borderWidth: 20,
        borderStyle: 'solid',
        borderColor: '#ffffff',
        borderRadius: 0,
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        isPremium: false,
        tags: ['clean', 'simple', 'professional']
    },
    {
        id: 'minimal-black-frame',
        name: 'Black Frame',
        nameVi: 'Khung Đen',
        description: 'Bold black border',
        theme: 'minimal',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#000000',
        borderRadius: 0,
        backgroundColor: '#000000',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        isPremium: false,
        tags: ['bold', 'modern', 'contrast']
    },
    {
        id: 'minimal-grey-modern',
        name: 'Modern Grey',
        nameVi: 'Xám Hiện Đại',
        description: 'Sleek grey frame',
        theme: 'minimal',
        borderWidth: 12,
        borderStyle: 'solid',
        borderColor: '#e0e0e0',
        borderRadius: 8,
        backgroundColor: '#f5f5f5',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        isPremium: false,
        tags: ['modern', 'neutral', 'professional']
    },
    {
        id: 'minimal-thin-elegant',
        name: 'Thin Elegant',
        nameVi: 'Thanh Mảnh Thanh Lịch',
        description: 'Ultra-thin border',
        theme: 'minimal',
        borderWidth: 4,
        borderStyle: 'solid',
        borderColor: '#d0d0d0',
        borderRadius: 0,
        backgroundColor: '#fafafa',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        isPremium: false,
        tags: ['elegant', 'subtle', 'refined']
    },
    {
        id: 'minimal-double-line',
        name: 'Double Line',
        nameVi: 'Đường Kép',
        description: 'Classic double border',
        theme: 'minimal',
        borderWidth: 10,
        borderStyle: 'double',
        borderColor: '#333333',
        borderRadius: 0,
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
        isPremium: false,
        tags: ['classic', 'formal', 'traditional']
    },
    {
        id: 'minimal-rounded-soft',
        name: 'Soft Rounded',
        nameVi: 'Bo Tròn Mềm Mại',
        description: 'Gentle rounded corners',
        theme: 'minimal',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#f0f0f0',
        borderRadius: 24,
        backgroundColor: '#ffffff',
        boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
        isPremium: false,
        tags: ['soft', 'modern', 'friendly']
    },

    // === CUTE / PASTEL THEME (8 frames) ===
    {
        id: 'cute-pink-dream',
        name: 'Pink Dream',
        nameVi: 'Giấc Mơ Hồng',
        description: 'Soft pink with hearts',
        theme: 'cute',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#ffb3d9',
        borderRadius: 20,
        backgroundColor: '#fff5fa',
        boxShadow: '0 8px 24px rgba(255,179,217,0.3)',
        cornerDecoration: 'hearts',
        cornerSize: 40,
        pattern: 'hearts',
        patternOpacity: 0.1,
        isPremium: false,
        tags: ['cute', 'pink', 'romantic', 'sweet']
    },
    {
        id: 'cute-pastel-rainbow',
        name: 'Pastel Rainbow',
        nameVi: 'Cầu Vồng Pastel',
        description: 'Multi-color pastel border',
        theme: 'cute',
        borderWidth: 18,
        borderStyle: 'solid',
        borderColor: '#ffd4e5',
        borderRadius: 24,
        backgroundColor: '#fffef8',
        backgroundGradient: 'linear-gradient(135deg, #fff5f8 0%, #f5f8ff 50%, #f8fff5 100%)',
        boxShadow: '0 6px 20px rgba(255,212,229,0.25)',
        pattern: 'stars',
        patternOpacity: 0.12,
        isPremium: false,
        tags: ['cute', 'colorful', 'fun', 'cheerful']
    },
    {
        id: 'cute-mint-fresh',
        name: 'Mint Fresh',
        nameVi: 'Bạc Hà Tươi Mát',
        description: 'Cool mint border',
        theme: 'cute',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#a8e6cf',
        borderRadius: 18,
        backgroundColor: '#f0fff8',
        boxShadow: '0 6px 18px rgba(168,230,207,0.25)',
        cornerDecoration: 'flowers',
        cornerSize: 35,
        isPremium: false,
        tags: ['cute', 'fresh', 'mint', 'calm']
    },
    {
        id: 'cute-lavender-dream',
        name: 'Lavender Dream',
        nameVi: 'Giấc Mơ Lavender',
        description: 'Soft purple border',
        theme: 'cute',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#d4b5f7',
        borderRadius: 20,
        backgroundColor: '#f8f5ff',
        boxShadow: '0 6px 20px rgba(212,181,247,0.25)',
        pattern: 'flowers',
        patternOpacity: 0.15,
        isPremium: false,
        tags: ['cute', 'purple', 'dreamy', 'soft']
    },
    {
        id: 'cute-peach-soft',
        name: 'Peach Soft',
        nameVi: 'Đào Mềm Mại',
        description: 'Warm peach tones',
        theme: 'cute',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#ffd4a3',
        borderRadius: 18,
        backgroundColor: '#fff8f0',
        boxShadow: '0 6px 18px rgba(255,212,163,0.25)',
        isPremium: false,
        tags: ['cute', 'warm', 'peach', 'cozy']
    },
    {
        id: 'cute-baby-blue',
        name: 'Baby Blue',
        nameVi: 'Xanh Em Bé',
        description: 'Soft sky blue',
        theme: 'cute',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#b3d9ff',
        borderRadius: 18,
        backgroundColor: '#f5faff',
        boxShadow: '0 6px 18px rgba(179,217,255,0.25)',
        cornerDecoration: 'stars',
        cornerSize: 32,
        isPremium: false,
        tags: ['cute', 'blue', 'calm', 'baby']
    },
    {
        id: 'cute-doodle-fun',
        name: 'Doodle Fun',
        nameVi: 'Vẽ Nguệch Ngoạc Vui',
        description: 'Hand-drawn style',
        theme: 'cute',
        borderWidth: 10,
        borderStyle: 'dashed',
        borderColor: '#ff9999',
        borderRadius: 24,
        backgroundColor: '#fffef5',
        boxShadow: '0 4px 16px rgba(255,153,153,0.2)',
        pattern: 'dots',
        patternOpacity: 0.2,
        isPremium: false,
        tags: ['cute', 'playful', 'doodle', 'fun']
    },
    {
        id: 'cute-kawaii-pink',
        name: 'Kawaii Pink',
        nameVi: 'Hồng Kawaii',
        description: 'Super cute pink',
        theme: 'cute',
        borderWidth: 18,
        borderStyle: 'solid',
        borderColor: '#ff9ec7',
        borderRadius: 28,
        backgroundColor: '#fff0f6',
        boxShadow: '0 8px 24px rgba(255,158,199,0.3)',
        cornerDecoration: 'hearts',
        cornerSize: 45,
        pattern: 'hearts',
        patternOpacity: 0.15,
        isPremium: true,
        tags: ['cute', 'kawaii', 'pink', 'adorable']
    },

    // === WEDDING / ROMANTIC THEME (6 frames) ===
    {
        id: 'wedding-elegant-gold',
        name: 'Elegant Gold',
        nameVi: 'Vàng Thanh Lịch',
        description: 'Luxurious gold border',
        theme: 'wedding',
        borderWidth: 20,
        borderStyle: 'double',
        borderColor: '#d4af37',
        borderRadius: 8,
        backgroundColor: '#fff9e6',
        boxShadow: '0 8px 32px rgba(212,175,55,0.3)',
        cornerDecoration: 'flowers',
        cornerSize: 50,
        isPremium: true,
        tags: ['wedding', 'luxury', 'gold', 'elegant']
    },
    {
        id: 'wedding-romantic-rose',
        name: 'Romantic Rose',
        nameVi: 'Hoa Hồng Lãng Mạn',
        description: 'Rose pink with floral',
        theme: 'wedding',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#ffb3c1',
        borderRadius: 16,
        backgroundColor: '#fff0f5',
        boxShadow: '0 8px 24px rgba(255,179,193,0.3)',
        cornerDecoration: 'flowers',
        cornerSize: 48,
        pattern: 'flowers',
        patternOpacity: 0.12,
        isPremium: false,
        tags: ['wedding', 'romantic', 'rose', 'love']
    },
    {
        id: 'wedding-classic-white',
        name: 'Classic White Wedding',
        nameVi: 'Cưới Trắng Cổ Điển',
        description: 'Pure white with lace',
        theme: 'wedding',
        borderWidth: 24,
        borderStyle: 'solid',
        borderColor: '#ffffff',
        borderRadius: 12,
        backgroundColor: '#ffffff',
        boxShadow: '0 6px 24px rgba(0,0,0,0.1)',
        innerShadow: 'inset 0 0 20px rgba(0,0,0,0.05)',
        cornerDecoration: 'flowers',
        cornerSize: 55,
        isPremium: true,
        tags: ['wedding', 'classic', 'white', 'pure']
    },
    {
        id: 'wedding-champagne',
        name: 'Champagne Elegance',
        nameVi: 'Champagne Thanh Lịch',
        description: 'Soft champagne tones',
        theme: 'wedding',
        borderWidth: 18,
        borderStyle: 'solid',
        borderColor: '#f0e6d2',
        borderRadius: 10,
        backgroundColor: '#fffcf5',
        boxShadow: '0 6px 20px rgba(240,230,210,0.3)',
        isPremium: false,
        tags: ['wedding', 'champagne', 'elegant', 'soft']
    },
    {
        id: 'wedding-blush-pink',
        name: 'Blush Pink',
        nameVi: 'Hồng Nhạt Nhẹ Nhàng',
        description: 'Delicate blush pink',
        theme: 'wedding',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#ffd4e5',
        borderRadius: 18,
        backgroundColor: '#fff5fa',
        boxShadow: '0 6px 20px rgba(255,212,229,0.25)',
        cornerDecoration: 'hearts',
        cornerSize: 42,
        isPremium: false,
        tags: ['wedding', 'blush', 'pink', 'delicate']
    },
    {
        id: 'wedding-silver-frame',
        name: 'Silver Frame',
        nameVi: 'Khung Bạc',
        description: 'Metallic silver border',
        theme: 'wedding',
        borderWidth: 20,
        borderStyle: 'ridge',
        borderColor: '#c0c0c0',
        borderRadius: 6,
        backgroundColor: '#f8f8f8',
        boxShadow: '0 8px 28px rgba(192,192,192,0.4)',
        isPremium: true,
        tags: ['wedding', 'silver', 'metallic', 'luxury']
    },

    // === RETRO / FILM THEME (5 frames) ===
    {
        id: 'retro-vintage-film',
        name: 'Vintage Film',
        nameVi: 'Phim Cổ Điển',
        description: 'Classic film border',
        theme: 'retro',
        borderWidth: 22,
        borderStyle: 'solid',
        borderColor: '#f5f5dc',
        borderRadius: 4,
        backgroundColor: '#fffef0',
        boxShadow: '0 6px 20px rgba(245,245,220,0.4)',
        backgroundTexture: 'grain',
        isPremium: false,
        tags: ['retro', 'vintage', 'film', 'classic']
    },
    {
        id: 'retro-polaroid-classic',
        name: 'Polaroid Classic',
        nameVi: 'Polaroid Cổ Điển',
        description: 'Instant photo style',
        theme: 'retro',
        borderWidth: 24,
        borderStyle: 'solid',
        borderColor: '#f5f5f0',
        borderRadius: 2,
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
        isPremium: false,
        tags: ['retro', 'polaroid', 'instant', 'vintage']
    },
    {
        id: 'retro-80s-neon',
        name: '80s Neon',
        nameVi: 'Neon Thập Niên 80',
        description: 'Vibrant 80s style',
        theme: 'retro',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#ff00ff',
        borderRadius: 0,
        backgroundColor: '#1a1a1a',
        backgroundGradient: 'linear-gradient(135deg, #1a1a1a 0%, #2d1b4e 100%)',
        boxShadow: '0 0 30px rgba(255,0,255,0.5)',
        isPremium: true,
        tags: ['retro', '80s', 'neon', 'vibrant']
    },
    {
        id: 'retro-sepia-tone',
        name: 'Sepia Tone',
        nameVi: 'Tông Nâu Sepia',
        description: 'Warm sepia border',
        theme: 'retro',
        borderWidth: 18,
        borderStyle: 'solid',
        borderColor: '#d4a574',
        borderRadius: 6,
        backgroundColor: '#f5e6d3',
        boxShadow: '0 6px 18px rgba(212,165,116,0.3)',
        backgroundTexture: 'paper',
        isPremium: false,
        tags: ['retro', 'sepia', 'warm', 'nostalgic']
    },
    {
        id: 'retro-film-strip',
        name: 'Film Strip',
        nameVi: 'Dải Phim',
        description: '35mm film style',
        theme: 'retro',
        borderWidth: 30,
        borderStyle: 'solid',
        borderColor: '#2a2a2a',
        borderRadius: 0,
        backgroundColor: '#1a1a1a',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        isPremium: false,
        tags: ['retro', 'film', '35mm', 'cinema']
    },

    // === KOREAN STYLE THEME (5 frames) ===
    {
        id: 'korean-clean-white',
        name: 'Korean Clean',
        nameVi: 'Hàn Quốc Sạch Sẽ',
        description: 'Clean Korean style',
        theme: 'korean',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#ffffff',
        borderRadius: 0,
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        isPremium: false,
        tags: ['korean', 'clean', 'minimal', 'modern']
    },
    {
        id: 'korean-pastel-pink',
        name: 'Korean Pastel',
        nameVi: 'Hàn Quốc Pastel',
        description: 'Soft Korean pastel',
        theme: 'korean',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#ffc0e0',
        borderRadius: 16,
        backgroundColor: '#fff8fc',
        boxShadow: '0 6px 18px rgba(255,192,224,0.25)',
        pattern: 'hearts',
        patternOpacity: 0.1,
        isPremium: false,
        tags: ['korean', 'pastel', 'cute', 'soft']
    },
    {
        id: 'korean-couple-heart',
        name: 'Korean Couple',
        nameVi: 'Cặp Đôi Hàn Quốc',
        description: 'Romantic couple style',
        theme: 'korean',
        borderWidth: 16,
        borderStyle: 'double',
        borderColor: '#ffb3d9',
        borderRadius: 18,
        backgroundColor: '#fff5fa',
        boxShadow: '0 8px 24px rgba(255,179,217,0.3)',
        cornerDecoration: 'hearts',
        cornerSize: 40,
        pattern: 'hearts',
        patternOpacity: 0.12,
        isPremium: false,
        tags: ['korean', 'couple', 'romantic', 'hearts']
    },
    {
        id: 'korean-idol-star',
        name: 'K-pop Idol',
        nameVi: 'Idol K-pop',
        description: 'K-pop star style',
        theme: 'korean',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#e0b3ff',
        borderRadius: 20,
        backgroundColor: '#faf5ff',
        boxShadow: '0 8px 24px rgba(224,179,255,0.3)',
        cornerDecoration: 'stars',
        cornerSize: 38,
        pattern: 'stars',
        patternOpacity: 0.15,
        isPremium: true,
        tags: ['korean', 'kpop', 'idol', 'star']
    },
    {
        id: 'korean-cafe-aesthetic',
        name: 'Korean Cafe',
        nameVi: 'Cafe Hàn Quốc',
        description: 'Cafe aesthetic style',
        theme: 'korean',
        borderWidth: 12,
        borderStyle: 'solid',
        borderColor: '#e8d4c0',
        borderRadius: 14,
        backgroundColor: '#fffaf5',
        boxShadow: '0 6px 20px rgba(232,212,192,0.25)',
        isPremium: false,
        tags: ['korean', 'cafe', 'aesthetic', 'cozy']
    },

    // === YOUTH / GEN Z THEME (5 frames) ===
    {
        id: 'youth-vibrant-gradient',
        name: 'Vibrant Gradient',
        nameVi: 'Gradient Sống Động',
        description: 'Colorful gradient border',
        theme: 'youth',
        borderWidth: 16,
        borderStyle: 'solid',
        borderColor: '#ff6b9d',
        borderRadius: 24,
        backgroundColor: '#ffffff',
        backgroundGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        boxShadow: '0 8px 28px rgba(102,126,234,0.4)',
        isPremium: true,
        tags: ['youth', 'gradient', 'vibrant', 'modern']
    },
    {
        id: 'youth-neon-pop',
        name: 'Neon Pop',
        nameVi: 'Neon Bật Lên',
        description: 'Bright neon colors',
        theme: 'youth',
        borderWidth: 12,
        borderStyle: 'solid',
        borderColor: '#00ff9f',
        borderRadius: 20,
        backgroundColor: '#1a1a2e',
        boxShadow: '0 0 25px rgba(0,255,159,0.6)',
        isPremium: true,
        tags: ['youth', 'neon', 'bright', 'pop']
    },
    {
        id: 'youth-sticker-bomb',
        name: 'Sticker Bomb',
        nameVi: 'Dán Sticker',
        description: 'Playful sticker style',
        theme: 'youth',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#ffd700',
        borderRadius: 28,
        backgroundColor: '#fffef8',
        boxShadow: '0 6px 20px rgba(255,215,0,0.3)',
        pattern: 'stars',
        patternOpacity: 0.2,
        isPremium: false,
        tags: ['youth', 'sticker', 'playful', 'fun']
    },
    {
        id: 'youth-graffiti-style',
        name: 'Graffiti Style',
        nameVi: 'Phong Cách Graffiti',
        description: 'Urban graffiti border',
        theme: 'youth',
        borderWidth: 18,
        borderStyle: 'solid',
        borderColor: '#ff4757',
        borderRadius: 0,
        backgroundColor: '#2f3542',
        boxShadow: '0 8px 24px rgba(255,71,87,0.4)',
        isPremium: true,
        tags: ['youth', 'graffiti', 'urban', 'street']
    },
    {
        id: 'youth-pastel-genz',
        name: 'Gen Z Pastel',
        nameVi: 'Pastel Gen Z',
        description: 'Trendy Gen Z colors',
        theme: 'youth',
        borderWidth: 14,
        borderStyle: 'solid',
        borderColor: '#ff9ec7',
        borderRadius: 22,
        backgroundColor: '#fff0f6',
        boxShadow: '0 8px 24px rgba(255,158,199,0.25)',
        pattern: 'dots',
        patternOpacity: 0.15,
        isPremium: false,
        tags: ['youth', 'genz', 'pastel', 'trendy']
    },
];

// Helper functions
export const getFramesByTheme = (theme: FrameTheme) => {
    return PHOTOBOOTH_FRAMES.filter(frame => frame.theme === theme);
};

export const getFreeFrames = () => {
    return PHOTOBOOTH_FRAMES.filter(frame => !frame.isPremium);
};

export const getPremiumFrames = () => {
    return PHOTOBOOTH_FRAMES.filter(frame => frame.isPremium);
};

export const getFramesByTags = (tags: string[]) => {
    return PHOTOBOOTH_FRAMES.filter(frame =>
        tags.some(tag => frame.tags.includes(tag))
    );
};
