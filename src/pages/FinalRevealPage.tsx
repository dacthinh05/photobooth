import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, Sparkles, Crown, Check, Lock, Palette, Trophy, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import type { Theme, Participant } from '@/types';
import {
  LayoutSelector,
  KoreanStripLayout,
  KoreanGridLayout,
  MinimalPolaroidLayout,
  type LayoutId,
  type PhotoData,
} from '@/components/layouts';
import { MemeSelector, FrameSelector, MEME_PRESETS, CUTE_FRAMES, type MemeId, type FrameId } from '@/components/decorations';

const FinalRevealPage = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams();
  const location = useLocation();
  const { isHost, theme, participants, myPhoto, selectedLayout: preSelectedLayout, selectedFrame: preSelectedFrame } = (location.state || {}) as {
    isHost?: boolean;
    theme?: Theme;
    participants?: Participant[];
    myPhoto?: string;
    selectedLayout?: LayoutId;
    selectedFrame?: FrameId;
  };

  const [showConfetti, setShowConfetti] = useState(true);
  const [caption, setCaption] = useState('Best days with you');
  const [isRevealed, setIsRevealed] = useState(false);
  const [selectedLayout, setSelectedLayout] = useState<LayoutId>(preSelectedLayout || 'korean-strip');
  const [isPremiumUser] = useState(false);
  
  // Decoration state - use pre-selected frame from lobby
  const [selectedMeme, setSelectedMeme] = useState<MemeId | null>(null);
  const [customMemeText, setCustomMemeText] = useState('');
  const [selectedFrame, setSelectedFrame] = useState<FrameId>(preSelectedFrame || 'clean-white');
  const [showDecoPanel, setShowDecoPanel] = useState(false);

  // Get active meme text
  const activeMemeText = useMemo(() => {
    if (customMemeText) return customMemeText;
    if (selectedMeme) {
      const meme = MEME_PRESETS.find(m => m.id === selectedMeme);
      return meme?.text || '';
    }
    return '';
  }, [selectedMeme, customMemeText]);

  // Get active frame style
  const activeFrame = useMemo(() => {
    return CUTE_FRAMES.find(f => f.id === selectedFrame) || CUTE_FRAMES[0];
  }, [selectedFrame]);

  useEffect(() => {
    const timer = setTimeout(() => setIsRevealed(true), 500);
    const confettiTimer = setTimeout(() => setShowConfetti(false), 4000);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(confettiTimer);
    };
  }, []);

  const handleUpgrade = () => {
    navigate(`/room/${roomCode}/upgrade`);
  };

  const handleDownloadFree = () => {
    // TODO: Implement free download functionality
    // Download logic will be implemented here
  };

  // Mock photo data - soft pastel colors
  const mockPhotos: PhotoData[] = useMemo(() => [
    { id: '1', color: '#e8d5e0', label: '😊' },
    { id: '2', color: '#d5e0e8', label: '🥳' },
    { id: '3', color: '#e0e8d5', label: '✨' },
    { id: '4', color: '#e8e0d5', label: '💕' },
  ], []);

  // Render the selected layout with minimal Korean frame styling
  const renderLayout = (): React.ReactElement => {
    const layoutProps = {
      photos: mockPhotos,
      caption: activeMemeText || caption,
      isRevealed,
    };

    // Get layout component
    let layoutComponent;
    switch (selectedLayout) {
      case 'korean-strip':
        layoutComponent = <KoreanStripLayout {...layoutProps} />;
        break;
      case 'korean-grid':
        layoutComponent = <KoreanGridLayout {...layoutProps} />;
        break;
      case 'minimal-polaroid':
        layoutComponent = <MinimalPolaroidLayout {...layoutProps} />;
        break;
      default:
        layoutComponent = <KoreanStripLayout {...layoutProps} />;
    }

    // Apply frame styling using CSS
    const frameStyle: React.CSSProperties = {
      borderWidth: `${activeFrame.borderWidth}px`,
      borderColor: activeFrame.borderColor,
      borderRadius: `${activeFrame.borderRadius}px`,
      backgroundColor: activeFrame.backgroundColor,
      padding: '12px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
    };

    if (activeFrame.borderStyle === 'dashed' || activeFrame.borderStyle === 'dotted') {
      frameStyle.borderStyle = activeFrame.borderStyle;
    }

    return (
      <motion.div
        key={`${selectedLayout}-${selectedFrame}`}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-[280px] mx-auto"
      >
        {/* Frame with layout inside */}
        <div style={frameStyle} className="relative">
          {layoutComponent}
          
          {/* Heart corners decoration if applicable */}
          {activeFrame.borderStyle === 'heart-corners' && (
            <>
              <div className="absolute top-2 left-2 w-4 h-4 opacity-50" style={{ color: activeFrame.borderColor }}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <div className="absolute top-2 right-2 w-4 h-4 opacity-50" style={{ color: activeFrame.borderColor }}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
            </>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden pb-32" style={{ background: '#fafafa' }}>
      {/* Confetti */}
      {showConfetti && <Confetti />}

      {/* Header */}
      <header className="relative z-10 p-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full shadow-sm"
          style={{ background: '#fff', border: '1px solid #eee' }}
        >
          <span className="text-sm font-medium" style={{ color: '#666' }}>
            Photo ready ✨
          </span>
        </motion.div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-4 py-2 max-w-lg mx-auto">
        {/* Photo preview with selected layout and frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="mb-6"
        >
          {renderLayout()}
        </motion.div>

        {/* Caption editor */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-5"
        >
          <Input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="text-center border-dashed bg-white/80 text-sm h-10 rounded-lg"
            style={{ 
              borderColor: '#e0e0e0',
              color: '#666',
            }}
            placeholder="Add a caption..."
          />
        </motion.div>

        {/* Decorate Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-4"
        >
          <Button
            variant={showDecoPanel ? "default" : "outline"}
            onClick={() => setShowDecoPanel(!showDecoPanel)}
            className="w-full h-11 rounded-lg text-sm font-medium"
            style={{
              background: showDecoPanel ? '#333' : '#fff',
              color: showDecoPanel ? '#fff' : '#666',
              border: '1px solid #e0e0e0',
            }}
          >
            <Palette className="w-4 h-4 mr-2" />
            {showDecoPanel ? 'Hide Options' : 'Customize'}
          </Button>
        </motion.div>

        {/* Decoration Panel */}
        {showDecoPanel && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 space-y-5 p-4 rounded-xl"
            style={{ background: '#fff', border: '1px solid #eee' }}
          >
            {/* Layout Selector */}
            <LayoutSelector
              selectedLayout={selectedLayout}
              onSelectLayout={setSelectedLayout}
              isPremiumUser={isPremiumUser}
            />
            
            {/* Frame Selector */}
            <FrameSelector
              selectedFrame={selectedFrame}
              onSelectFrame={setSelectedFrame}
              isPremiumUser={isPremiumUser}
            />
          </motion.div>
        )}

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="space-y-3"
        >
          <Button
            size="lg"
            className="w-full h-12 text-base font-medium rounded-lg"
            style={{ 
              background: '#333',
              color: '#fff',
            }}
            onClick={handleDownloadFree}
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="w-full h-11 rounded-lg text-sm"
            style={{ 
              background: '#fff',
              border: '1px solid #e0e0e0',
              color: '#666',
            }}
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </motion.div>
      </main>
    </div>
  );
};

// Confetti component - Soft pastel colors
const Confetti = () => {
  const confettiPieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
    color: [
      '#e8d5e0', 
      '#d5e0e8', 
      '#e0e8d5', 
      '#e8e0d5',
      '#f0e0e8',
    ][Math.floor(Math.random() * 5)],
    size: 6 + Math.random() * 6,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ y: -20, x: `${piece.x}vw`, rotate: 0, opacity: 0.8 }}
          animate={{ y: '100vh', rotate: 360, opacity: 0 }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'linear',
          }}
          className="absolute rounded-full"
          style={{ 
            background: piece.color,
            width: piece.size,
            height: piece.size,
          }}
        />
      ))}
    </div>
  );
};

export default FinalRevealPage;