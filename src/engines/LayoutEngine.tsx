/**
 * LAYOUT ENGINE - Config-Driven Rendering
 * Renders ANY layout from JSON config without creating new components
 */

import React from 'react';

export type LayoutSlot = {
    id: string;
    x: number; // 0 → 1 (percentage)
    y: number;
    w: number;
    h: number;
    radius?: number; // border radius in px
    rotation?: number; // degrees
    zIndex?: number;
};

export type LayoutConfig = {
    id: string;
    name: string;
    nameVi: string;
    photoCount: number;
    aspectRatio: '9:16' | '3:4' | '1:1' | '16:9' | '4:3';
    canvasWidth: number; // px
    canvasHeight: number; // px
    slots: LayoutSlot[];
    caption?: {
        position: 'top' | 'bottom' | 'custom';
        x?: number; // if custom
        y?: number;
    };
    dateStamp?: {
        position: 'top-right' | 'bottom-right' | 'bottom-left' | 'custom';
        x?: number;
        y?: number;
    };
    backgroundColor: string;
    padding: number; // px
};

interface LayoutEngineProps {
    layout: LayoutConfig;
    photos: string[]; // photo URLs
    caption?: string;
    dateText?: string;
    className?: string;
}

/**
 * Universal Layout Engine
 * Renders any layout configuration without hardcoded components
 */
export const LayoutEngine: React.FC<LayoutEngineProps> = ({
    layout,
    photos,
    caption,
    dateText,
    className = ''
}) => {
    const aspectRatioMap = {
        '9:16': 'aspect-[9/16]',
        '3:4': 'aspect-[3/4]',
        '1:1': 'aspect-square',
        '16:9': 'aspect-[16/9]',
        '4:3': 'aspect-[4/3]',
    };

    return (
        <div
            className={`relative w-full ${aspectRatioMap[layout.aspectRatio]} overflow-hidden ${className}`}
            style={{
                backgroundColor: layout.backgroundColor,
                padding: `${layout.padding}px`,
            }}
        >
            {/* Render photo slots */}
            {layout.slots.map((slot, index) => {
                const photo = photos[index];

                return (
                    <div
                        key={slot.id}
                        className="absolute overflow-hidden bg-gray-200"
                        style={{
                            left: `${slot.x * 100}%`,
                            top: `${slot.y * 100}%`,
                            width: `${slot.w * 100}%`,
                            height: `${slot.h * 100}%`,
                            borderRadius: slot.radius ? `${slot.radius}px` : '0',
                            transform: slot.rotation ? `rotate(${slot.rotation}deg)` : undefined,
                            zIndex: slot.zIndex || 1,
                        }}
                    >
                        {photo ? (
                            <img
                                src={photo}
                                alt={`Photo ${index + 1}`}
                                className="w-full h-full object-cover"
                                style={{
                                    transform: slot.rotation ? `rotate(${-slot.rotation}deg) scale(1.2)` : undefined,
                                }}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                                {index + 1}
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Caption */}
            {caption && layout.caption && (
                <div
                    className="absolute text-center text-xs text-gray-500 font-medium tracking-wide"
                    style={{
                        left: layout.caption.position === 'custom' ? `${layout.caption.x}%` : '0',
                        top: layout.caption.position === 'top' ? '2%' : undefined,
                        bottom: layout.caption.position === 'bottom' ? '2%' : undefined,
                        top: layout.caption.position === 'custom' ? `${layout.caption.y}%` : undefined,
                        width: layout.caption.position === 'custom' ? 'auto' : '100%',
                    }}
                >
                    {caption}
                </div>
            )}

            {/* Date stamp */}
            {dateText && layout.dateStamp && (
                <div
                    className="absolute text-[10px] text-gray-400 tracking-wider"
                    style={{
                        right: layout.dateStamp.position.includes('right') ? '3%' : undefined,
                        left: layout.dateStamp.position.includes('left') ? '3%' : undefined,
                        top: layout.dateStamp.position.includes('top') ? '2%' : undefined,
                        bottom: layout.dateStamp.position.includes('bottom') ? '2%' : undefined,
                        left: layout.dateStamp.position === 'custom' ? `${layout.dateStamp.x}%` : undefined,
                        top: layout.dateStamp.position === 'custom' ? `${layout.dateStamp.y}%` : undefined,
                    }}
                >
                    {dateText}
                </div>
            )}
        </div>
    );
};

export default LayoutEngine;
