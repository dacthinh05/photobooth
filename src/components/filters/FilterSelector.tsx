import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FILTERS, type FilterId } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
  selectedFilter: FilterId;
  onSelectFilter: (id: FilterId) => void;
  previewImage?: string;
  isPremiumUser?: boolean;
}

const FilterSelector = ({ selectedFilter, onSelectFilter, previewImage, isPremiumUser = false }: Props) => {
  const { language } = useLanguageStore();

  return (
    <div className="w-full">
      <h3 className="font-display font-semibold text-sm text-foreground mb-3">
        {language === 'vi' ? 'Chọn Bộ Lọc' : 'Apply Filter'}
      </h3>

      <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
        {FILTERS.map((filter) => {
          const isLocked = filter.isPremium && !isPremiumUser;
          const isSelected = selectedFilter === filter.id;

          return (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => !isLocked && onSelectFilter(filter.id)}
              className={cn(
                "relative flex-shrink-0 flex flex-col items-center gap-1.5",
                isLocked && "opacity-60 cursor-not-allowed"
              )}
            >
              {/* Preview thumbnail */}
              <div
                className={cn(
                  "w-16 h-16 rounded-xl overflow-hidden border-2 transition-all",
                  isSelected
                    ? "border-primary shadow-glow"
                    : "border-border hover:border-primary/50"
                )}
              >
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt={filter.name}
                    className="w-full h-full object-cover"
                    style={{ filter: filter.cssFilter }}
                  />
                ) : (
                  <div
                    className="w-full h-full bg-gradient-to-br from-primary/30 to-accent/30"
                    style={{ filter: filter.cssFilter }}
                  />
                )}

                {/* Lock overlay */}
                {isLocked && (
                  <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Filter name */}
              <span className={cn(
                "text-[10px] font-medium",
                isSelected ? "text-primary" : "text-muted-foreground"
              )}>
                {filter.name}
              </span>

              {/* Selected dot */}
              {isSelected && (
                <motion.div
                  layoutId="filter-indicator"
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default FilterSelector;
