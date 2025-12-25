import { motion } from 'framer-motion';
import { Camera, Users, Sparkles, QrCode, Zap, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useLanguageStore, translations } from '@/lib/language';
import { LanguageToggle } from '@/components/LanguageToggle';

const LandingPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguageStore();
  const t = translations[language];

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Pastel blob backgrounds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob-primary w-[500px] h-[500px] -top-32 -right-32" />
        <div className="blob-accent w-[400px] h-[400px] -bottom-24 -left-24" />
        <div className="blob-secondary w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl gradient-primary flex items-center justify-center shadow-glow">
              <Camera className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-bold text-gradient">SnapTogether</span>
          </div>
          <LanguageToggle />
        </motion.div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-8 min-h-[calc(100vh-120px)]">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center max-w-lg mx-auto mb-10"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFB7C5]/20 text-[#FF758F] text-sm font-bold mb-6 border border-[#FFB7C5]/30"
          >
            <Sparkles className="w-4 h-4" />
            {t.saveMemories}
            <Heart className="w-3.5 h-3.5 fill-[#FF758F]" />
          </motion.div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black mb-5 tracking-tighter leading-[0.9] text-[#FF758F]">
            {t.heroTitle_1}
            <br />
            <span className="text-[#B7E9F7]">{t.heroTitle_2}</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-md mx-auto leading-relaxed font-bold">
            {t.heroSub}
            <span className="text-[#FF758F] block mt-1 underline decoration-wavy">{t.heroSub2}</span>
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col gap-5 w-full max-w-sm"
        >
          <Button
            size="lg"
            className="w-full h-24 text-2xl font-display font-black rounded-[2rem] shadow-[0_15px_30px_-5px_rgba(255,182,197,0.4)] bg-[#FFB7C5] hover:bg-[#FF9EAF] text-white transition-all active:scale-95 shimmer-btn border-b-8 border-[#FF8EAB]"
            onClick={() => navigate('/create')}
          >
            <Camera className="w-8 h-8 mr-3" />
            {t.createRoom}
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full h-18 text-xl font-display font-bold border-4 border-[#B7E9F7] text-[#2D5A6E] rounded-2xl hover:bg-[#B7E9F7]/20 transition-all active:scale-95 shimmer-btn"
            onClick={() => navigate('/join')}
          >
            <QrCode className="w-6 h-6 mr-3" />
            {t.joinRoom}
          </Button>
        </motion.div>

        {/* Preview gallery */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-14 w-full max-w-md"
        >
          <PreviewGallery />
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-14 grid grid-cols-3 gap-6 text-center max-w-lg"
        >
          <FeatureItem
            icon={<QrCode className="w-6 h-6" />}
            label="Scan to join"
            delay={0.8}
          />
          <FeatureItem
            icon={<Users className="w-6 h-6" />}
            label="Take solo shots"
            delay={0.9}
          />
          <FeatureItem
            icon={<Camera className="w-6 h-6" />}
            label="Get group photo"
            delay={1.0}
          />
        </motion.div>
      </main>

      {/* Footer tagline */}
      <footer className="relative z-10 text-center p-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="text-sm text-muted-foreground font-medium"
        >
          Capture the moment. <span className="text-gradient font-semibold">Upgrade the memory.</span>
        </motion.p>
      </footer>
    </div>
  );
};

const PreviewGallery = () => {
  const samplePhotos = [
    { color: 'bg-primary/20', emoji: '😎', delay: 0 },
    { color: 'bg-accent/20', emoji: '🥳', delay: 0.1 },
    { color: 'bg-success/20', emoji: '✨', delay: 0.2 },
    { color: 'bg-warning/20', emoji: '💖', delay: 0.3 },
  ];

  return (
    <div className="relative">
      <motion.div
        className="game-room-card p-3 scanlines"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="photobooth-grid">
          {samplePhotos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + photo.delay, type: "spring" }}
              className={`aspect-square rounded-xl ${photo.color} flex items-center justify-center`}
            >
              <motion.span
                className="text-3xl"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                {photo.emoji}
              </motion.span>
            </motion.div>
          ))}
        </div>
        <div className="text-center py-3">
          <p className="text-sm font-display font-semibold text-muted-foreground italic">
            "Chaos since 2019" 💫
          </p>
        </div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute -top-5 -right-5 text-3xl float-decoration"
      >
        ✨
      </motion.div>
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        className="absolute -bottom-5 -left-5 text-3xl float-decoration"
      >
        📸
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute top-1/2 -right-8 text-2xl"
      >
        💜
      </motion.div>
    </div>
  );
};

const FeatureItem = ({ icon, label, delay }: { icon: React.ReactNode; label: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="flex flex-col items-center gap-3"
  >
    <motion.div
      whileHover={{ scale: 1.1, rotate: 5 }}
      className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary shadow-soft"
    >
      {icon}
    </motion.div>
    <span className="text-sm font-medium text-muted-foreground">{label}</span>
  </motion.div>
);

export default LandingPage;