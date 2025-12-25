import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Check, Users, Play, Sparkles, Gamepad2, Crown, Layout, Frame, LockKeyhole, Lock, Heart, ArrowRight } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { FREE_THEMES, PREMIUM_THEMES, type Theme, type Participant } from '@/types';
import { LayoutSelector, PhotoboothPreview, type LayoutId } from '@/components/layouts';
import { FrameSelector, type FrameId } from '@/components/decorations';
import { useLanguageStore, translations } from '@/lib/language';

const RoomLobbyPage = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams();
  const location = useLocation();
  const { language } = useLanguageStore();
  const t = translations[language];
  const { isHost, roomName, mode, nickname } = (location.state || {}) as {
    isHost?: boolean;
    roomName?: string;
    mode?: string;
    nickname?: string;
  };

  const [selectedTheme, setSelectedTheme] = useState<Theme>(FREE_THEMES[0]);
  const [selectedLayout, setSelectedLayout] = useState<LayoutId>('korean-strip');
  const [selectedFrame, setSelectedFrame] = useState<FrameId>('clean-white');
  const [isLocked, setIsLocked] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', nickname: isHost ? t.you + ' (Host)' : nickname || 'Guest', avatarColor: 'hsl(345 100% 70%)', status: 'joined', joinedAt: new Date() },
  ]);

  // Mock: Add fake participants for demo
  useEffect(() => {
    if (isHost) {
      const timer1 = setTimeout(() => {
        setParticipants(prev => [...prev, { id: '2', nickname: 'An An', avatarColor: 'hsl(195 90% 60%)', status: 'joined', joinedAt: new Date() }]);
      }, 2000);
      const timer2 = setTimeout(() => {
        setParticipants(prev => [...prev, { id: '3', nickname: 'Bảo Linh', avatarColor: 'hsl(45 100% 70%)', status: 'joined', joinedAt: new Date() }]);
      }, 4000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [isHost]);

  const joinUrl = `${window.location.origin}/join?code=${roomCode}`;

  const handleStartShooting = () => {
    setIsLocked(true);
    setTimeout(() => {
      navigate(`/room/${roomCode}/capture`, {
        state: {
          isHost,
          theme: selectedTheme,
          participants,
          selectedLayout,
          selectedFrame,
        }
      });
    }, 800);
  };

  if (!isHost) {
    return (
      <div className="min-h-screen bg-[#FFFDF7] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 rounded-full bg-[#FFB7C5]/20 blur-3xl" />
        <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 rounded-full bg-[#B7E9F7]/20 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center relative z-10 space-y-8"
        >
          <div className="relative inline-block">
            <motion.div
              className="w-32 h-32 rounded-[2.5rem] bg-white border-4 border-[#FFB7C5] shadow-xl flex items-center justify-center text-5xl font-display font-black text-[#FF758F]"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              {nickname?.charAt(0).toUpperCase() || '?'}
            </motion.div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-[#B7E9F7] flex items-center justify-center border-4 border-white shadow-lg">
              <Sparkles className="w-5 h-5 text-[#2D5A6E]" />
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-display font-black text-[#FF758F] mb-2">{language === 'vi' ? 'Đã vào phòng!' : 'Joined Room!'} 🎀</h1>
            <p className="text-[#4A4A4A]/60 font-bold">
              {language === 'vi' ? 'Đang đợi chủ phòng bắt đầu buổi chụp...' : 'Waiting for host to start...'}
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white border-2 border-[#B7E9F7] text-[#2D5A6E] shadow-sm animate-bounce-subtle">
            <div className="w-3 h-3 rounded-full bg-[#B7E9F7] animate-ping" />
            <span className="font-black tracking-wider uppercase text-sm">{language === 'vi' ? 'Chờ chút nhé...' : 'Waiting...'}</span>
          </div>
        </motion.div>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="min-h-screen bg-[#FFB7C5] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 rounded-[3rem] bg-white flex items-center justify-center shadow-2xl relative z-10"
        >
          <Camera className="w-16 h-16 text-[#FFB7C5]" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-display font-black mt-8 text-white text-center"
        >
          CHUẨN BỊ XONG!<br />VÀO CHỤP THÔI 📸
        </motion.h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF7] relative overflow-x-hidden pb-40">
      {/* Decorative Pastel Shapes */}
      <div className="absolute top-[-100px] right-[-100px] w-80 h-80 rounded-full bg-[#FFB7C5]/30 blur-3xl" />
      <div className="absolute bottom-[-50px] left-[-50px] w-96 h-96 rounded-full bg-[#B7E9F7]/30 blur-3xl underline" />

      {/* Header */}
      <header className="relative z-10 p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFB7C5] flex items-center justify-center shadow-lg transform -rotate-3">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-black text-[#FF758F] leading-none">SnapTogether</h1>
            <p className="text-[10px] font-bold text-[#FFB7C5] tracking-[0.2em] uppercase">Vietnam Edition</p>
          </div>
        </div>
        <div className="px-5 py-2 rounded-full bg-white border-2 border-[#FFB7C5] shadow-sm flex items-center gap-2">
          <span className="text-xs font-black text-[#FF758F]/60 uppercase tracking-tighter">{t.room}:</span>
          <span className="text-sm font-black text-[#FF758F] tracking-widest">{roomCode}</span>
        </div>
      </header>

      {/* Main flow */}
      <main className="relative z-10 px-4 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">

        {/* Left Column: Preview & Status */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-4 shadow-xl border-4 border-[#FFB7C5]/30 relative">
            <div className="absolute top-4 left-4 z-20">
              <span className="bg-[#FF758F] text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-md flex items-center gap-2">
                <Sparkles className="w-3 h-3" />
                {language === 'vi' ? 'DỰ KIẾN KẾT QUẢ' : 'PREVIEW RESULT'}
              </span>
            </div>

            <div className="bg-[#FDFDFD] rounded-[2rem] overflow-hidden min-h-[480px] flex items-center justify-center p-6 border-2 border-dashed border-[#FFB7C5]/20">
              <PhotoboothPreview
                selectedLayout={selectedLayout}
                selectedFrame={selectedFrame}
                participantCount={participants.length}
              />
            </div>

            {/* Squad Status inside Preview Column */}
            <div className="mt-6 pt-6 border-t border-gray-100 px-2 pb-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#4A4A4A] font-black text-sm flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#FF758F] fill-[#FF758F]" />
                  {t.squad} ({participants.length}/4)
                </h3>
                <span className="text-[10px] font-bold text-[#FFB7C5]">{t.waiting}</span>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                {participants.map((p) => (
                  <div key={p.id} className="flex flex-col items-center gap-1.5 relative">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-xl border-4 border-white"
                      style={{ background: p.avatarColor }}
                    >
                      {p.nickname.charAt(0).toUpperCase()}
                    </motion.div>
                    <span className="text-[10px] font-black text-[#4A4A4A] bg-white px-2 py-0.5 rounded-full shadow-sm">
                      {p.id === '1' ? t.you : p.nickname.split(' ')[0]}
                    </span>
                    {p.status === 'joined' && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-white flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                ))}
                {Array.from({ length: 4 - participants.length }).map((_, i) => (
                  <div key={i} className="w-16 h-16 rounded-2xl bg-gray-50 border-4 border-dashed border-gray-200 flex items-center justify-center opacity-50">
                    <Users className="w-6 h-6 text-gray-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Setup Steps */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Layout */}
          <section className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FFB7C5] text-white flex items-center justify-center text-xl font-black shadow-lg">1</div>
              <div>
                <h2 className="text-2xl font-display font-black text-[#FF758F]">{t.layout}</h2>
                <p className="text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-widest">Layout Selection</p>
              </div>
            </div>
            <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border-2 border-[#FFB7C5]/10">
              <LayoutSelector
                selectedLayout={selectedLayout}
                onSelectLayout={setSelectedLayout}
                isPremiumUser={false}
              />
            </div>
          </section>

          {/* Step 2: Frames */}
          <section className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#B7E9F7] text-[#2D5A6E] flex items-center justify-center text-xl font-black shadow-lg">2</div>
              <div>
                <h2 className="text-2xl font-display font-black text-[#2D5A6E]">{t.decor}</h2>
                <p className="text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-widest">Decorative Themes</p>
              </div>
            </div>
            <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border-2 border-[#B7E9F7]/10">
              <FrameSelector
                selectedFrame={selectedFrame}
                onSelectFrame={setSelectedFrame}
                isPremiumUser={false}
              />
            </div>
          </section>

          {/* Invitation QR Bar */}
          <section className="bg-white rounded-[2rem] p-6 flex flex-col sm:flex-row items-center gap-6 border-4 border-dashed border-[#B7E9F7]/50 shadow-inner">
            <div className="bg-white p-3 rounded-[1.5rem] shadow-md border-2 border-[#B7E9F7]/20 flex-shrink-0">
              <QRCodeSVG value={joinUrl} size={100} level="H" />
            </div>
            <div className="text-center sm:text-left flex-1 space-y-2">
              <h4 className="font-black text-[#2D5A6E] text-xl">{t.invite}</h4>
              <p className="text-sm text-[#2D5A6E]/60 font-medium leading-relaxed">
                {t.inviteSub}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs font-black text-[#FF758F] h-6 p-0 hover:bg-transparent"
                onClick={() => {
                  navigator.clipboard.writeText(joinUrl);
                }}
              >
                {t.copyLink}
              </Button>
            </div>
          </section>
        </div>
      </main>

      {/* Large Start Button - Fixed Mobile/Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#FFFDF7] via-[#FFFDF7] to-transparent z-40">
        <div className="max-w-md mx-auto relative">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <Button
              size="lg"
              className="w-full h-24 text-3xl font-display font-black rounded-full shadow-[0_20px_40px_-10px_rgba(255,117,143,0.4)] bg-[#FF758F] hover:bg-[#FF4D6D] text-white border-b-[12px] border-[#C92C4E] flex items-center justify-center gap-4 group transition-all"
              onClick={handleStartShooting}
              disabled={participants.length < 1}
            >
              <Camera className="w-10 h-10 group-hover:rotate-12 transition-transform" />
              {t.startShooting}
              <ArrowRight className="w-8 h-8 opacity-50 group-hover:translate-x-2 transition-transform" />
            </Button>
          </motion.div>

          <div className="absolute -top-12 -right-4">
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="bg-[#FFE2BA] text-[#96754E] px-4 py-2 rounded-2xl rounded-bl-none font-black text-xs shadow-md border-2 border-white"
            >
              {t.poseNow}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomLobbyPage;