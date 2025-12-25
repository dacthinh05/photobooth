/**
 * PHOTOBOOTH DECORATION SYSTEM
 * Reusable decorative elements and variation generation logic
 */

import type { LayoutConfig } from './layoutSystem';
import type { FrameConfig } from './frameSystem';

// ============================================
// DECORATION TYPES
// ============================================

export type DecorationId = string;
export type DecorationType = 'icon' | 'sticker' | 'text' | 'stamp' | 'effect';

export interface DecorationConfig {
    id: DecorationId;
    name: string;
    nameVi: string;
    type: DecorationType;
    category: 'hearts' | 'stars' | 'flowers' | 'ribbons' | 'tape' | 'text' | 'stamps' | 'effects';

    // SVG or image path
    asset?: string;

    // Positioning
    position: 'corner' | 'edge' | 'center' | 'random' | 'custom';
    defaultX?: number; // percentage
    defaultY?: number; // percentage

    // Styling
    size: number; // px
    color?: string;
    opacity: number;
    rotation?: number;

    // Behavior
    isToggleable: boolean;
    isPremium: boolean;
    tags: string[];
}

// ============================================
// DECORATION PRESETS
// ============================================

export const DECORATIONS: DecorationConfig[] = [
    // === HEARTS ===
    {
        id: 'heart-corner-pink',
        name: 'Pink Heart Corner',
        nameVi: 'Tim Hồng Góc',
        type: 'icon',
        category: 'hearts',
        position: 'corner',
        size: 40,
        color: '#ffb3d9',
        opacity: 0.8,
        isToggleable: true,
        isPremium: false,
        tags: ['cute', 'romantic', 'pink']
    },
    {
        id: 'heart-scattered',
        name: 'Scattered Hearts',
        nameVi: 'Tim Rải Rác',
        type: 'sticker',
        category: 'hearts',
        position: 'random',
        size: 30,
        color: '#ff9ec7',
        opacity: 0.6,
        isToggleable: true,
        isPremium: false,
        tags: ['cute', 'romantic', 'playful']
    },
    {
        id: 'heart-border',
        name: 'Heart Border',
        nameVi: 'Viền Tim',
        type: 'icon',
        category: 'hearts',
        position: 'edge',
        size: 25,
        color: '#ffb3c1',
        opacity: 0.7,
        isToggleable: true,
        isPremium: true,
        tags: ['romantic', 'wedding', 'decorative']
    },

    // === STARS ===
    {
        id: 'star-corner-gold',
        name: 'Gold Star Corner',
        nameVi: 'Sao Vàng Góc',
        type: 'icon',
        category: 'stars',
        position: 'corner',
        size: 45,
        color: '#ffd700',
        opacity: 0.85,
        isToggleable: true,
        isPremium: false,
        tags: ['celebration', 'gold', 'festive']
    },
    {
        id: 'star-sparkle',
        name: 'Sparkle Stars',
        nameVi: 'Sao Lấp Lánh',
        type: 'sticker',
        category: 'stars',
        position: 'random',
        size: 20,
        color: '#ffffff',
        opacity: 0.9,
        isToggleable: true,
        isPremium: false,
        tags: ['sparkle', 'magic', 'celebration']
    },
    {
        id: 'star-trail',
        name: 'Star Trail',
        nameVi: 'Dải Sao',
        type: 'effect',
        category: 'stars',
        position: 'custom',
        size: 35,
        color: '#e0b3ff',
        opacity: 0.6,
        isToggleable: true,
        isPremium: true,
        tags: ['magical', 'dreamy', 'kpop']
    },

    // === FLOWERS ===
    {
        id: 'flower-corner-rose',
        name: 'Rose Corner',
        nameVi: 'Hoa Hồng Góc',
        type: 'icon',
        category: 'flowers',
        position: 'corner',
        size: 50,
        color: '#ffb3c1',
        opacity: 0.75,
        isToggleable: true,
        isPremium: false,
        tags: ['romantic', 'wedding', 'elegant']
    },
    {
        id: 'flower-sakura',
        name: 'Sakura Petals',
        nameVi: 'Cánh Hoa Anh Đào',
        type: 'sticker',
        category: 'flowers',
        position: 'random',
        size: 28,
        color: '#ffc0e0',
        opacity: 0.65,
        isToggleable: true,
        isPremium: false,
        tags: ['spring', 'japanese', 'delicate']
    },
    {
        id: 'flower-wreath',
        name: 'Floral Wreath',
        nameVi: 'Vòng Hoa',
        type: 'icon',
        category: 'flowers',
        position: 'center',
        size: 120,
        color: '#c8e6c9',
        opacity: 0.5,
        isToggleable: true,
        isPremium: true,
        tags: ['wedding', 'elegant', 'decorative']
    },

    // === RIBBONS ===
    {
        id: 'ribbon-corner-red',
        name: 'Red Ribbon',
        nameVi: 'Ruy Băng Đỏ',
        type: 'sticker',
        category: 'ribbons',
        position: 'corner',
        size: 60,
        color: '#ff6b6b',
        opacity: 0.9,
        isToggleable: true,
        isPremium: false,
        tags: ['celebration', 'gift', 'festive']
    },
    {
        id: 'ribbon-bow',
        name: 'Bow Ribbon',
        nameVi: 'Nơ Ruy Băng',
        type: 'sticker',
        category: 'ribbons',
        position: 'custom',
        defaultX: 50,
        defaultY: 10,
        size: 70,
        color: '#ffd4e5',
        opacity: 0.85,
        isToggleable: true,
        isPremium: false,
        tags: ['cute', 'gift', 'decorative']
    },

    // === TAPE ===
    {
        id: 'tape-washi-pink',
        name: 'Pink Washi Tape',
        nameVi: 'Băng Keo Washi Hồng',
        type: 'sticker',
        category: 'tape',
        position: 'edge',
        size: 40,
        color: '#ffb3d9',
        opacity: 0.7,
        rotation: 45,
        isToggleable: true,
        isPremium: false,
        tags: ['cute', 'scrapbook', 'casual']
    },
    {
        id: 'tape-masking',
        name: 'Masking Tape',
        nameVi: 'Băng Keo Che',
        type: 'sticker',
        category: 'tape',
        position: 'custom',
        size: 35,
        color: '#f0f0f0',
        opacity: 0.8,
        rotation: -15,
        isToggleable: true,
        isPremium: false,
        tags: ['casual', 'scrapbook', 'minimal']
    },

    // === TEXT LABELS ===
    {
        id: 'text-handwritten-love',
        name: 'Handwritten "Love"',
        nameVi: 'Chữ Viết Tay "Love"',
        type: 'text',
        category: 'text',
        position: 'custom',
        defaultX: 50,
        defaultY: 90,
        size: 48,
        color: '#ff9ec7',
        opacity: 0.9,
        isToggleable: true,
        isPremium: false,
        tags: ['romantic', 'handwritten', 'cute']
    },
    {
        id: 'text-date-stamp',
        name: 'Date Stamp',
        nameVi: 'Dấu Ngày Tháng',
        type: 'text',
        category: 'stamps',
        position: 'custom',
        defaultX: 85,
        defaultY: 95,
        size: 24,
        color: '#666666',
        opacity: 0.8,
        isToggleable: true,
        isPremium: false,
        tags: ['date', 'stamp', 'classic']
    },

    // === EFFECTS ===
    {
        id: 'effect-film-grain',
        name: 'Film Grain',
        nameVi: 'Hạt Phim',
        type: 'effect',
        category: 'effects',
        position: 'center',
        size: 100,
        opacity: 0.15,
        isToggleable: true,
        isPremium: false,
        tags: ['vintage', 'film', 'texture']
    },
    {
        id: 'effect-light-leak',
        name: 'Light Leak',
        nameVi: 'Rò Rỉ Ánh Sáng',
        type: 'effect',
        category: 'effects',
        position: 'random',
        size: 150,
        color: '#ffd700',
        opacity: 0.25,
        isToggleable: true,
        isPremium: true,
        tags: ['vintage', 'film', 'artistic']
    },
    {
        id: 'effect-vignette',
        name: 'Vignette',
        nameVi: 'Viền Tối',
        type: 'effect',
        category: 'effects',
        position: 'center',
        size: 100,
        opacity: 0.3,
        isToggleable: true,
        isPremium: false,
        tags: ['vintage', 'focus', 'artistic']
    },
];

// ============================================
// COLOR PALETTES
// ============================================

export interface ColorPalette {
    id: string;
    name: string;
    nameVi: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    mood: 'romantic' | 'cheerful' | 'elegant' | 'calm' | 'vibrant' | 'vintage';
    tags: string[];
}

export const COLOR_PALETTES: ColorPalette[] = [
    {
        id: 'palette-romantic-pink',
        name: 'Romantic Pink',
        nameVi: 'Hồng Lãng Mạn',
        colors: {
            primary: '#ffb3d9',
            secondary: '#ffc0e0',
            accent: '#ff9ec7',
            background: '#fff5fa',
            text: '#8b4566'
        },
        mood: 'romantic',
        tags: ['wedding', 'couple', 'cute']
    },
    {
        id: 'palette-fresh-mint',
        name: 'Fresh Mint',
        nameVi: 'Bạc Hà Tươi Mát',
        colors: {
            primary: '#a8e6cf',
            secondary: '#b8f0d6',
            accent: '#7ed4ad',
            background: '#f0fff8',
            text: '#2d5f4a'
        },
        mood: 'calm',
        tags: ['fresh', 'nature', 'calm']
    },
    {
        id: 'palette-sunset-warm',
        name: 'Sunset Warm',
        nameVi: 'Hoàng Hôn Ấm Áp',
        colors: {
            primary: '#ffd4a3',
            secondary: '#ffe5c0',
            accent: '#ffb366',
            background: '#fff8f0',
            text: '#8b5a00'
        },
        mood: 'cheerful',
        tags: ['warm', 'sunset', 'cozy']
    },
    {
        id: 'palette-lavender-dream',
        name: 'Lavender Dream',
        nameVi: 'Giấc Mơ Lavender',
        colors: {
            primary: '#d4b5f7',
            secondary: '#e0ccff',
            accent: '#b794f6',
            background: '#f8f5ff',
            text: '#5a3d7a'
        },
        mood: 'calm',
        tags: ['dreamy', 'purple', 'soft']
    },
    {
        id: 'palette-vibrant-rainbow',
        name: 'Vibrant Rainbow',
        nameVi: 'Cầu Vồng Sống Động',
        colors: {
            primary: '#ff6b9d',
            secondary: '#ffd700',
            accent: '#00ff9f',
            background: '#ffffff',
            text: '#333333'
        },
        mood: 'vibrant',
        tags: ['colorful', 'fun', 'youth']
    },
    {
        id: 'palette-vintage-sepia',
        name: 'Vintage Sepia',
        nameVi: 'Sepia Cổ Điển',
        colors: {
            primary: '#d4a574',
            secondary: '#e6c9a8',
            accent: '#b8865f',
            background: '#f5e6d3',
            text: '#5c4033'
        },
        mood: 'vintage',
        tags: ['retro', 'vintage', 'warm']
    },
    {
        id: 'palette-elegant-gold',
        name: 'Elegant Gold',
        nameVi: 'Vàng Thanh Lịch',
        colors: {
            primary: '#d4af37',
            secondary: '#f0d090',
            accent: '#b8941f',
            background: '#fff9e6',
            text: '#6b5d2e'
        },
        mood: 'elegant',
        tags: ['luxury', 'wedding', 'elegant']
    },
];

// ============================================
// VARIATION GENERATION LOGIC
// ============================================

export interface DesignVariation {
    id: string;
    name: string;
    layout: LayoutConfig;
    frame: FrameConfig;
    palette: ColorPalette;
    decorations: DecorationConfig[];
    score: number; // compatibility score 0-100
}

/**
 * Generate design variations by combining layouts, frames, palettes, and decorations
 */
export const generateVariations = (
    layouts: LayoutConfig[],
    frames: FrameConfig[],
    palettes: ColorPalette[],
    decorations: DecorationConfig[],
    maxVariations: number = 100
): DesignVariation[] => {
    const variations: DesignVariation[] = [];
    let variationCount = 0;

    for (const layout of layouts) {
        for (const frame of frames) {
            for (const palette of palettes) {
                if (variationCount >= maxVariations) break;

                // Calculate compatibility score
                const score = calculateCompatibilityScore(layout, frame, palette);

                // Only include variations with score > 50
                if (score > 50) {
                    // Select compatible decorations
                    const selectedDecorations = selectCompatibleDecorations(
                        frame,
                        palette,
                        decorations,
                        3 // max decorations per design
                    );

                    variations.push({
                        id: `var-${layout.id}-${frame.id}-${palette.id}`,
                        name: `${layout.name} × ${frame.name} × ${palette.name}`,
                        layout,
                        frame,
                        palette,
                        decorations: selectedDecorations,
                        score
                    });

                    variationCount++;
                }
            }
        }
    }

    // Sort by score (highest first)
    return variations.sort((a, b) => b.score - a.score);
};

/**
 * Calculate compatibility score between layout, frame, and palette
 */
const calculateCompatibilityScore = (
    layout: LayoutConfig,
    frame: FrameConfig,
    palette: ColorPalette
): number => {
    let score = 50; // base score

    // Tag matching
    const layoutTags = layout.tags;
    const frameTags = frame.tags;
    const paletteTags = palette.tags;

    const commonTags = layoutTags.filter(tag =>
        frameTags.includes(tag) || paletteTags.includes(tag)
    );
    score += commonTags.length * 10;

    // Category matching
    if (layout.category === 'korean' && frame.theme === 'korean') score += 15;
    if (layout.category === 'wedding' && frame.theme === 'wedding') score += 15;
    if (layout.category === 'polaroid' && frame.theme === 'retro') score += 10;

    // Mood matching
    if (palette.mood === 'romantic' && frame.theme === 'wedding') score += 10;
    if (palette.mood === 'vintage' && frame.theme === 'retro') score += 10;
    if (palette.mood === 'cheerful' && frame.theme === 'cute') score += 10;

    // Premium matching
    if (layout.isPremium && frame.isPremium) score += 5;

    return Math.min(score, 100);
};

/**
 * Select decorations that match the frame and palette
 */
const selectCompatibleDecorations = (
    frame: FrameConfig,
    palette: ColorPalette,
    decorations: DecorationConfig[],
    maxCount: number
): DecorationConfig[] => {
    const compatible = decorations.filter(deco => {
        // Match theme
        if (frame.theme === 'wedding' && deco.category === 'flowers') return true;
        if (frame.theme === 'cute' && deco.category === 'hearts') return true;
        if (frame.theme === 'youth' && deco.category === 'stars') return true;
        if (frame.theme === 'retro' && deco.category === 'effects') return true;

        // Match palette mood
        if (palette.mood === 'romantic' && deco.category === 'hearts') return true;
        if (palette.mood === 'vintage' && deco.category === 'effects') return true;

        return false;
    });

    // Return random selection up to maxCount
    return compatible
        .sort(() => Math.random() - 0.5)
        .slice(0, maxCount);
};

/**
 * Get recommended variations for a specific use case
 */
export const getRecommendedVariations = (
    useCase: 'wedding' | 'couple' | 'friends' | 'graduation' | 'birthday' | 'family',
    allVariations: DesignVariation[]
): DesignVariation[] => {
    const useCaseTags: Record<string, string[]> = {
        wedding: ['wedding', 'romantic', 'elegant', 'couple'],
        couple: ['romantic', 'couple', 'cute', 'korean'],
        friends: ['friends', 'fun', 'group', 'party'],
        graduation: ['graduation', 'formal', 'celebration'],
        birthday: ['birthday', 'celebration', 'fun', 'party'],
        family: ['family', 'warm', 'cozy', 'group']
    };

    const tags = useCaseTags[useCase] || [];

    return allVariations
        .filter(variation => {
            const allTags = [
                ...variation.layout.tags,
                ...variation.frame.tags,
                ...variation.palette.tags
            ];
            return tags.some(tag => allTags.includes(tag));
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 15);
};
