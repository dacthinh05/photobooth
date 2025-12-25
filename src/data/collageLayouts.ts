/**
 * COLLAGE LAYOUT DATA
 * Converted from photobooth's JSON format
 * Based on proven layouts from PhotoboothProject
 */

export interface CollageSlot {
    x: string;  // Math expression: "x*0.5" or "0"
    y: string;
    w: string;  // width
    h: string;  // height
    rotation: number;
    applyFrame?: boolean;
}

export interface CollageLayout {
    id: string;
    name: string;
    nameVi: string;
    description?: string;
    author: string;
    aspectRatio: '2:3' | '3:2' | '1:1';
    orientation: 'portrait' | 'landscape' | 'square';
    canvasWidth: number;
    canvasHeight: number;
    backgroundColor: string;
    backgroundImage?: string;
    slots: CollageSlot[];
    applyFrameMode: 'once' | 'always' | 'never';
    photoCount: number;
    tags: string[];
    isPremium: boolean;
}

/**
 * POPULAR COLLAGE LAYOUTS
 * Converted from photobooth repo's proven designs
 */
export const COLLAGE_LAYOUTS: CollageLayout[] = [
    // === MOST POPULAR: 2x4 Strip (8 photos) ===
    {
        id: '2x4-portrait-1',
        name: '2×4 Strip',
        nameVi: 'Dải 2×4 (8 ảnh)',
        author: 'PhotoboothProject',
        aspectRatio: '2:3',
        orientation: 'portrait',
        canvasWidth: 1800,
        canvasHeight: 1200,
        backgroundColor: '#ffffff',
        photoCount: 8,
        applyFrameMode: 'never',
        tags: ['strip', 'popular', 'korean'],
        isPremium: false,
        slots: [
            { x: 'x*0.046875', y: 'y*0.035129', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.284375', y: 'y*0.035129', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.521875', y: 'y*0.035129', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.764844', y: 'y*0.035129', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.046875', y: 'y*0.532787', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.284375', y: 'y*0.532787', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.521875', y: 'y*0.532787', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.764844', y: 'y*0.532787', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
        ]
    },

    // === 2x3 Strip (6 photos) ===
    {
        id: '2x3-portrait-1',
        name: '2×3 Strip',
        nameVi: 'Dải 2×3 (6 ảnh)',
        author: 'PhotoboothProject',
        aspectRatio: '2:3',
        orientation: 'portrait',
        canvasWidth: 1800,
        canvasHeight: 1200,
        backgroundColor: '#ffffff',
        photoCount: 6,
        applyFrameMode: 'never',
        tags: ['strip', 'popular'],
        isPremium: false,
        slots: [
            { x: 'x*0.0625', y: 'y*0.0417', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.3542', y: 'y*0.0417', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.6458', y: 'y*0.0417', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.0625', y: 'y*0.5417', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.3542', y: 'y*0.5417', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
            { x: 'x*0.6458', y: 'y*0.5417', w: 'y*0.2857', h: 'y*0.2857*1.5', rotation: 0 },
        ]
    },

    // === Hero + 3 Small ===
    {
        id: '1-3-portrait-1',
        name: '1 Large + 3 Small',
        nameVi: '1 Lớn + 3 Nhỏ',
        author: 'PhotoboothProject',
        aspectRatio: '2:3',
        orientation: 'portrait',
        canvasWidth: 1200,
        canvasHeight: 1800,
        backgroundColor: '#ffffff',
        photoCount: 4,
        applyFrameMode: 'never',
        tags: ['collage', 'hero', 'wedding'],
        isPremium: false,
        slots: [
            { x: 'x*0.0800', y: 'y*0.47410', w: 'x*0.4978', h: 'x*0.4978*1.5', rotation: 0 },
            { x: 'x*0.6178', y: 'y*0.02810', w: 'x*0.3052', h: 'x*0.3052*1.5', rotation: 0 },
            { x: 'x*0.6178', y: 'y*0.34736', w: 'x*0.3052', h: 'x*0.3052*1.5', rotation: 0 },
            { x: 'x*0.6178', y: 'y*0.66662', w: 'x*0.3052', h: 'x*0.3052*1.5', rotation: 0 },
        ]
    },

    // === 2x2 Grid (4 photos) ===
    {
        id: '2-2-landscape-1',
        name: '2×2 Grid',
        nameVi: 'Lưới 2×2',
        author: 'PhotoboothProject',
        aspectRatio: '3:2',
        orientation: 'landscape',
        canvasWidth: 1800,
        canvasHeight: 1200,
        backgroundColor: '#ffffff',
        photoCount: 4,
        applyFrameMode: 'once',
        tags: ['grid', 'simple', 'friends'],
        isPremium: false,
        slots: [
            { x: '0', y: '0', w: 'x/2', h: 'y/2', rotation: 0 },
            { x: 'x/2', y: '0', w: 'x/2', h: 'y/2', rotation: 0 },
            { x: '0', y: 'y/2', w: 'x/2', h: 'y/2', rotation: 0 },
            { x: 'x/2', y: 'y/2', w: 'x/2', h: 'y/2', rotation: 0 },
        ]
    },

    // === Korean 4-Cut Classic ===
    {
        id: 'korean-4cut-vertical',
        name: 'Korean 4-Cut',
        nameVi: 'Dải Dọc 4 Ảnh Hàn Quốc',
        author: 'PhotoboothProject',
        aspectRatio: '2:3',
        orientation: 'portrait',
        canvasWidth: 600,
        canvasHeight: 1800,
        backgroundColor: '#ffffff',
        photoCount: 4,
        applyFrameMode: 'once',
        tags: ['korean', 'strip', 'popular', '4cut'],
        isPremium: false,
        slots: [
            { x: '0', y: '0', w: 'x', h: 'y*0.25', rotation: 0 },
            { x: '0', y: 'y*0.25', w: 'x', h: 'y*0.25', rotation: 0 },
            { x: '0', y: 'y*0.5', w: 'x', h: 'y*0.25', rotation: 0 },
            { x: '0', y: 'y*0.75', w: 'x', h: 'y*0.25', rotation: 0 },
        ]
    },
];

// Helper functions
export const getCollageLayoutById = (id: string) => {
    return COLLAGE_LAYOUTS.find(layout => layout.id === id);
};

export const getCollageLayoutsByOrientation = (orientation: CollageLayout['orientation']) => {
    return COLLAGE_LAYOUTS.filter(layout => layout.orientation === orientation);
};

export const getPopularCollageLayouts = () => {
    return COLLAGE_LAYOUTS.filter(layout => layout.tags.includes('popular'));
};

export const getFreeCollageLayouts = () => {
    return COLLAGE_LAYOUTS.filter(layout => !layout.isPremium);
};
