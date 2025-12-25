import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CUTE_FRAMES, type FrameId } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
  selectedFrame: FrameId;
  onSelectFrame: (id: FrameId) => void;
  isPremiumUser?: boolean;
}

// Category definitions - minimal categories
const CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'classic', name: 'Classic' },
  { id: 'pastel', name: 'Pastel' },
  { id: 'minimal', name: 'Minimal' },
] as const;

// Render frame preview based on frame style
const FramePreview = ({ frameId }: { frameId: FrameId }): React.ReactElement | null => {
  const frame = CUTE_FRAMES.find(f => f.id === frameId);
  if (!frame) return null;

  const frameStyle: React.CSSProperties = {
    border: `${frame.borderWidth}px ${frame.borderStyle} ${frame.borderColor}`,
    borderRadius: `${frame.borderRadius}px`,
    background: frame.backgroundColor,
    boxShadow: frame.boxShadow || '0 2px 8px rgba(0,0,0,0.1)',
    width: '100%',
    height: '100%',
    position: 'relative',
  };

  // Render pattern overlay if exists
  const renderPattern = () => {
    if (!frame.pattern) return null;

    const patternColor = frame.borderColor;
    const opacity = 0.15;

    if (frame.pattern === 'hearts') {
      return (
        <>
          <div className="absolute top-2 left-2 w-3 h-3" style={{ color: patternColor, opacity }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <div className="absolute top-2 right-2 w-3 h-3" style={{ color: patternColor, opacity }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </>
      );
    }

    if (frame.pattern === 'stars') {
      return (
        <>
          <div className="absolute top-2 left-2 w-3 h-3" style={{ color: patternColor, opacity }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <div className="absolute top-2 right-2 w-3 h-3" style={{ color: patternColor, opacity }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        </>
      );
    }

    if (frame.pattern === 'flowers') {
      return (
        <>
          <div className="absolute top-2 left-2 w-3 h-3" style={{ color: patternColor, opacity }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 22c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
          </div>
          <div className="absolute top-2 right-2 w-3 h-3" style={{ color: patternColor, opacity }}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 22c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
          </div>
        </>
      );
    }

    if (frame.pattern === 'dots') {
      return (
        <>
          <div className="absolute top-2 left-2 w-2 h-2 rounded-full" style={{ background: patternColor, opacity }} />
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ background: patternColor, opacity }} />
          <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full" style={{ background: patternColor, opacity }} />
          <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full" style={{ background: patternColor, opacity }} />
        </>
      );
    }

    return null;
  };

  return (
    <div style={frameStyle}>
      {renderPattern()}
    </div>
  );
};

const FrameSelector = ({ selectedFrame, onSelectFrame }: Props): React.ReactElement => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { language } = useLanguageStore();

  const LOCAL_CATEGORIES = [
    { id: 'all', name: language === 'vi' ? 'Tất cả' : 'All' },
    { id: 'classic', name: language === 'vi' ? 'Cổ điển' : 'Classic' },
    { id: 'pastel', name: language === 'vi' ? 'Pastel' : 'Pastel' },
    { id: 'minimal', name: language === 'vi' ? 'Tối giản' : 'Minimal' },
  ];

  const filteredFrames = activeCategory === 'all'
    ? CUTE_FRAMES
    : CUTE_FRAMES.filter(f => f.category === activeCategory);

  return (
    <div className="w-full">
      {/* Clean header */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-foreground mb-1">
          {language === 'vi' ? 'Khung hình' : 'Frame'}
        </h3>
        <p className="text-xs text-muted-foreground">
          {language === 'vi' ? 'Chọn khung hình phù hợp cho ảnh' : 'Choose a frame style for your photobooth'}
        </p>
      </div>

      {/* Minimal category tabs */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
        {LOCAL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-black transition-all",
                isActive
                  ? "bg-[#FFB7C5] text-white shadow-md"
                  : "bg-white border border-[#FFB7C5]/30 text-[#FF758F] hover:bg-[#FFB7C5]/10"
              )}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Frame grid - clean and minimal */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        <AnimatePresence mode="popLayout">
          {filteredFrames.map((frame, index) => {
            const isSelected = selectedFrame === frame.id;

            return (
              <motion.button
                key={frame.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectFrame(frame.id)}
                className={cn(
                  "relative flex flex-col rounded-xl overflow-hidden transition-all",
                  isSelected
                    ? "ring-2 ring-primary shadow-sm"
                    : "ring-1 ring-border/50 hover:ring-border"
                )}
                style={{
                  background: 'hsl(var(--card))',
                }}
              >
                {/* Frame preview */}
                <div className="relative aspect-[3/4] p-3 bg-gradient-to-br from-gray-50 to-gray-100">
                  <FramePreview frameId={frame.id} />

                  {/* Selected indicator */}
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center shadow-sm"
                    >
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </motion.div>
                  )}
                </div>

                {/* Frame name */}
                <div className="p-2 text-center">
                  <span
                    className={cn(
                      "text-xs font-medium block truncate",
                      isSelected ? "text-primary" : "text-foreground"
                    )}
                  >
                    {frame.name}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Selected frame indicator */}
      <AnimatePresence>
        {selectedFrame && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-3"
          >
            <div className="w-10 h-14 rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 p-2">
              <FramePreview frameId={selectedFrame} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-[#FF758F] truncate">
                {CUTE_FRAMES.find(f => f.id === selectedFrame)?.name}
              </p>
              <p className="text-[10px] text-muted-foreground font-bold">
                {language === 'vi' ? 'Khung đã chọn' : 'Selected frame'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FrameSelector;
