/**
 * COLLAGE TEST PAGE
 * Test the new photobooth collage system
 */

import React, { useState } from 'react';
import { CollagePreview } from '@/components/CollagePreview';
import { COLLAGE_LAYOUTS, type CollageLayout } from '@/data/collageLayouts';
import { testExpressionParser } from '@/lib/collageParser';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Sample photo URLs for testing
const SAMPLE_PHOTOS = [
    'https://picsum.photos/seed/1/800/1200',
    'https://picsum.photos/seed/2/800/1200',
    'https://picsum.photos/seed/3/800/1200',
    'https://picsum.photos/seed/4/800/1200',
    'https://picsum.photos/seed/5/800/1200',
    'https://picsum.photos/seed/6/800/1200',
    'https://picsum.photos/seed/7/800/1200',
    'https://picsum.photos/seed/8/800/1200',
];

export const CollageTestPage = () => {
    const [selectedLayout, setSelectedLayout] = useState<CollageLayout>(COLLAGE_LAYOUTS[0]);

    // Run parser test
    React.useEffect(() => {
        testExpressionParser();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Collage System Test
                    </h1>
                    <p className="text-gray-600">
                        Testing photobooth JSON-driven collage system
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Layout Selector */}
                    <div className="lg:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle>Select Layout</CardTitle>
                                <CardDescription>
                                    {COLLAGE_LAYOUTS.length} layouts available
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {COLLAGE_LAYOUTS.map(layout => (
                                    <button
                                        key={layout.id}
                                        onClick={() => setSelectedLayout(layout)}
                                        className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${selectedLayout.id === layout.id
                                                ? 'bg-purple-100 border-2 border-purple-500'
                                                : 'bg-white border-2 border-gray-200 hover:border-purple-300'
                                            }`}
                                    >
                                        <div className="font-semibold text-sm">{layout.name}</div>
                                        <div className="text-xs text-gray-500">{layout.nameVi}</div>
                                        <div className="text-xs text-gray-400 mt-1">
                                            {layout.photoCount} photos • {layout.orientation}
                                        </div>
                                    </button>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Preview */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>{selectedLayout.name}</CardTitle>
                                <CardDescription>
                                    {selectedLayout.description || selectedLayout.nameVi}
                                    {' • '}
                                    {selectedLayout.canvasWidth}×{selectedLayout.canvasHeight}px
                                    {' • '}
                                    {selectedLayout.aspectRatio}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-gray-100 p-4 rounded-lg">
                                    <CollagePreview
                                        layout={selectedLayout}
                                        photos={SAMPLE_PHOTOS.slice(0, selectedLayout.photoCount)}
                                        className="max-w-full"
                                    />
                                </div>

                                <div className="mt-4 space-x-2">
                                    <Button
                                        onClick={() => {
                                            // Download test
                                            const link = document.createElement('a');
                                            const canvas = document.querySelector('canvas');
                                            if (canvas) {
                                                link.download = `collage-${selectedLayout.id}.jpg`;
                                                canvas.toBlob((blob) => {
                                                    if (blob) {
                                                        link.href = URL.createObjectURL(blob);
                                                        link.click();
                                                    }
                                                }, 'image/jpeg', 0.95);
                                            }
                                        }}
                                    >
                                        Download JPG
                                    </Button>

                                    <Button variant="outline">
                                        Change Photos
                                    </Button>
                                </div>

                                {/* Layout Info */}
                                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-semibold text-sm mb-2">Layout Details:</h3>
                                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                                        <div>Author: {selectedLayout.author}</div>
                                        <div>Slots: {selectedLayout.slots.length}</div>
                                        <div>Frame Mode: {selectedLayout.applyFrameMode}</div>
                                        <div>Tags: {selectedLayout.tags.join(', ')}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollageTestPage;
