/**
 * PRINT-READY EXPORT SYSTEM
 * Export high-resolution images for professional printing
 * Standard photobooth sizes at 300 DPI
 */

export const PRINT_SIZES = {
    // Standard photobooth sizes (width x height in pixels at 300 DPI)
    STRIP_2x6: { width: 600, height: 1800, name: '2x6 inch Strip' },
    STRIP_2x8: { width: 600, height: 2400, name: '2x8 inch Strip' },
    PHOTO_4x6: { width: 1200, height: 1800, name: '4x6 inch Photo' },
    PHOTO_5x7: { width: 1500, height: 2100, name: '5x7 inch Photo' },
    PHOTO_6x8: { width: 1800, height: 2400, name: '6x8 inch Photo' },
    SQUARE_4x4: { width: 1200, height: 1200, name: '4x4 inch Square' },
    SQUARE_6x6: { width: 1800, height: 1800, name: '6x6 inch Square' },
} as const;

export type PrintSize = keyof typeof PRINT_SIZES;

export interface ExportOptions {
    size: PrintSize;
    format: 'png' | 'jpg';
    quality: number; // 0-1 for JPG
    includeWatermark?: boolean;
}

/**
 * Export photobooth design to high-resolution image
 */
export const exportToImage = async (
    elementId: string,
    options: ExportOptions
): Promise<Blob> => {
    const element = document.getElementById(elementId);
    if (!element) {
        throw new Error(`Element with id "${elementId}" not found`);
    }

    const { width, height } = PRINT_SIZES[options.size];

    // Create canvas at print resolution
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('Could not get canvas context');
    }

    // Calculate scale factor for retina displays
    const scale = width / element.offsetWidth;
    ctx.scale(scale, scale);

    // Use html2canvas or similar library to render
    // For now, we'll use a simplified approach
    await renderElementToCanvas(element, ctx, scale);

    // Add watermark if requested
    if (options.includeWatermark) {
        addWatermark(ctx, width, height);
    }

    // Convert to blob
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error('Failed to create blob'));
                }
            },
            options.format === 'jpg' ? 'image/jpeg' : 'image/png',
            options.quality
        );
    });
};

/**
 * Render DOM element to canvas
 * This is a simplified version - in production, use html2canvas or similar
 */
const renderElementToCanvas = async (
    element: HTMLElement,
    ctx: CanvasRenderingContext2D,
    scale: number
): Promise<void> => {
    // Get computed styles
    const styles = window.getComputedStyle(element);

    // Fill background
    ctx.fillStyle = styles.backgroundColor || '#ffffff';
    ctx.fillRect(0, 0, element.offsetWidth, element.offsetHeight);

    // Render images
    const images = element.querySelectorAll('img');
    for (const img of images) {
        const rect = img.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();

        const x = rect.left - elementRect.left;
        const y = rect.top - elementRect.top;

        try {
            await drawImage(ctx, img, x, y, rect.width, rect.height);
        } catch (error) {
            console.error('Failed to draw image:', error);
        }
    }

    // Note: For production, use a proper library like html2canvas
    // This is just a basic implementation
};

/**
 * Draw image to canvas
 */
const drawImage = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    x: number,
    y: number,
    width: number,
    height: number
): Promise<void> => {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';

        image.onload = () => {
            ctx.drawImage(image, x, y, width, height);
            resolve();
        };

        image.onerror = reject;
        image.src = img.src;
    });
};

/**
 * Add watermark to canvas
 */
const addWatermark = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
): void => {
    ctx.save();

    // Set watermark style
    ctx.font = '24px Arial';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';

    // Draw watermark
    const text = 'SnapTogether';
    const padding = 20;
    ctx.fillText(text, width - padding, height - padding);

    ctx.restore();
};

/**
 * Download blob as file
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

/**
 * Export and download in one step
 */
export const exportAndDownload = async (
    elementId: string,
    options: ExportOptions,
    filename?: string
): Promise<void> => {
    const blob = await exportToImage(elementId, options);
    const ext = options.format === 'jpg' ? 'jpg' : 'png';
    const name = filename || `photobooth_${Date.now()}.${ext}`;
    downloadBlob(blob, name);
};

/**
 * Get recommended export settings for different use cases
 */
export const getRecommendedSettings = (useCase: 'print' | 'social' | 'web'): ExportOptions => {
    switch (useCase) {
        case 'print':
            return {
                size: 'PHOTO_4x6',
                format: 'png',
                quality: 1,
                includeWatermark: false,
            };
        case 'social':
            return {
                size: 'SQUARE_4x4',
                format: 'jpg',
                quality: 0.9,
                includeWatermark: true,
            };
        case 'web':
            return {
                size: 'PHOTO_4x6',
                format: 'jpg',
                quality: 0.85,
                includeWatermark: true,
            };
    }
};

/**
 * Batch export multiple designs
 */
export const batchExport = async (
    elementIds: string[],
    options: ExportOptions
): Promise<Blob[]> => {
    const blobs: Blob[] = [];

    for (const id of elementIds) {
        try {
            const blob = await exportToImage(id, options);
            blobs.push(blob);
        } catch (error) {
            console.error(`Failed to export ${id}:`, error);
        }
    }

    return blobs;
};
