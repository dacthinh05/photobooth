import { motion } from 'framer-motion';
import type { PhotoData } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
    photos: PhotoData[];
    caption: string;
    isRevealed?: boolean;
}

// Single large portrait photo layout
const SinglePortraitLayout = ({ photos, caption, isRevealed = true }: Props) => {
    const photo = photos[0];
    const { language } = useLanguageStore();

    const today = language === 'vi'
        ? new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
        : new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, '');

    return (
        <div className="w-full max-w-[280px] mx-auto">
            {/* White photobooth container */}
            <div
                className="bg-white p-4 pb-6"
                style={{
                    boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
                    borderRadius: '2px',
                }}
            >
                {/* Single large photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{
                        opacity: isRevealed ? 1 : 0,
                        scale: isRevealed ? 1 : 0.95
                    }}
                    transition={{ duration: 0.3 }}
                    className="aspect-[3/4] overflow-hidden"
                    style={{
                        background: photo?.url ? undefined : photo?.color || '#f0f0f0',
                        borderRadius: '2px',
                    }}
                >
                    {photo?.url ? (
                        <img
                            src={photo.url}
                            alt={photo.label}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <span className="text-3xl font-medium text-white/90">
                                {photo?.label || '📸'}
                            </span>
                        </div>
                    )}
                </motion.div>

                {/* Caption area */}
                <div className="mt-4 text-center">
                    <p
                        className="text-[12px] tracking-wide font-medium"
                        style={{
                            color: '#666',
                            fontFamily: 'system-ui, -apple-system, sans-serif',
                        }}
                    >
                        {caption || 'SnapTogether'}
                    </p>
                    <p
                        className="text-[10px] mt-1 tracking-wider"
                        style={{ color: '#bbb' }}
                    >
                        {today}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SinglePortraitLayout;
