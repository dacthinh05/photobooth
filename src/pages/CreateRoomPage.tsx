import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Smartphone, MonitorSmartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import type { RoomMode } from '@/types';
import { useLanguageStore, translations } from '@/lib/language';

const CreateRoomPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const t = translations[language];
  const [roomName, setRoomName] = useState('');
  const [mode, setMode] = useState<RoomMode>('multi-device');

  const handleCreateRoom = () => {
    // For now, navigate to lobby with mock data
    // Later this will create a room in the database
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/room/${roomCode}`, {
      state: {
        isHost: true,
        roomName: roomName || 'My Room',
        mode
      }
    });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-display font-bold mb-2">{t.createRoom}</h1>
          <p className="text-muted-foreground mb-8">{t.setUpSession}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* Room name */}
          <div className="space-y-2">
            <Label htmlFor="roomName" className="font-medium">
              {t.roomName} <span className="text-muted-foreground">({t.optional})</span>
            </Label>
            <Input
              id="roomName"
              placeholder={t.roomNamePlaceholder}
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              className="h-12 text-lg rounded-xl"
            />
          </div>

          {/* Mode selection */}
          <div className="space-y-3">
            <Label className="font-medium">{t.howTakePhotos}</Label>

            <div className="grid gap-3">
              <ModeCard
                selected={mode === 'multi-device'}
                onClick={() => setMode('multi-device')}
                icon={<MonitorSmartphone className="w-6 h-6" />}
                title={t.multiDevice}
                description={t.multiDeviceSub}
              />

              <ModeCard
                selected={mode === 'one-device'}
                onClick={() => setMode('one-device')}
                icon={<Smartphone className="w-6 h-6" />}
                title={t.oneDevice}
                description={t.oneDeviceSub}
              />
            </div>
          </div>

          {/* Create button */}
          <Button
            size="lg"
            className="w-full h-14 text-lg font-display font-semibold gradient-primary hover:opacity-90 transition-opacity shadow-glow mt-8 shimmer-btn"
            onClick={handleCreateRoom}
          >
            {t.createRoom}
          </Button>
        </motion.div>
      </main>
    </div>
  );
};

const ModeCard = ({
  selected,
  onClick,
  icon,
  title,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <motion.button
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`w-full p-4 rounded-2xl border-2 text-left transition-all glass-premium ${selected
      ? 'border-primary bg-primary/5 shadow-md ring-2 ring-primary/20'
      : 'border-border bg-card hover:border-primary/50'
      }`}
  >
    <div className="flex items-start gap-4">
      <div className={`p-3 rounded-xl ${selected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-semibold">{title}</h3>
          {selected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-5 h-5 rounded-full bg-primary flex items-center justify-center"
            >
              <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  </motion.button>
);

export default CreateRoomPage;