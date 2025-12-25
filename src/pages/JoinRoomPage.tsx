import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Keyboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { useLanguageStore, translations } from '@/lib/language';

const JoinRoomPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const t = translations[language];
  const [roomCode, setRoomCode] = useState('');
  const [nickname, setNickname] = useState('');
  const [step, setStep] = useState<'code' | 'nickname'>('code');

  const handleCodeSubmit = () => {
    if (roomCode.length >= 4) {
      setStep('nickname');
    }
  };

  const handleJoin = () => {
    if (nickname.trim()) {
      navigate(`/room/${roomCode.toUpperCase()}`, {
        state: { isHost: false, nickname }
      });
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => step === 'nickname' ? setStep('code') : navigate('/')}
          className="rounded-xl"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Camera className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-gradient">SnapTogether</span>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-6 py-8 max-w-md mx-auto">
        {step === 'code' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-display font-bold mb-2">{t.joinRoom}</h1>
            <p className="text-muted-foreground mb-8">{t.enterRoomCode}</p>

            <div className="space-y-6">
              <div className="relative">
                <Input
                  placeholder={language === 'vi' ? 'Nhập mã phòng' : 'Enter room code'}
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  className="h-16 text-2xl text-center font-mono font-bold tracking-widest rounded-2xl uppercase"
                  maxLength={8}
                />
                <Keyboard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>

              <Button
                size="lg"
                className="w-full h-14 text-lg font-display font-semibold gradient-primary hover:opacity-90 transition-opacity shadow-glow shimmer-btn"
                onClick={handleCodeSubmit}
                disabled={roomCode.length < 4}
              >
                {language === 'vi' ? 'Tiếp tục' : 'Continue'}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-background text-muted-foreground">{language === 'vi' ? 'hoặc quét mã QR' : 'or scan QR code'}</span>
                </div>
              </div>

              <div className="flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-32 h-32 rounded-2xl border-2 border-dashed border-primary/50 flex items-center justify-center bg-primary/5 cursor-pointer scanlines"
                >
                  <div className="text-center">
                    <Camera className="w-8 h-8 mx-auto text-primary mb-2" />
                    <span className="text-sm text-muted-foreground">{language === 'vi' ? 'Bấm để quét' : 'Tap to scan'}</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
                <div className="w-2 h-2 rounded-full bg-success" />
                {language === 'vi' ? 'Đã tìm thấy phòng:' : 'Room found:'} {roomCode}
              </div>
              <h1 className="text-3xl font-display font-bold mb-2">{t.joinSquad}</h1>
              <p className="text-muted-foreground">{t.enterNickname}</p>
            </div>

            <div className="space-y-6">
              <Input
                placeholder={t.nicknamePlaceholder}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="h-14 text-lg text-center font-medium rounded-xl"
                maxLength={20}
                autoFocus
              />

              {/* Avatar preview */}
              <div className="flex justify-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-3xl font-display font-bold text-primary-foreground shadow-glow">
                    {nickname.charAt(0).toUpperCase() || '?'}
                  </div>
                  <span className="font-medium text-foreground">
                    {nickname || 'Your nickname'}
                  </span>
                </motion.div>
              </div>

              <Button
                size="lg"
                className="w-full h-14 text-lg font-display font-semibold gradient-primary hover:opacity-90 transition-opacity shadow-glow shimmer-btn"
                onClick={handleJoin}
                disabled={!nickname.trim()}
              >
                {t.joinRoomBtn}
              </Button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default JoinRoomPage;