import { useLanguageStore } from "@/lib/language";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

export const LanguageToggle = () => {
    const { language, setLanguage } = useLanguageStore();

    return (
        <div className="flex items-center gap-1 bg-white/50 backdrop-blur-sm p-1 rounded-full border border-[#FFB7C5]/30">
            <Button
                variant="ghost"
                size="sm"
                className={`h-8 px-3 rounded-full text-[10px] font-black tracking-widest transition-all ${language === 'vi'
                        ? 'bg-[#FFB7C5] text-white shadow-sm'
                        : 'text-[#FF758F] hover:bg-[#FFB7C5]/10'
                    }`}
                onClick={() => setLanguage('vi')}
            >
                TIẾNG VIỆT
            </Button>
            <Button
                variant="ghost"
                size="sm"
                className={`h-8 px-3 rounded-full text-[10px] font-black tracking-widest transition-all ${language === 'en'
                        ? 'bg-[#FFB7C5] text-white shadow-sm'
                        : 'text-[#FF758F] hover:bg-[#FFB7C5]/10'
                    }`}
                onClick={() => setLanguage('en')}
            >
                ENGLISH
            </Button>
        </div>
    );
};
