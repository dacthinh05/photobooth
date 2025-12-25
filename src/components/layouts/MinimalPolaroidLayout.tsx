import { motion } from 'framer-motion';
import type { PhotoData } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
  photos: PhotoData[];
  caption: string;
  isRevealed?: boolean;
}

// Subtle polaroid rotations - very minimal
const polaroidStyles = [
  { rotate: -1.5 },
  { rotate: 1 },
  { rotate: -0.5 },
  { rotate: 1.5 },
];

// Minimal polaroid stack layout
const MinimalPolaroidLayout = ({ photos, caption, isRevealed = true }: Props) => {
  const displayPhotos = photos.slice(0, 4);
  const { language } = useLanguageStore();

  const today = language === 'vi'
    ? new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, '');

  return (
    <div className="w-full max-w-[260px] mx-auto">
      {/* Container with subtle background */}
      <div
        className="p-4 pb-5"
        style={{
          background: '#fafafa',
          borderRadius: '4px',
        }}
      >
        {/* 2x2 Polaroid grid with subtle rotation */}
        <div className="grid grid-cols-2 gap-3">
          {displayPhotos.map((photo, index) => {
            const style = polaroidStyles[index];
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{
                  opacity: isRevealed ? 1 : 0,
                  scale: isRevealed ? 1 : 0.95,
                  rotate: style.rotate,
                }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="bg-white p-1.5 pb-4"
                style={{
                  boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
                }}
              >
                <div
                  className="aspect-square overflow-hidden"
                  style={{
                    background: photo.url ? undefined : photo.color,
                  }}
                >
                  {photo.url ? (
                    <img
                      src={photo.url}
                      alt={photo.label}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-sm font-medium text-white/90">
                        {photo.label}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Caption - centered below */}
        <div className="mt-4 text-center">
          <p
            className="text-[10px] tracking-wide"
            style={{
              color: '#999',
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            {caption || 'SnapTogether'}
          </p>
          <p
            className="text-[8px] mt-0.5 tracking-wider"
            style={{ color: '#ccc' }}
          >
            {today}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MinimalPolaroidLayout;