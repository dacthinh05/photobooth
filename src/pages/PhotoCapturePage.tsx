import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, RotateCcw, Check, Sparkles, Focus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import type { Theme, Participant } from '@/types';
import { FilterSelector, FILTERS, type FilterId } from '@/components/filters';
import FrameSelector from '@/components/FrameSelector';
import MemeSelector from '@/components/decorations/MemeSelector';
import { cn } from '@/lib/utils';
import type { MemeId } from '@/components/decorations/types';
import { Heart } from 'lucide-react';
import { useLanguageStore, translations } from '@/lib/language';

const PhotoCapturePage = () => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const t = translations[language];
  const { roomCode } = useParams();
  const location = useLocation();
  const { isHost, theme, participants, selectedLayout, selectedFrame } = (location.state || {}) as {
    isHost?: boolean;
    theme?: Theme;
    participants?: Participant[];
    selectedLayout?: string;
    selectedFrame?: string;
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [retakesLeft, setRetakesLeft] = useState(2);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterId>('original');
  const [currentFrame, setCurrentFrame] = useState<string>(selectedFrame || 'none');
  const [selectedMeme, setSelectedMeme] = useState<MemeId | null>(null);
  const [customMemeText, setCustomMemeText] = useState('');
  const [phase, setPhase] = useState<'capture' | 'review'>('capture');
  const [isShutterActive, setIsShutterActive] = useState(false);

  // Get current filter
  const currentFilter = FILTERS.find(f => f.id === selectedFilter) || FILTERS[0];

  // Initialize camera
  useEffect(() => {
    const initCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: 720, height: 720 }
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
      }
    };

    initCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const startCountdown = useCallback(() => {
    setCountdown(3);

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev === null || prev <= 1) {
          clearInterval(timer);
          capturePhoto();
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    // Set canvas size
    canvas.width = 720;
    canvas.height = 720;

    // Draw video frame (mirrored)
    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
    ctx.restore();

    // Trigger shutter and flash
    setIsShutterActive(true);
    setShowFlash(true);

    setTimeout(() => {
      setIsShutterActive(false);
      setShowFlash(false);
    }, 500);

    // Get data URL
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setTimeout(() => {
      setCapturedPhoto(dataUrl);
      setPhase('review');
    }, 300);
  }, []);

  const handleRetake = () => {
    if (retakesLeft > 0) {
      setCapturedPhoto(null);
      setSelectedFilter('original');
      setPhase('capture');
      setRetakesLeft(prev => prev - 1);
    }
  };

  const handleConfirm = () => {
    setIsSubmitted(true);
    // Navigate to progress page after short delay
    setTimeout(() => {
      navigate(`/room/${roomCode}/progress`, {
        state: {
          isHost,
          theme,
          participants,
          myPhoto: capturedPhoto,
          myFilter: selectedFilter,
          selectedLayout,
          selectedFrame: currentFrame,
        }
      });
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="blob-primary w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 15 }}
          className="w-28 h-28 rounded-3xl bg-success flex items-center justify-center mb-6 shadow-lg winner-glow relative z-10"
        >
          <Check className="w-14 h-14 text-success-foreground" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-display font-bold mb-2 relative z-10"
        >
          Photo confirmed! ✨
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground relative z-10"
        >
          Waiting for your squad...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-foreground flex flex-col relative overflow-hidden">
      {/* Camera/Photo view */}
      <div className={cn("flex-1 relative scanlines", isShutterActive && "shutter-active")}>
        {/* Shutter Parts */}
        <div className="shutter-top" />
        <div className="shutter-bottom" />

        {/* Video feed */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover scale-x-[-1] ${capturedPhoto ? 'hidden' : ''}`}
        />

        {/* Captured photo preview with filter */}
        {capturedPhoto && (
          <div className="relative w-full h-full overflow-hidden">
            <motion.img
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              src={capturedPhoto}
              alt="Captured"
              className="w-full h-full object-cover"
              style={{ filter: currentFilter.cssFilter }}
            />
            {/* Meme Text Overlay */}
            {(selectedMeme || customMemeText) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 pointer-events-none z-[45]">
                <div className="bg-black/40 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                  <p className="text-white font-display font-black text-4xl text-center uppercase tracking-tighter drop-shadow-lg">
                    {customMemeText || "MEME TEXT"}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Hidden canvas for capture */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Flash effect */}
        <AnimatePresence>
          {showFlash && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white pointer-events-none z-[110]"
            />
          )}
        </AnimatePresence>

        {/* Countdown overlay - Gaming style */}
        <AnimatePresence>
          {countdown !== null && (
            <motion.div
              key={countdown}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-50"
              style={{ background: 'linear-gradient(to bottom, hsl(270 30% 8% / 0.7), hsl(270 30% 8% / 0.9))' }}
            >
              <motion.span
                className="countdown-number"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.3 }}
              >
                {countdown}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Frame overlay */}
        {currentFrame !== 'none' && (
          <img
            src={`/assets/frames/${currentFrame}.png`}
            alt="Frame overlay"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-40"
            style={{ mixBlendMode: 'normal' }}
          />
        )}

        {/* Corner decorations */}
        <div className="absolute top-6 left-6 w-8 h-8 border-l-4 border-t-4 border-primary/60 rounded-tl-2xl z-30" />
        <div className="absolute top-6 right-6 w-8 h-8 border-r-4 border-t-4 border-primary/60 rounded-tr-2xl z-30" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-l-4 border-b-4 border-primary/60 rounded-bl-2xl z-30" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-r-4 border-b-4 border-primary/60 rounded-br-2xl z-30" />

        {/* Phase indicator */}
        {phase === 'review' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-[#FFB7C5] text-white shadow-xl z-30 flex flex-col items-center"
          >
            <span className="text-xs font-black tracking-widest uppercase opacity-80">Photo Review</span>
            <span className="text-lg font-display font-black flex items-center gap-2">
              <Heart className="w-5 h-5 fill-white" />
              {t.review}
            </span>
          </motion.div>
        )}

        {phase === 'capture' && !countdown && !capturedPhoto && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-[#B7E9F7] text-[#2D5A6E] shadow-xl z-30 flex flex-col items-center"
          >
            <span className="text-xs font-black tracking-widest uppercase opacity-80">{t.viewfinder}</span>
            <span className="text-lg font-display font-black flex items-center gap-2">
              <Camera className="w-5 h-5" />
              {t.ready}
            </span>
          </motion.div>
        )}
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent pt-20 pb-10">
        {phase === 'capture' && !capturedPhoto ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 flex flex-col items-center gap-6"
          >
            <p className="text-white text-lg font-black tracking-tight animate-bounce-subtle">
              {t.poseXIN}
            </p>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                size="lg"
                onClick={startCountdown}
                disabled={countdown !== null}
                className="w-24 h-24 rounded-full bg-[#FFB7C5] hover:bg-[#FF9EAF] text-white shadow-[0_0_30px_rgba(255,182,197,0.5)] border-4 border-white flex items-center justify-center transition-all"
              >
                <Camera className="w-10 h-10" />
              </Button>
            </motion.div>
          </motion.div>
        ) : phase === 'review' && capturedPhoto ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 space-y-4 max-w-md mx-auto"
          >
            {/* UI Selectors */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/20 space-y-6">
              <FilterSelector
                selectedFilter={selectedFilter}
                onSelectFilter={setSelectedFilter}
                previewImage={capturedPhoto}
              />
              <FrameSelector
                selectedFrame={currentFrame}
                onSelectFrame={setCurrentFrame}
                previewImage={capturedPhoto}
              />
              <MemeSelector
                selectedMeme={selectedMeme}
                onSelectMeme={setSelectedMeme}
                customText={customMemeText}
                onCustomTextChange={setCustomMemeText}
                isPremiumUser={false}
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col items-center gap-4 pt-2">
              <p className="text-white/80 text-sm font-bold text-center">
                {retakesLeft > 0
                  ? t.photosLeft(retakesLeft)
                  : t.noRetakes
                }
              </p>
              <div className="flex gap-4 w-full">
                {retakesLeft > 0 && (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleRetake}
                    className="flex-1 h-16 rounded-2xl border-white/30 text-white hover:bg-white/10 font-black text-lg active:scale-95 transition-all"
                  >
                    <RotateCcw className="w-5 h-5 mr-2" />
                    {t.retake}
                  </Button>
                )}
                <Button
                  size="lg"
                  onClick={handleConfirm}
                  className="flex-1 h-16 rounded-2xl bg-[#FFB7C5] hover:bg-[#FF9EAF] text-white font-black text-xl shadow-lg border-b-4 border-[#FF8EAB] active:scale-95 transition-all"
                >
                  <Check className="w-6 h-6 mr-2" />
                  {t.confirm}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
};

export default PhotoCapturePage;