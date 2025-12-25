/**
 * AUTO-GENERATED PRESETS
 * Combines layouts × frames × palettes × decorations
 * to create 100+ ready-to-use designs
 */

import type { LayoutConfig } from '@/engines/LayoutEngine';
import type { FrameConfig } from '@/engines/FrameEngine';

export type PresetCategory =
    | 'dam_cuoi'      // Wedding
    | 'cap_doi'       // Couple
    | 'ban_be'        // Friends
    | 'tot_nghiep'    // Graduation
    | 'sinh_nhat'     // Birthday
    | 'gia_dinh'      // Family
    | 'ca_nhan';      // Personal

export type Preset = {
    id: string;
    name: string;
    nameVi: string;
    category: PresetCategory;
    layoutId: string;
    frameId: string;
    palette: string;
    decorations: string[];
    tags: string[];
    isPremium: boolean;
};

// Base layout IDs (from layoutSystem.ts)
const LAYOUT_IDS = [
    'korean-4cut-classic',
    'strip-3cut-vertical',
    'strip-4cut-horizontal',
    'grid-2x2-square',
    'grid-2x3-portrait',
    'polaroid-stack-4',
    'collage-hero-plus-2',
    'collage-asymmetric-4',
    'korean-couple-heart',
    'single-portrait-large',
];

// Base frame IDs (from frameSystem.ts)
const FRAME_IDS = [
    'minimal-pure-white',
    'minimal-black-frame',
    'cute-pink-dream',
    'cute-pastel-rainbow',
    'wedding-elegant-gold',
    'wedding-romantic-rose',
    'retro-vintage-film',
    'retro-polaroid-classic',
    'korean-clean-white',
    'korean-pastel-pink',
    'youth-vibrant-gradient',
];

// Color palettes
const PALETTES = [
    'white',
    'pastel_rose',
    'baby_blue',
    'mint_fresh',
    'warm_beige',
    'lavender',
    'peach',
    'gold',
];

// Decoration sets by category
const DECORATION_SETS: Record<PresetCategory, string[]> = {
    dam_cuoi: ['heart', 'flower', 'date'],
    cap_doi: ['heart', 'date'],
    ban_be: ['star', 'sticker'],
    tot_nghiep: ['star', 'year', 'ribbon'],
    sinh_nhat: ['star', 'balloon', 'confetti'],
    gia_dinh: ['flower', 'date'],
    ca_nhan: ['date'],
};

// Category-specific layout preferences
const CATEGORY_LAYOUTS: Record<PresetCategory, string[]> = {
    dam_cuoi: ['korean-couple-heart', 'collage-hero-plus-2', 'polaroid-stack-4'],
    cap_doi: ['korean-couple-heart', 'strip-3cut-vertical', 'collage-hero-plus-2'],
    ban_be: ['grid-2x2-square', 'korean-4cut-classic', 'grid-2x3-portrait'],
    tot_nghiep: ['korean-4cut-classic', 'grid-2x2-square', 'single-portrait-large'],
    sinh_nhat: ['grid-2x2-square', 'collage-asymmetric-4', 'polaroid-stack-4'],
    gia_dinh: ['grid-2x2-square', 'grid-2x3-portrait', 'collage-hero-plus-2'],
    ca_nhan: ['single-portrait-large', 'korean-4cut-classic', 'strip-3cut-vertical'],
};

// Category-specific frame preferences
const CATEGORY_FRAMES: Record<PresetCategory, string[]> = {
    dam_cuoi: ['wedding-elegant-gold', 'wedding-romantic-rose', 'cute-pink-dream'],
    cap_doi: ['korean-pastel-pink', 'cute-pink-dream', 'wedding-romantic-rose'],
    ban_be: ['korean-clean-white', 'cute-pastel-rainbow', 'youth-vibrant-gradient'],
    tot_nghiep: ['minimal-pure-white', 'minimal-black-frame', 'korean-clean-white'],
    sinh_nhat: ['cute-pastel-rainbow', 'youth-vibrant-gradient', 'cute-pink-dream'],
    gia_dinh: ['minimal-pure-white', 'cute-pink-dream', 'retro-vintage-film'],
    ca_nhan: ['minimal-pure-white', 'korean-clean-white', 'retro-polaroid-classic'],
};

/**
 * AUTO-GENERATE PRESETS
 * Creates 100+ combinations programmatically
 */
export const generatePresets = (): Preset[] => {
    const presets: Preset[] = [];
    let id = 1;

    const categories: PresetCategory[] = [
        'dam_cuoi',
        'cap_doi',
        'ban_be',
        'tot_nghiep',
        'sinh_nhat',
        'gia_dinh',
        'ca_nhan',
    ];

    for (const category of categories) {
        const layouts = CATEGORY_LAYOUTS[category];
        const frames = CATEGORY_FRAMES[category];
        const decorations = DECORATION_SETS[category];

        // Generate combinations for this category
        for (const layoutId of layouts) {
            for (const frameId of frames) {
                for (let paletteIndex = 0; paletteIndex < 2; paletteIndex++) {
                    const palette = PALETTES[(id + paletteIndex) % PALETTES.length];

                    presets.push({
                        id: `preset_${id.toString().padStart(3, '0')}`,
                        name: `${category} ${id}`,
                        nameVi: getCategoryNameVi(category) + ` ${id}`,
                        category,
                        layoutId,
                        frameId,
                        palette,
                        decorations,
                        tags: [category, layoutId.split('-')[0], frameId.split('-')[0]],
                        isPremium: id % 5 === 0, // Every 5th preset is premium
                    });

                    id++;

                    // Stop at 150 presets
                    if (id > 150) return presets;
                }
            }
        }
    }

    return presets;
};

// Helper function
const getCategoryNameVi = (category: PresetCategory): string => {
    const names: Record<PresetCategory, string> = {
        dam_cuoi: 'Đám Cưới',
        cap_doi: 'Cặp Đôi',
        ban_be: 'Bạn Bè',
        tot_nghiep: 'Tốt Nghiệp',
        sinh_nhat: 'Sinh Nhật',
        gia_dinh: 'Gia Đình',
        ca_nhan: 'Cá Nhân',
    };
    return names[category];
};

// Generate all presets
export const PRESETS = generatePresets();

// Helper functions to filter presets
export const getPresetsByCategory = (category: PresetCategory) => {
    return PRESETS.filter(p => p.category === category);
};

export const getFreePresets = () => {
    return PRESETS.filter(p => !p.isPremium);
};

export const getPremiumPresets = () => {
    return PRESETS.filter(p => p.isPremium);
};

export const getPresetById = (id: string) => {
    return PRESETS.find(p => p.id === id);
};

// Get recommended presets based on use case
export const getRecommendedPresets = (category: PresetCategory, limit: number = 12) => {
    return getPresetsByCategory(category).slice(0, limit);
};

console.log(`✅ Generated ${PRESETS.length} presets automatically`);
