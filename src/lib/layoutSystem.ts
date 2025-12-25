/**
 * PHOTOBOOTH LAYOUT SYSTEM
 * Comprehensive layout definitions for Vietnamese photobooth styles
 */

export type LayoutId = string;
export type AspectRatio = 'portrait' | 'landscape' | 'square';

export interface PhotoSlot {
    id: string;
    x: number; // percentage
    y: number; // percentage
    width: number; // percentage
    height: number; // percentage
    rotation?: number; // degrees
    zIndex?: number;
}

export interface CaptionArea {
    x: number;
    y: number;
    width: number;
    height: number;
    align: 'left' | 'center' | 'right';
    fontSize: 'small' | 'medium' | 'large';
}

export interface LayoutConfig {
    id: LayoutId;
    name: string;
    nameVi: string;
    description: string;
    category: 'strip' | 'grid' | 'collage' | 'polaroid' | 'film' | 'korean' | 'creative';
    photoCount: number;
    aspectRatio: AspectRatio;
    canvasWidth: number; // px
    canvasHeight: number; // px
    slots: PhotoSlot[];
    captionArea?: CaptionArea;
    dateArea?: CaptionArea;
    spacing: number; // px between photos
    padding: number; // px around entire layout
    backgroundColor: string;
    isPremium: boolean;
    tags: string[];
}

// ============================================
// LAYOUT PRESETS (20+ Layouts)
// ============================================

export const PHOTOBOOTH_LAYOUTS: LayoutConfig[] = [
    // === VERTICAL STRIP LAYOUTS ===
    {
        id: 'korean-4cut-classic',
        name: 'Korean 4-Cut Classic',
        nameVi: '인생네컷 Cổ Điển',
        description: 'Classic Korean photobooth strip',
        category: 'korean',
        photoCount: 4,
        aspectRatio: 'portrait',
        canvasWidth: 600,
        canvasHeight: 1800,
        spacing: 10,
        padding: 40,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 23 },
            { id: 'photo-2', x: 0, y: 25, width: 100, height: 23 },
            { id: 'photo-3', x: 0, y: 50, width: 100, height: 23 },
            { id: 'photo-4', x: 0, y: 75, width: 100, height: 23 },
        ],
        captionArea: { x: 0, y: 98, width: 100, height: 2, align: 'center', fontSize: 'small' },
        isPremium: false,
        tags: ['korean', 'classic', 'vertical', 'friends']
    },
    {
        id: 'strip-3cut-vertical',
        name: '3-Cut Vertical Strip',
        nameVi: 'Dải Dọc 3 Ảnh',
        description: 'Compact 3-photo vertical strip',
        category: 'strip',
        photoCount: 3,
        aspectRatio: 'portrait',
        canvasWidth: 600,
        canvasHeight: 1400,
        spacing: 15,
        padding: 50,
        backgroundColor: '#fafafa',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 30 },
            { id: 'photo-2', x: 0, y: 35, width: 100, height: 30 },
            { id: 'photo-3', x: 0, y: 70, width: 100, height: 30 },
        ],
        dateArea: { x: 0, y: 95, width: 100, height: 5, align: 'center', fontSize: 'small' },
        isPremium: false,
        tags: ['vertical', 'compact', 'friends']
    },
    {
        id: 'strip-5cut-extended',
        name: '5-Cut Extended Strip',
        nameVi: 'Dải Dọc 5 Ảnh',
        description: 'Extended vertical strip with 5 photos',
        category: 'strip',
        photoCount: 5,
        aspectRatio: 'portrait',
        canvasWidth: 600,
        canvasHeight: 2200,
        spacing: 8,
        padding: 35,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 18 },
            { id: 'photo-2', x: 0, y: 20, width: 100, height: 18 },
            { id: 'photo-3', x: 0, y: 40, width: 100, height: 18 },
            { id: 'photo-4', x: 0, y: 60, width: 100, height: 18 },
            { id: 'photo-5', x: 0, y: 80, width: 100, height: 18 },
        ],
        captionArea: { x: 0, y: 99, width: 100, height: 1, align: 'center', fontSize: 'small' },
        isPremium: false,
        tags: ['vertical', 'extended', 'event']
    },

    // === HORIZONTAL STRIP LAYOUTS ===
    {
        id: 'strip-3cut-horizontal',
        name: '3-Cut Horizontal',
        nameVi: 'Dải Ngang 3 Ảnh',
        description: 'Wide horizontal strip',
        category: 'strip',
        photoCount: 3,
        aspectRatio: 'landscape',
        canvasWidth: 1800,
        canvasHeight: 600,
        spacing: 15,
        padding: 40,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 30, height: 100 },
            { id: 'photo-2', x: 35, y: 0, width: 30, height: 100 },
            { id: 'photo-3', x: 70, y: 0, width: 30, height: 100 },
        ],
        dateArea: { x: 85, y: 90, width: 15, height: 10, align: 'right', fontSize: 'small' },
        isPremium: false,
        tags: ['horizontal', 'landscape', 'couple']
    },
    {
        id: 'strip-4cut-horizontal',
        name: '4-Cut Horizontal',
        nameVi: 'Dải Ngang 4 Ảnh',
        description: 'Classic horizontal 4-photo strip',
        category: 'strip',
        photoCount: 4,
        aspectRatio: 'landscape',
        canvasWidth: 2000,
        canvasHeight: 500,
        spacing: 10,
        padding: 30,
        backgroundColor: '#fafafa',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 23, height: 100 },
            { id: 'photo-2', x: 25, y: 0, width: 23, height: 100 },
            { id: 'photo-3', x: 50, y: 0, width: 23, height: 100 },
            { id: 'photo-4', x: 75, y: 0, width: 23, height: 100 },
        ],
        isPremium: false,
        tags: ['horizontal', 'classic', 'friends']
    },

    // === GRID LAYOUTS ===
    {
        id: 'grid-2x2-square',
        name: '2×2 Square Grid',
        nameVi: 'Lưới Vuông 2×2',
        description: 'Perfect square grid',
        category: 'grid',
        photoCount: 4,
        aspectRatio: 'square',
        canvasWidth: 1200,
        canvasHeight: 1200,
        spacing: 20,
        padding: 60,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 48, height: 48 },
            { id: 'photo-2', x: 52, y: 0, width: 48, height: 48 },
            { id: 'photo-3', x: 0, y: 52, width: 48, height: 48 },
            { id: 'photo-4', x: 52, y: 52, width: 48, height: 48 },
        ],
        captionArea: { x: 0, y: 95, width: 100, height: 5, align: 'center', fontSize: 'medium' },
        isPremium: false,
        tags: ['grid', 'square', 'friends', 'balanced']
    },
    {
        id: 'grid-3x2-landscape',
        name: '3×2 Grid',
        nameVi: 'Lưới 3×2',
        description: '6-photo landscape grid',
        category: 'grid',
        photoCount: 6,
        aspectRatio: 'landscape',
        canvasWidth: 1800,
        canvasHeight: 1200,
        spacing: 15,
        padding: 50,
        backgroundColor: '#fafafa',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 31, height: 48 },
            { id: 'photo-2', x: 34, y: 0, width: 31, height: 48 },
            { id: 'photo-3', x: 68, y: 0, width: 31, height: 48 },
            { id: 'photo-4', x: 0, y: 52, width: 31, height: 48 },
            { id: 'photo-5', x: 34, y: 52, width: 31, height: 48 },
            { id: 'photo-6', x: 68, y: 52, width: 31, height: 48 },
        ],
        isPremium: false,
        tags: ['grid', 'landscape', 'group', 'event']
    },
    {
        id: 'grid-2x3-portrait',
        name: '2×3 Portrait Grid',
        nameVi: 'Lưới Dọc 2×3',
        description: '6-photo portrait grid',
        category: 'grid',
        photoCount: 6,
        aspectRatio: 'portrait',
        canvasWidth: 1200,
        canvasHeight: 1800,
        spacing: 15,
        padding: 50,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 48, height: 31 },
            { id: 'photo-2', x: 52, y: 0, width: 48, height: 31 },
            { id: 'photo-3', x: 0, y: 34, width: 48, height: 31 },
            { id: 'photo-4', x: 52, y: 34, width: 48, height: 31 },
            { id: 'photo-5', x: 0, y: 68, width: 48, height: 31 },
            { id: 'photo-6', x: 52, y: 68, width: 48, height: 31 },
        ],
        isPremium: false,
        tags: ['grid', 'portrait', 'group']
    },

    // === POLAROID LAYOUTS ===
    {
        id: 'polaroid-stack-4',
        name: 'Polaroid Stack (4)',
        nameVi: 'Xếp Polaroid 4 Ảnh',
        description: 'Stacked polaroid photos with rotation',
        category: 'polaroid',
        photoCount: 4,
        aspectRatio: 'square',
        canvasWidth: 1200,
        canvasHeight: 1200,
        spacing: 0,
        padding: 100,
        backgroundColor: '#f5f5f0',
        slots: [
            { id: 'photo-1', x: 5, y: 5, width: 40, height: 40, rotation: -3, zIndex: 1 },
            { id: 'photo-2', x: 55, y: 8, width: 40, height: 40, rotation: 2, zIndex: 2 },
            { id: 'photo-3', x: 8, y: 52, width: 40, height: 40, rotation: 1, zIndex: 3 },
            { id: 'photo-4', x: 52, y: 55, width: 40, height: 40, rotation: -2, zIndex: 4 },
        ],
        isPremium: false,
        tags: ['polaroid', 'vintage', 'casual', 'friends']
    },
    {
        id: 'polaroid-scattered-6',
        name: 'Polaroid Scattered (6)',
        nameVi: 'Polaroid Rải Rác 6 Ảnh',
        description: 'Randomly scattered polaroids',
        category: 'polaroid',
        photoCount: 6,
        aspectRatio: 'landscape',
        canvasWidth: 1800,
        canvasHeight: 1200,
        spacing: 0,
        padding: 80,
        backgroundColor: '#fffef5',
        slots: [
            { id: 'photo-1', x: 2, y: 5, width: 28, height: 28, rotation: -5, zIndex: 1 },
            { id: 'photo-2', x: 35, y: 2, width: 28, height: 28, rotation: 3, zIndex: 2 },
            { id: 'photo-3', x: 68, y: 8, width: 28, height: 28, rotation: -2, zIndex: 3 },
            { id: 'photo-4', x: 5, y: 62, width: 28, height: 28, rotation: 4, zIndex: 4 },
            { id: 'photo-5', x: 38, y: 65, width: 28, height: 28, rotation: -3, zIndex: 5 },
            { id: 'photo-6', x: 70, y: 60, width: 28, height: 28, rotation: 2, zIndex: 6 },
        ],
        isPremium: true,
        tags: ['polaroid', 'creative', 'scattered', 'vintage']
    },

    // === FILM STRIP LAYOUTS ===
    {
        id: 'film-strip-vertical',
        name: 'Film Strip Vertical',
        nameVi: 'Phim Ảnh Dọc',
        description: 'Classic 35mm film strip style',
        category: 'film',
        photoCount: 4,
        aspectRatio: 'portrait',
        canvasWidth: 700,
        canvasHeight: 1800,
        spacing: 5,
        padding: 60,
        backgroundColor: '#2a2a2a',
        slots: [
            { id: 'photo-1', x: 10, y: 5, width: 80, height: 20 },
            { id: 'photo-2', x: 10, y: 28, width: 80, height: 20 },
            { id: 'photo-3', x: 10, y: 51, width: 80, height: 20 },
            { id: 'photo-4', x: 10, y: 74, width: 80, height: 20 },
        ],
        isPremium: false,
        tags: ['film', 'retro', 'vertical', 'classic']
    },
    {
        id: 'film-contact-sheet',
        name: 'Film Contact Sheet',
        nameVi: 'Bảng Tiếp Xúc Phim',
        description: 'Professional contact sheet layout',
        category: 'film',
        photoCount: 9,
        aspectRatio: 'square',
        canvasWidth: 1400,
        canvasHeight: 1400,
        spacing: 8,
        padding: 80,
        backgroundColor: '#1a1a1a',
        slots: [
            { id: 'photo-1', x: 2, y: 2, width: 30, height: 30 },
            { id: 'photo-2', x: 35, y: 2, width: 30, height: 30 },
            { id: 'photo-3', x: 68, y: 2, width: 30, height: 30 },
            { id: 'photo-4', x: 2, y: 35, width: 30, height: 30 },
            { id: 'photo-5', x: 35, y: 35, width: 30, height: 30 },
            { id: 'photo-6', x: 68, y: 35, width: 30, height: 30 },
            { id: 'photo-7', x: 2, y: 68, width: 30, height: 30 },
            { id: 'photo-8', x: 35, y: 68, width: 30, height: 30 },
            { id: 'photo-9', x: 68, y: 68, width: 30, height: 30 },
        ],
        isPremium: true,
        tags: ['film', 'professional', 'grid', 'retro']
    },

    // === COLLAGE LAYOUTS ===
    {
        id: 'collage-hero-plus-2',
        name: 'Hero + 2 Small',
        nameVi: '1 Lớn + 2 Nhỏ',
        description: 'One large photo with 2 smaller ones',
        category: 'collage',
        photoCount: 3,
        aspectRatio: 'portrait',
        canvasWidth: 1200,
        canvasHeight: 1600,
        spacing: 20,
        padding: 50,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 65 },
            { id: 'photo-2', x: 0, y: 70, width: 48, height: 28 },
            { id: 'photo-3', x: 52, y: 70, width: 48, height: 28 },
        ],
        captionArea: { x: 0, y: 96, width: 100, height: 4, align: 'center', fontSize: 'medium' },
        isPremium: false,
        tags: ['collage', 'hero', 'couple', 'wedding']
    },
    {
        id: 'collage-asymmetric-4',
        name: 'Asymmetric Collage (4)',
        nameVi: 'Ghép Bất Đối Xứng 4 Ảnh',
        description: 'Creative asymmetric layout',
        category: 'collage',
        photoCount: 4,
        aspectRatio: 'square',
        canvasWidth: 1200,
        canvasHeight: 1200,
        spacing: 15,
        padding: 60,
        backgroundColor: '#fafafa',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 60, height: 48 },
            { id: 'photo-2', x: 65, y: 0, width: 35, height: 30 },
            { id: 'photo-3', x: 0, y: 52, width: 35, height: 48 },
            { id: 'photo-4', x: 40, y: 35, width: 60, height: 65 },
        ],
        isPremium: true,
        tags: ['collage', 'creative', 'asymmetric', 'modern']
    },
    {
        id: 'collage-magazine-style',
        name: 'Magazine Style',
        nameVi: 'Phong Cách Tạp Chí',
        description: 'Editorial magazine layout',
        category: 'collage',
        photoCount: 5,
        aspectRatio: 'portrait',
        canvasWidth: 1200,
        canvasHeight: 1800,
        spacing: 12,
        padding: 40,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 40 },
            { id: 'photo-2', x: 0, y: 42, width: 48, height: 28 },
            { id: 'photo-3', x: 52, y: 42, width: 48, height: 28 },
            { id: 'photo-4', x: 0, y: 72, width: 60, height: 26 },
            { id: 'photo-5', x: 63, y: 72, width: 37, height: 26 },
        ],
        captionArea: { x: 0, y: 94, width: 100, height: 6, align: 'left', fontSize: 'large' },
        isPremium: true,
        tags: ['collage', 'magazine', 'editorial', 'modern']
    },

    // === KOREAN STYLE LAYOUTS ===
    {
        id: 'korean-couple-heart',
        name: 'Korean Couple Heart',
        nameVi: 'Cặp Đôi Trái Tim',
        description: 'Heart-shaped couple layout',
        category: 'korean',
        photoCount: 2,
        aspectRatio: 'portrait',
        canvasWidth: 1000,
        canvasHeight: 1400,
        spacing: 30,
        padding: 80,
        backgroundColor: '#fff5f8',
        slots: [
            { id: 'photo-1', x: 10, y: 10, width: 35, height: 45, rotation: -5 },
            { id: 'photo-2', x: 55, y: 15, width: 35, height: 45, rotation: 5 },
        ],
        captionArea: { x: 0, y: 70, width: 100, height: 30, align: 'center', fontSize: 'large' },
        isPremium: false,
        tags: ['korean', 'couple', 'romantic', 'cute']
    },
    {
        id: 'korean-friends-party',
        name: 'Korean Friends Party',
        nameVi: 'Tiệc Bạn Bè Hàn Quốc',
        description: 'Fun party layout with decorative space',
        category: 'korean',
        photoCount: 3,
        aspectRatio: 'square',
        canvasWidth: 1200,
        canvasHeight: 1200,
        spacing: 20,
        padding: 70,
        backgroundColor: '#fffef5',
        slots: [
            { id: 'photo-1', x: 5, y: 5, width: 90, height: 45 },
            { id: 'photo-2', x: 5, y: 52, width: 43, height: 43 },
            { id: 'photo-3', x: 52, y: 52, width: 43, height: 43 },
        ],
        captionArea: { x: 5, y: 48, width: 90, height: 3, align: 'left', fontSize: 'medium' },
        isPremium: false,
        tags: ['korean', 'friends', 'party', 'fun']
    },

    // === CREATIVE LAYOUTS ===
    {
        id: 'creative-diagonal-3',
        name: 'Diagonal Cascade',
        nameVi: 'Xếp Chéo 3 Ảnh',
        description: 'Diagonal cascading photos',
        category: 'creative',
        photoCount: 3,
        aspectRatio: 'square',
        canvasWidth: 1200,
        canvasHeight: 1200,
        spacing: 0,
        padding: 80,
        backgroundColor: '#f8f8f8',
        slots: [
            { id: 'photo-1', x: 5, y: 5, width: 45, height: 45, rotation: -3, zIndex: 3 },
            { id: 'photo-2', x: 30, y: 30, width: 45, height: 45, rotation: 2, zIndex: 2 },
            { id: 'photo-3', x: 50, y: 50, width: 45, height: 45, rotation: -1, zIndex: 1 },
        ],
        isPremium: true,
        tags: ['creative', 'diagonal', 'modern', 'artistic']
    },
    {
        id: 'creative-circle-frame',
        name: 'Circle Frame Collage',
        nameVi: 'Ghép Khung Tròn',
        description: 'Circular photo arrangement',
        category: 'creative',
        photoCount: 4,
        aspectRatio: 'square',
        canvasWidth: 1200,
        canvasHeight: 1200,
        spacing: 0,
        padding: 100,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 25, y: 5, width: 50, height: 40 }, // top
            { id: 'photo-2', x: 5, y: 30, width: 35, height: 40 }, // left
            { id: 'photo-3', x: 60, y: 30, width: 35, height: 40 }, // right
            { id: 'photo-4', x: 25, y: 60, width: 50, height: 35 }, // bottom
        ],
        captionArea: { x: 35, y: 45, width: 30, height: 10, align: 'center', fontSize: 'medium' },
        isPremium: true,
        tags: ['creative', 'circle', 'modern', 'unique']
    },
    {
        id: 'creative-overlap-5',
        name: 'Overlapping Memories',
        nameVi: 'Ký Ức Chồng Lên',
        description: 'Overlapping photo layers',
        category: 'creative',
        photoCount: 5,
        aspectRatio: 'landscape',
        canvasWidth: 1800,
        canvasHeight: 1200,
        spacing: 0,
        padding: 60,
        backgroundColor: '#fafafa',
        slots: [
            { id: 'photo-1', x: 2, y: 10, width: 35, height: 50, rotation: -2, zIndex: 1 },
            { id: 'photo-2', x: 20, y: 5, width: 35, height: 50, rotation: 1, zIndex: 2 },
            { id: 'photo-3', x: 38, y: 15, width: 35, height: 50, rotation: -1, zIndex: 3 },
            { id: 'photo-4', x: 56, y: 8, width: 35, height: 50, rotation: 2, zIndex: 4 },
            { id: 'photo-5', x: 65, y: 35, width: 30, height: 40, rotation: -3, zIndex: 5 },
        ],
        isPremium: true,
        tags: ['creative', 'overlap', 'memories', 'artistic']
    },

    // === SINGLE PHOTO LAYOUTS ===
    {
        id: 'single-portrait-large',
        name: 'Single Portrait',
        nameVi: 'Chân Dung Đơn',
        description: 'One large portrait photo',
        category: 'collage',
        photoCount: 1,
        aspectRatio: 'portrait',
        canvasWidth: 1000,
        canvasHeight: 1400,
        spacing: 0,
        padding: 80,
        backgroundColor: '#ffffff',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 85 },
        ],
        captionArea: { x: 0, y: 88, width: 100, height: 12, align: 'center', fontSize: 'large' },
        isPremium: false,
        tags: ['single', 'portrait', 'simple', 'personal']
    },
    {
        id: 'single-landscape-wide',
        name: 'Single Landscape',
        nameVi: 'Ngang Đơn',
        description: 'One wide landscape photo',
        category: 'collage',
        photoCount: 1,
        aspectRatio: 'landscape',
        canvasWidth: 1800,
        canvasHeight: 1000,
        spacing: 0,
        padding: 60,
        backgroundColor: '#fafafa',
        slots: [
            { id: 'photo-1', x: 0, y: 0, width: 100, height: 90 },
        ],
        dateArea: { x: 85, y: 92, width: 15, height: 8, align: 'right', fontSize: 'small' },
        isPremium: false,
        tags: ['single', 'landscape', 'simple', 'scenic']
    },
];

// Helper functions
export const getLayoutsByCategory = (category: LayoutConfig['category']) => {
    return PHOTOBOOTH_LAYOUTS.filter(layout => layout.category === category);
};

export const getLayoutsByPhotoCount = (count: number) => {
    return PHOTOBOOTH_LAYOUTS.filter(layout => layout.photoCount === count);
};

export const getFreeLayouts = () => {
    return PHOTOBOOTH_LAYOUTS.filter(layout => !layout.isPremium);
};

export const getPremiumLayouts = () => {
    return PHOTOBOOTH_LAYOUTS.filter(layout => layout.isPremium);
};
