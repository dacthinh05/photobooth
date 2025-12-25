// Frame overlay system - applies PNG frames to photos
export interface FrameOverlay {
    id: string;
    name: string;
    description: string;
    imagePath?: string; // Path to PNG overlay
    category: 'minimal' | 'pastel' | 'classic';
    isPremium: boolean;
    // CSS-based frame (fallback if no PNG)
    borderStyle?: 'solid' | 'dashed' | 'dotted' | 'heart-corners' | 'film-edge';
    borderColor?: string;
    backgroundColor?: string;
    borderWidth?: number;
    borderRadius?: number;
}

// Helper to apply frame overlay to canvas
export const applyFrameToCanvas = (
    canvas: HTMLCanvasElement,
    photo: HTMLImageElement,
    frame: FrameOverlay
): void => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = photo.width;
    canvas.height = photo.height;

    // Draw photo
    ctx.drawImage(photo, 0, 0);

    // If frame has PNG overlay, load and draw it
    if (frame.imagePath) {
        const frameImg = new Image();
        frameImg.onload = () => {
            ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height);
        };
        frameImg.src = frame.imagePath;
    } else {
        // Fallback: draw CSS-style border
        if (frame.borderWidth && frame.borderColor) {
            ctx.strokeStyle = frame.borderColor;
            ctx.lineWidth = frame.borderWidth;
            ctx.strokeRect(
                frame.borderWidth / 2,
                frame.borderWidth / 2,
                canvas.width - frame.borderWidth,
                canvas.height - frame.borderWidth
            );
        }
    }
};

// Export canvas as blob
export const canvasToBlob = (canvas: HTMLCanvasElement): Promise<Blob> => {
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (blob) {
                resolve(blob);
            } else {
                reject(new Error('Failed to convert canvas to blob'));
            }
        }, 'image/png');
    });
};
