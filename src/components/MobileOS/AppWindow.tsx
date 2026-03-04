import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface AppWindowProps {
  id: string;
  name: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  color?: string;
}

export const AppWindow = ({ id, name, isOpen, onClose, children, color = "bg-[#050506]" }: AppWindowProps) => {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key={id}
          initial={{ opacity: 0, scale: 0.9, borderRadius: "2rem" }}
          animate={{ opacity: 1, scale: 1, borderRadius: "0rem" }}
          exit={{ opacity: 0, scale: 0.9, borderRadius: "2rem" }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 35,
            mass: 1
          }}
          className={`fixed inset-0 z-[100] flex flex-col overflow-hidden ${color} origin-center will-change-transform`}
        >
          {/* App Header */}
          <div className="flex justify-between items-center px-6 pt-12 pb-6 backdrop-blur-xl border-b border-white/5 relative z-10">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-black tracking-tighter text-white dark:text-white light:text-black">{name}</h2>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* App Content */}
          <div className="flex-1 overflow-y-auto px-6 py-8 relative overscroll-contain">
            {children}
          </div>

          {/* Home Bar */}
          <div 
            className="h-12 w-full flex justify-center items-center cursor-pointer group pb-4 z-20"
            onClick={onClose}
          >
            <div className="w-32 h-1.5 rounded-full bg-white/20 dark:bg-white/20 light:bg-black/20 group-hover:bg-white/40 dark:group-hover:bg-white/40 light:group-hover:bg-black/40 transition-colors" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
