import { motion, AnimatePresence } from "framer-motion";
import { Hammer, X } from "lucide-react";
import { useAudio } from "../../hooks/useAudio";

interface DevelopmentNoticeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DevelopmentNotice = ({ isOpen, onClose }: DevelopmentNoticeProps) => {
  const { playSound } = useAudio();

  const handleClose = () => {
    playSound("tap");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-sm glass-card rounded-[2.5rem] p-8 space-y-6 relative border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent"
          >
            <div className="flex justify-between items-start">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <Hammer className="w-6 h-6 text-amber-500 animate-bounce" />
              </div>
              <button onClick={handleClose} className="p-2 rounded-full hover:bg-white/5 text-white/20 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black tracking-tighter text-white">System Under <br /> Construction</h3>
              <p className="text-sm text-white/50 font-medium leading-relaxed">
                This interface is currently being engineered. Some modules may be inactive or undergoing real-time optimization.
              </p>
            </div>

            <button 
              onClick={handleClose}
              className="w-full py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:shadow-2xl transition-all active:scale-95"
            >
              Acknowledge
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
