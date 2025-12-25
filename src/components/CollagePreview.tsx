/**
 * COLLAGE PREVIEW COMPONENT
 * React wrapper for CollageEngine
 */

import React, { useEffect, useRef, useState } from 'react';
import { renderCollage } from '@/engines/CollageEngine';
import type { CollageLayout } from '@/data/collageLayouts';

interface CollagePreviewProps {
    layout: CollageLayout;
    photos: string[];
    framePath?: string;
    className?: string;
}

export const CollagePreview: React.FC<CollagePreviewProps> = ({
    layout,
    photos,
    framePath,
    className = '',
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        const render = async () => {
            if (!canvasRef.current) return;

            setIsLoading(true);
            setError(null);
            setProgress(0);

            try {
                const collageCanvas = await renderCollage({
                    layout,
                    photos,
                    framePath,
                    onProgress: (p) => !cancelled && setProgress(p),
                });

                if (cancelled) return;

                // Copy to display canvas
                const ctx = canvasRef.current.getContext('2d');
                if (ctx) {
                    canvasRef.current.width = collageCanvas.width;
                    canvasRef.current.height = collageCanvas.height;
                    ctx.drawImage(collageCanvas, 0, 0);
                }

                setIsLoading(false);
            } catch (err) {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Failed to render collage');
                    setIsLoading(false);
                }
            }
        };

        render();

        return () => {
            cancelled = true;
        };
    }, [layout, photos, framePath]);

    return (
        <div className={`relative ${className}`}>
            <canvas
                ref={canvasRef}
                className="w-full h-auto"
                style={{
                    opacity: isLoading ? 0.5 : 1,
                    transition: 'opacity 0.3s',
                }}
            />

            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="text-center">
                        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-white border-r-transparent"></div>
                        <p className="mt-2 text-sm text-white font-medium">{Math.round(progress)}%</p>
                    </div>
                </div>
            )}

            {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-red-50">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}
        </div>
    );
};

export default CollagePreview;
