import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MEME_PRESETS, type MemeId } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
  selectedMeme: MemeId | null;
  onSelectMeme: (id: MemeId | null) => void;
  customText: string;
  onCustomTextChange: (text: string) => void;
  isPremiumUser?: boolean;
}

const MemeSelector = ({
  selectedMeme,
  onSelectMeme,
  customText,
  onCustomTextChange,
  isPremiumUser = false
}: Props) => {
  const { language } = useLanguageStore();

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-3">
        <h3 className="font-display font-semibold text-sm text-foreground">
          {language === 'vi' ? 'Thêm Chú Thích' : 'Add Caption'}
        </h3>
        <span className="text-[10px] text-muted-foreground">• Group layer</span>
      </div>

      {/* Meme presets */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide mb-3">
        {/* Clear option */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectMeme(null)}
          className={cn(
            "flex-shrink-0 px-4 py-2 rounded-full border-2 text-sm font-black transition-all",
            selectedMeme === null
              ? "border-[#FFB7C5] bg-[#FFB7C5]/10 text-[#FF758F]"
              : "border-border bg-card text-muted-foreground hover:border-[#FFB7C5]/50"
          )}
        >
          {language === 'vi' ? 'Trống' : 'None'}
        </motion.button>

        {MEME_PRESETS.map((meme) => {
          const isLocked = meme.isPremium && !isPremiumUser;
          const isSelected = selectedMeme === meme.id;

          return (
            <motion.button
              key={meme.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => !isLocked && onSelectMeme(meme.id)}
              className={cn(
                "relative flex-shrink-0 px-4 py-2 rounded-full border-2 text-sm font-black transition-all whitespace-nowrap",
                isSelected
                  ? "border-[#FFB7C5] bg-[#FFB7C5]/10 text-[#FF758F]"
                  : "border-border bg-card hover:border-[#FFB7C5]/50",
                isLocked && "opacity-60 cursor-not-allowed"
              )}
            >
              <span className="mr-1">{meme.emoji}</span>
              {meme.text.split(' ').slice(0, 2).join(' ')}

              {isLocked && (
                <Lock className="inline w-3 h-3 ml-1 text-muted-foreground" />
              )}

              {meme.isPremium && !isLocked && (
                <Sparkles className="inline w-3 h-3 ml-1 text-primary" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Custom text input */}
      <div className="relative">
        <input
          type="text"
          value={customText}
          onChange={(e) => onCustomTextChange(e.target.value.slice(0, 50))}
          placeholder={language === 'vi' ? 'Hoặc tự nhập chữ...' : 'Or type your own...'}
          className="w-full px-4 py-3 rounded-2xl border-2 border-[#B7E9F7]/30 bg-white text-sm focus:outline-none focus:border-[#FFB7C5] transition-colors font-bold"
          maxLength={50}
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">
          {customText.length}/50
        </span>
      </div>
    </div>
  );
};

export default MemeSelector;
