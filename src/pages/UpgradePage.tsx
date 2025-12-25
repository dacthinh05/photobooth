import { motion } from 'framer-motion';
import { Check, Crown, Sparkles, CreditCard, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useParams } from 'react-router-dom';

const UpgradePage = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams();

  const features = [
    { text: 'Remove watermark', included: true },
    { text: 'HD export (1080p)', included: true },
    { text: 'All premium themes', included: true },
    { text: 'Photo strip layout', included: true },
    { text: 'Collage layouts', included: true },
    { text: 'Custom caption fonts', included: true },
  ];

  const handlePayment = () => {
    // TODO: Integrate with payment provider (e.g., Stripe)
    // After payment, navigate back to reveal with premium unlocked
    navigate(`/room/${roomCode}/reveal`, {
      state: { isPremium: true }
    });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => navigate(-1)}
          className="rounded-xl"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-6 py-4 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 shadow-glow"
          >
            <Crown className="w-10 h-10 text-primary-foreground" />
          </motion.div>
          
          <h1 className="text-3xl font-display font-bold mb-2">
            Unlock Premium
          </h1>
          <p className="text-muted-foreground">
            Upgrade the memory. Make it unforgettable.
          </p>
        </motion.div>

        {/* Features list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-3xl p-6 border border-border shadow-lg mb-6"
        >
          <div className="space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <span className="font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-baseline gap-1">
            <span className="text-4xl font-display font-bold text-gradient">$0.99</span>
            <span className="text-muted-foreground">/ room</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            One-time payment • Unlock instantly
          </p>
        </motion.div>

        {/* Payment button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <Button
            size="lg"
            className="w-full h-14 text-lg font-display font-semibold gradient-primary hover:opacity-90 transition-opacity shadow-glow"
            onClick={handlePayment}
          >
            <CreditCard className="w-5 h-5 mr-2" />
            Pay & Unlock
          </Button>
          
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              Instant unlock
            </span>
            <span>•</span>
            <span>Secure payment</span>
          </div>
        </motion.div>

        {/* Event packs promo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 p-4 rounded-2xl bg-secondary/50 border border-border"
        >
          <div className="flex items-center gap-3">
            <div className="text-2xl">🎓</div>
            <div>
              <h3 className="font-display font-semibold text-sm">Special Event Packs</h3>
              <p className="text-xs text-muted-foreground">
                Graduation, Birthday, Valentine & more!
              </p>
            </div>
            <Button size="sm" variant="outline" className="ml-auto">
              Browse
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default UpgradePage;