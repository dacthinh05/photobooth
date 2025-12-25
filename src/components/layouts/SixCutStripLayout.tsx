import { motion } from 'framer-motion';
import type { PhotoData } from './types';
import { useLanguageStore } from '@/lib/language';

interface Props {
    photos: PhotoData[];
    caption: string;
    isRevealed?: boolean;
}

// 6-Cut vertical strip layout - extended version of Korean strip
const SixCutStripLayout = ({ photos, caption, isRevealed = true }: Props) => {
    const displayPhotos = photos.slice(0, 6);
    const { language } = useLanguageStore();

    const today = language === 'vi'
        ? new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
        : new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, '');

    return (
        <div className="w-full max-w-[200px] mx-auto">
            {/* White photobooth container */}
            <div
                className="bg-white p-3 pb-6"
                style={{
                    boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
                    borderRadius: '2px',
                }}
            >
                {/* Photo strip - 6 photos stacked */}
                <div className="space-y-1">
                    {displayPhotos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isRevealed ? 1 : 0 }}
                            transition={{ delay: 0.1 + index * 0.08 }}
                            className="aspect-[4/3] overflow-hidden"
                            style={{
                                background: photo.url ? undefined : photo.color,
                                borderRadius: '1px',
                            }}
                        >
                            {photo.url ? (
                                <img
                                    src={photo.url}
                                    alt={photo.label}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <span className="text-lg font-medium text-white/90">
                                        {photo.label}
                                    </span>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Caption area */}
                <div className="mt-3 text-center">
                    <p
                        className="text-[10px] tracking-wide"
                        style={{
                            color: '#888',
                            fontFamily: 'system-ui, -apple-system, sans-serif',
                        }}
                    >
                        {caption || 'SnapTogether'}
                    </p>
                    <p
                        className="text-[8px] mt-1 tracking-wider"
                        style={{ color: '#bbb' }}
                    >
                        {today}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SixCutStripLayout;
