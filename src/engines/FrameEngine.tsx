/**
 * FRAME ENGINE - Config-Driven Frame Rendering
 * Applies frames, textures, and decorations from config
 */

import React from 'react';
import { cn } from '@/lib/utils';

export type FrameTexture = 'none' | 'paper' | 'film' | 'grain' | 'fabric';

export type FrameConfig = {
    id: string;
    name: string;
    nameVi: string;
    category: 'minimal' | 'pastel' | 'classic' | 'vn' | 'korean' | 'retro';

    border: {
        thickness: number; // px
        color: string;
        radius: number; // px
        style: 'solid' | 'double' | 'dashed' | 'dotted' | 'groove' | 'ridge';
    };

    background: {
        color: string;
        gradient?: string; // CSS gradient
    };

    texture?: FrameTexture;

    shadow?: {
        outer?: string; // box-shadow
        inner?: string; // inset shadow
    };

    cornerDecoration?: {
        type: 'hearts' | 'stars' | 'flowers' | 'dots';
        color: string;
        size: number; // px
        opacity: number;
    };
};

interface FrameEngineProps {
    frame: FrameConfig;
    children: React.ReactNode;
    className?: string;
}

/**
 * Universal Frame Engine
 * Wraps content with frame styling from config
 */
export const FrameEngine: React.FC<FrameEngineProps> = ({
    frame,
    children,
    className = ''
}) => {
    const textureClass = frame.texture ? `frame-texture-${frame.texture}` : '';

    return (
        <div
            className={cn(
                'relative w-full h-full',
                textureClass,
                className
            )}
            style={{
                backgroundColor: frame.background.color,
                backgroundImage: frame.background.gradient,
                border: `${frame.border.thickness}px ${frame.border.style} ${frame.border.color}`,
                borderRadius: `${frame.border.radius}px`,
                boxShadow: frame.shadow?.outer,
            }}
        >
            {/* Inner shadow overlay */}
            {frame.shadow?.inner && (
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        boxShadow: frame.shadow.inner,
                        borderRadius: `${frame.border.radius}px`,
                    }}
                />
            )}

            {/* Corner decorations */}
            {frame.cornerDecoration && (
                <>
                    <CornerDecoration
                        type={frame.cornerDecoration.type}
                        color={frame.cornerDecoration.color}
                        size={frame.cornerDecoration.size}
                        opacity={frame.cornerDecoration.opacity}
                        position="top-left"
                    />
                    <CornerDecoration
                        type={frame.cornerDecoration.type}
                        color={frame.cornerDecoration.color}
                        size={frame.cornerDecoration.size}
                        opacity={frame.cornerDecoration.opacity}
                        position="top-right"
                    />
                    <CornerDecoration
                        type={frame.cornerDecoration.type}
                        color={frame.cornerDecoration.color}
                        size={frame.cornerDecoration.size}
                        opacity={frame.cornerDecoration.opacity}
                        position="bottom-left"
                    />
                    <CornerDecoration
                        type={frame.cornerDecoration.type}
                        color={frame.cornerDecoration.color}
                        size={frame.cornerDecoration.size}
                        opacity={frame.cornerDecoration.opacity}
                        position="bottom-right"
                    />
                </>
            )}

            {/* Content */}
            {children}
        </div>
    );
};

// Corner decoration component
const CornerDecoration: React.FC<{
    type: 'hearts' | 'stars' | 'flowers' | 'dots';
    color: string;
    size: number;
    opacity: number;
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}> = ({ type, color, size, opacity, position }) => {
    const positionClasses = {
        'top-left': 'top-2 left-2',
        'top-right': 'top-2 right-2',
        'bottom-left': 'bottom-2 left-2',
        'bottom-right': 'bottom-2 right-2',
    };

    const icons = {
        hearts: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
        ),
        stars: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
        ),
        flowers: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 22c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
        ),
        dots: (
            <div className="w-full h-full rounded-full" style={{ backgroundColor: 'currentColor' }} />
        ),
    };

    return (
        <div
            className={`absolute ${positionClasses[position]} pointer-events-none`}
            style={{
                width: `${size}px`,
                height: `${size}px`,
                color,
                opacity,
            }}
        >
            {icons[type]}
        </div>
    );
};

export default FrameEngine;
