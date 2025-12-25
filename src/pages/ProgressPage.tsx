import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Sparkles } from 'lucide-react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import type { Theme, Participant } from '@/types';

const ProgressPage = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams();
  const location = useLocation();
  const { isHost, theme, participants: initialParticipants, myPhoto, selectedLayout, selectedFrame } = (location.state || {}) as {
    isHost?: boolean;
    theme?: Theme;
    participants?: Participant[];
    myPhoto?: string;
    selectedLayout?: string;
    selectedFrame?: string;
  };

  const [participants, setParticipants] = useState<Participant[]>(
    initialParticipants?.map((p, i) => ({
      ...p,
      status: i === 0 ? 'photo-taken' : p.status
    })) || []
  );

  const completedCount = participants.filter(p => p.status === 'photo-taken').length;
  const totalCount = participants.length || 4;

  // Mock: Simulate other participants completing
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    participants.forEach((p, index) => {
      if (p.status !== 'photo-taken' && index > 0) {
        const timer = setTimeout(() => {
          setParticipants(prev => 
            prev.map((participant, i) => 
              i === index ? { ...participant, status: 'photo-taken' } : participant
            )
          );
        }, (index) * 2000 + Math.random() * 1000);
        timers.push(timer);
      }
    });

    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  // Navigate to reveal when all done
  useEffect(() => {
    if (completedCount === totalCount && totalCount > 0) {
      const timer = setTimeout(() => {
        navigate(`/room/${roomCode}/reveal`, {
          state: { isHost, theme, participants, myPhoto, selectedLayout, selectedFrame }
        });
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [completedCount, totalCount, navigate, roomCode, isHost, theme, participants, myPhoto, selectedLayout, selectedFrame]);

  const funMessages = [
    "Waiting for your friends to stop fixing their hair…",
    "Someone's definitely doing a retake…",
    "Almost there! Just need that perfect shot…",
    "Pro tip: The first take is usually the best one 😉",
  ];

  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % funMessages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center relative z-10"
      >
        {/* Progress circle */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="8"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: completedCount / totalCount }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{
                strokeDasharray: "351.86",
                strokeDashoffset: 0,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-display font-bold">
              {completedCount}/{totalCount}
            </span>
          </div>
        </div>

        <h1 className="text-2xl font-display font-bold mb-2">
          Photos taken
        </h1>
        
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-muted-foreground mb-8 h-6"
        >
          {funMessages[messageIndex]}
        </motion.p>

        {/* Participant status */}
        <div className="space-y-3 max-w-xs mx-auto">
          {participants.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground"
                style={{ background: p.avatarColor }}
              >
                {p.nickname.charAt(0).toUpperCase()}
              </div>
              <span className="flex-1 font-medium text-left">{p.nickname}</span>
              {p.status === 'photo-taken' ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 rounded-full bg-success flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-success-foreground" />
                </motion.div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-warning animate-pulse" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Completion message */}
        {completedCount === totalCount && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex items-center justify-center gap-2 text-primary font-display font-semibold"
          >
            <Sparkles className="w-5 h-5" />
            Everyone's done! Creating your photo...
            <Sparkles className="w-5 h-5" />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ProgressPage;