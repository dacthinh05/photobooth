import { useState } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Frame {
  id: string;
  name: string;
  path: string;
  preview: string;
}

const FRAMES: Frame[] = [
  {
    id: 'none',
    name: 'No Frame',
    path: '',
    preview: ''
  },
  {
    id: 'frame',
    name: 'Classic Frame',
    path: '/assets/frames/frame.png',
    preview: '/assets/frames/frame.png'
  },
  {
    id: 'frame_bark',
    name: 'Bark Frame',
    path: '/assets/frames/frame_bark.png',
    preview: '/assets/frames/frame_bark.png'
  },
  {
    id: 'frame_danger',
    name: 'Danger Frame',
    path: '/assets/frames/frame_danger.png',
    preview: '/assets/frames/frame_danger.png'
  },
  {
    id: 'frame_parque',
    name: 'Parque Frame',
    path: '/assets/frames/frame_parque.png',
    preview: '/assets/frames/frame_parque.png'
  },
  {
    id: 'frame_stone',
    name: 'Stone Frame',
    path: '/assets/frames/frame_stone.png',
    preview: '/assets/frames/frame_stone.png'
  }
];

interface FrameSelectorProps {
  selectedFrame: string;
  onSelectFrame: (frameId: string) => void;
  previewImage?: string;
}

const FrameSelector = ({ selectedFrame, onSelectFrame, previewImage }: FrameSelectorProps) => {
  const [showAll, setShowAll] = useState(false);

  const displayFrames = showAll ? FRAMES : FRAMES.slice(0, 4);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-background/90 flex items-center gap-2">
          <ImageIcon className="w-4 h-4" />
          Choose Frame
        </h3>
        {FRAMES.length > 4 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            className="text-background/60 hover:text-background text-xs"
          >
            {showAll ? 'Show Less' : `Show All (${FRAMES.length})`}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {displayFrames.map((frame) => (
          <motion.button
            key={frame.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectFrame(frame.id)}
            className={cn(
              "relative aspect-square rounded-xl overflow-hidden border-2 transition-all",
              selectedFrame === frame.id
                ? "border-primary shadow-lg scale-105"
                : "border-background/30 hover:border-background/50"
            )}
          >
            {frame.id === 'none' ? (
              <div className="w-full h-full flex items-center justify-center bg-background/10">
                <span className="text-background/60 text-xs font-medium">No Frame</span>
              </div>
            ) : (
              <>
                <img
                  src={frame.preview}
                  alt={frame.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden w-full h-full flex items-center justify-center bg-background/10">
                  <span className="text-background/60 text-xs font-medium">{frame.name}</span>
                </div>
              </>
            )}
            
            {/* Selected indicator */}
            {selectedFrame === frame.id && (
              <motion.div
                layoutId="selectedFrame"
                className="absolute inset-0 bg-primary/20 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Preview with selected frame */}
      {previewImage && selectedFrame !== 'none' && (
        <div className="mt-3 p-2 bg-background/5 rounded-lg">
          <div className="relative aspect-square max-w-[200px] mx-auto">
            <img
              src={previewImage}
              alt="Preview with frame"
              className="w-full h-full object-cover rounded-lg"
            />
            <img
              src={FRAMES.find(f => f.id === selectedFrame)?.path}
              alt="Frame overlay"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ mixBlendMode: 'normal' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FrameSelector;
