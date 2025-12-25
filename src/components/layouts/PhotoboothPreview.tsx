import React from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import type { LayoutId } from './types';
import type { FrameId } from '@/components/decorations/types';
import { CUTE_FRAMES } from '@/components/decorations/types';
import KoreanStripLayout from './KoreanStripLayout';
import KoreanGridLayout from './KoreanGridLayout';
import MinimalPolaroidLayout from './MinimalPolaroidLayout';
import SixCutStripLayout from './SixCutStripLayout';
import SinglePortraitLayout from './SinglePortraitLayout';
import TripleHorizontalLayout from './TripleHorizontalLayout';
import type { PhotoData } from './types';
import { useLanguageStore, translations } from '@/lib/language';

interface Props {
  selectedLayout: LayoutId;
  selectedFrame: FrameId;
  participantCount?: number;
}

// Mock placeholder photos for preview
const getPlaceholderPhotos = (count: number): PhotoData[] => {
  const placeholderColors = ['#ffe5f0', '#e5f0ff', '#f0ffe5', '#fff5e5', '#ffe5cc', '#e5ccff'];
  return Array.from({ length: count }, (_, i) => ({
    id: `preview-${i}`,
    color: placeholderColors[i % placeholderColors.length],
    label: '',
  }));
};

const PhotoboothPreview = ({ selectedLayout, selectedFrame, participantCount = 4 }: Props): React.ReactElement => {
  const { language } = useLanguageStore();
  const t = translations[language];
  const activeFrame = CUTE_FRAMES.find(f => f.id === selectedFrame) || CUTE_FRAMES[0];

  // Determine photo count based on layout
  const getPhotoCount = () => {
    switch (selectedLayout) {
      case 'six-cut-strip': return 6;
      case 'single-portrait': return 1;
      case 'triple-horizontal': return 3;
      default: return 4;
    }
  };

  const placeholderPhotos = getPlaceholderPhotos(getPhotoCount());

  // Get layout component
  const renderLayout = () => {
    const layoutProps = {
      photos: placeholderPhotos,
      caption: t.saveMemories,
      isRevealed: true,
    };

    switch (selectedLayout) {
      case 'korean-strip':
        return <KoreanStripLayout {...layoutProps} />;
      case 'korean-grid':
        return <KoreanGridLayout {...layoutProps} />;
      case 'minimal-polaroid':
        return <MinimalPolaroidLayout {...layoutProps} />;
      case 'six-cut-strip':
        return <SixCutStripLayout {...layoutProps} />;
      case 'single-portrait':
        return <SinglePortraitLayout {...layoutProps} />;
      case 'triple-horizontal':
        return <TripleHorizontalLayout {...layoutProps} />;
      default:
        return <KoreanStripLayout {...layoutProps} />;
    }
  };

  // Apply frame styling
  const applyFrame = (content: React.ReactNode): React.ReactElement => {
    const frameStyle: React.CSSProperties = {
      borderWidth: `${activeFrame.borderWidth}px`,
      borderColor: activeFrame.borderColor,
      borderRadius: `${activeFrame.borderRadius}px`,
      backgroundColor: activeFrame.backgroundColor,
      padding: '8px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    };

    // Special handling for different border styles
    if (activeFrame.borderStyle === 'dashed' || activeFrame.borderStyle === 'dotted') {
      frameStyle.borderStyle = activeFrame.borderStyle;
    }

    return (
      <div style={frameStyle} className="relative">
        {content}
        {/* Heart corners decoration if applicable */}
        {activeFrame.borderStyle === 'heart-corners' && (
          <>
            <div className="absolute top-1 left-1 w-3 h-3 opacity-40" style={{ color: activeFrame.borderColor }}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <div className="absolute top-1 right-1 w-3 h-3 opacity-40" style={{ color: activeFrame.borderColor }}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <motion.div
      key={`${selectedLayout}-${selectedFrame}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      {/* Header badge */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black"
          style={{
            background: '#FFB7C520',
            color: '#FF758F',
          }}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{language === 'vi' ? 'Xem trước' : 'Preview'}</span>
        </div>
      </div>

      {/* Preview container - matches final export */}
      <div className="flex justify-center">
        <div className="w-full max-w-[280px]">
          {applyFrame(renderLayout())}
        </div>
      </div>

      {/* Frame info */}
      <div className="mt-4 text-center">
        <p className="text-xs text-muted-foreground">
          {activeFrame.name} • {activeFrame.description}
        </p>
      </div>
    </motion.div>
  );
};

export default PhotoboothPreview;
