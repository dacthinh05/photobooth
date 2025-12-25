/**
 * COLLAGE ENGINE - Canvas-Based Renderer
 * Renders photobooth-style collages using HTML5 Canvas
 * Based on PHP GD workflow from photobooth repo
 */

import { parseCollageLayout, type ParsedSlot } from '@/lib/collageParser';
import type { CollageLayout } from '@/data/collageLayouts';

export interface CollageRenderOptions {
    layout: CollageLayout;
    photos: (HTMLImageElement | string)[];
    framePath?: string;
    quality?: number; // 0-1, default 0.95
    onProgress?: (progress: number) => void;
}

/**
 * Load image from URL or use existing HTMLImageElement
 */
async function loadImage(source: HTMLImageElement | string): Promise<HTMLImageElement> {
    if (source instanceof HTMLImageElement) {
        return source;
    }

    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = source;
    });
}

/**
 * Draw image to fit slot (crop and center if needed)
 */
function drawImageToSlot(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    slot: ParsedSlot
): void {
    const { x, y, w, h, rotation } = slot;

    // Calculate crop dimensions to fit slot aspect ratio
    const slotAspect = w / h;
    const imgAspect = img.width / img.height;

    let srcX = 0, srcY = 0, srcW = img.width, srcH = img.height;

    if (imgAspect > slotAspect) {
        // Image is wider - crop width
        srcW = img.height * slotAspect;
        srcX = (img.width - srcW) / 2;
    } else {
        // Image is taller - crop height
        srcH = img.width / slotAspect;
        srcY = (img.height - srcH) / 2;
    }

    ctx.save();

    if (rotation !== 0) {
        // Rotate around slot center
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate((rotation * Math.PI) / 180);
        ctx.drawImage(img, srcX, srcY, srcW, srcH, -w / 2, -h / 2, w, h);
    } else {
        ctx.drawImage(img, srcX, srcY, srcW, srcH, x, y, w, h);
    }

    ctx.restore();
}

/**
 * Apply PNG frame overlay to canvas
 */
async function applyFrameOverlay(
    ctx: CanvasRenderingContext2D,
    framePath: string,
    width: number,
    height: number
): Promise<void> {
    const frameImg = await loadImage(framePath);

    // Draw frame at full canvas size
    ctx.drawImage(frameImg, 0, 0, width, height);
}

/**
 * Render collage to canvas
 */
export async function renderCollage(options: CollageRenderOptions): Promise<HTMLCanvasElement> {
    const { layout, photos, framePath, quality = 0.95, onProgress } = options;

    // Parse layout expressions to pixel values
    const parsed = parseCollageLayout(layout);

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = parsed.canvasWidth;
    canvas.height = parsed.canvasHeight;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
        throw new Error('Failed to get canvas context');
    }

    // Enable image smoothing for better quality
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Fill background
    ctx.fillStyle = parsed.backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    onProgress?.(10);

    // Load all photos
    const loadedPhotos = await Promise.all(
        photos.map(photo => loadImage(photo))
    );

    onProgress?.(30);

    // Draw each photo to its slot
    for (let i = 0; i < parsed.slots.length && i < loadedPhotos.length; i++) {
        const slot = parsed.slots[i];
        const photo = loadedPhotos[i];

        // Draw photo to slot
        drawImageToSlot(ctx, photo, slot);

        // Report progress
        const progress = 30 + (i / parsed.slots.length) * 50;
        onProgress?.(progress);
    }

    onProgress?.(80);

    // Apply frame overlay if specified and mode is 'once'
    if (framePath && layout.applyFrameMode === 'once') {
        await applyFrameOverlay(ctx, framePath, canvas.width, canvas.height);
    }

    onProgress?.(100);

    return canvas;
}

/**
 * Render collage and export as blob
 */
export async function renderAndExportCollage(
    options: CollageRenderOptions,
    format: 'png' | 'jpeg' = 'jpeg'
): Promise<Blob> {
    const canvas = await renderCollage(options);

    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error('Failed to create blob'));
                }
            },
            format === 'jpeg' ? 'image/jpeg' : 'image/png',
            options.quality
        );
    });
}

/**
 * Render collage and download
 */
export async function renderAndDownloadCollage(
    options: CollageRenderOptions,
    filename: string = `collage_${Date.now()}.jpg`
): Promise<void> {
    const blob = await renderAndExportCollage(options, 'jpeg');

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
