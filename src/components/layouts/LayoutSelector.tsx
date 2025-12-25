import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LAYOUTS, type LayoutId } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
  selectedLayout: LayoutId;
  onSelectLayout: (id: LayoutId) => void;
  isPremiumUser?: boolean;
}

// Realistic photobooth layout preview mockups
const LayoutPreviewCard = ({
  layoutId,
  isSelected,
}: {
  layoutId: LayoutId;
  isSelected: boolean;
}): React.ReactElement => {
  // Soft pastel colors for preview placeholders
  const placeholderColors = ['#ffe5f0', '#e5f0ff', '#f0ffe5', '#fff5e5', '#ffe5cc', '#e5ccff'];

  const renderLayoutPreview = () => {
    if (layoutId === 'korean-strip') {
      // Korean Classic Photo Strip - vertical, 4 photos stacked
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div
            className="bg-white rounded-sm p-2 pb-4"
            style={{
              width: '64px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            {/* 4 photos stacked vertically */}
            <div className="space-y-1">
              {placeholderColors.slice(0, 4).map((color, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] rounded-[1px]"
                  style={{
                    background: color,
                  }}
                />
              ))}
            </div>
            {/* Date label at bottom */}
            <div className="mt-2 text-center">
              <div className="text-[6px] text-gray-400 font-medium tracking-wider">
                SnapTogether
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (layoutId === 'korean-grid') {
      // Korean 2x2 Friend Grid
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div
            className="bg-white rounded-sm p-2 pb-4"
            style={{
              width: '80px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            {/* 2x2 grid */}
            <div className="grid grid-cols-2 gap-1">
              {placeholderColors.slice(0, 4).map((color, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-[1px]"
                  style={{
                    background: color,
                  }}
                />
              ))}
            </div>
            {/* Date label at bottom */}
            <div className="mt-2 text-center">
              <div className="text-[6px] text-gray-400 font-medium tracking-wider">
                SnapTogether
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (layoutId === 'minimal-polaroid') {
      // Minimal Polaroid Stack
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div className="relative" style={{ width: '96px' }}>
            <div className="grid grid-cols-2 gap-2">
              {placeholderColors.slice(0, 4).map((color, i) => (
                <div
                  key={i}
                  className="bg-white p-1 pb-2 rounded-[1px]"
                  style={{
                    boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
                    transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)`,
                  }}
                >
                  <div
                    className="aspect-square rounded-[1px]"
                    style={{
                      background: color,
                    }}
                  />
                  {/* Polaroid white border */}
                  <div className="h-1.5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (layoutId === 'six-cut-strip') {
      // 6-Cut vertical strip
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div
            className="bg-white rounded-sm p-1.5 pb-3"
            style={{
              width: '56px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            <div className="space-y-0.5">
              {placeholderColors.slice(0, 6).map((color, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] rounded-[1px]"
                  style={{
                    background: color,
                  }}
                />
              ))}
            </div>
            <div className="mt-1.5 text-center">
              <div className="text-[5px] text-gray-400 font-medium">
                SnapTogether
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (layoutId === 'single-portrait') {
      // Single large portrait
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div
            className="bg-white rounded-sm p-2 pb-4"
            style={{
              width: '72px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            <div
              className="aspect-[3/4] rounded-[1px]"
              style={{
                background: placeholderColors[0],
              }}
            />
            <div className="mt-2 text-center">
              <div className="text-[6px] text-gray-400 font-medium tracking-wider">
                SnapTogether
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (layoutId === 'triple-horizontal') {
      // 3-Cut horizontal strip
      return (
        <div className="w-full h-full flex items-center justify-center p-3">
          <div
            className="bg-white rounded-sm p-2"
            style={{
              width: '96px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex gap-1">
              {placeholderColors.slice(0, 3).map((color, i) => (
                <div
                  key={i}
                  className="flex-1 aspect-[3/4] rounded-[1px]"
                  style={{
                    background: color,
                  }}
                />
              ))}
            </div>
            <div className="mt-1.5 text-center">
              <div className="text-[6px] text-gray-400 font-medium tracking-wider">
                SnapTogether
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="relative h-32 w-full">
      {/* Preview area with clean white background */}
      <div
        className="h-full rounded-lg overflow-hidden flex items-center justify-center"
        style={{
          background: '#fafafa',
        }}
      >
        {renderLayoutPreview()}
      </div>
    </div>
  );
};

const LayoutSelector = ({ selectedLayout, onSelectLayout }: Props): React.ReactElement => {
  const { language } = useLanguageStore();

  return (
    <div className="w-full">
      {/* Clean header */}
      <div className="mb-4">
        <h3 className="text-sm font-black text-[#FF758F] mb-1">
          {language === 'vi' ? 'Bố cục ảnh' : 'Layout'}
        </h3>
        <p className="text-xs text-muted-foreground font-bold">
          {language === 'vi' ? 'Sắp xếp số lượng và vị trí ảnh' : 'Choose how your photos are arranged'}
        </p>
      </div>

      {/* Horizontal carousel for layouts */}
      <div
        className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {LAYOUTS.map((layout) => {
          const isSelected = selectedLayout === layout.id;

          return (
            <motion.button
              key={layout.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectLayout(layout.id)}
              className={cn(
                "relative flex-shrink-0 w-36 sm:w-40 flex flex-col rounded-2xl transition-all snap-start overflow-hidden",
                isSelected
                  ? "ring-2 ring-[#FFB7C5] shadow-lg bg-[#FFB7C5]/5"
                  : "ring-1 ring-border/50 hover:ring-[#FFB7C5]/30 bg-card"
              )}
            >
              {/* Layout preview */}
              <div className="px-3 pt-3">
                <LayoutPreviewCard
                  layoutId={layout.id}
                  isSelected={isSelected}
                />
              </div>

              {/* Layout name */}
              <div className="px-3 pb-3 pt-2">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-xs font-black",
                      isSelected ? "text-[#FF758F]" : "text-foreground"
                    )}
                  >
                    {layout.name}
                  </span>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full bg-[#FF758F] flex items-center justify-center shadow-sm"
                    >
                      <Check className="w-3 h-3 text-white" />
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default LayoutSelector;
