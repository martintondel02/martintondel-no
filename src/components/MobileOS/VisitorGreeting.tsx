import { motion } from "framer-motion";
import { Hand } from "lucide-react";

export const VisitorGreeting = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7 }}
      className="flex flex-col gap-6 max-w-xs text-right items-end"
    >
      <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/5 animate-bounce">
        <Hand className="w-6 h-6 text-amber-400" />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-3xl font-black tracking-tighter text-white leading-tight">
          Hey, thanks for <br /> visiting my <br /> portfolio site.
        </h3>
        <p className="text-sm text-white/40 font-medium leading-relaxed">
          I'm glad you're here. Feel free to explore the interface to learn more about my work, trajectory, and passion for engineering high-performance ecosystems.
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-white/5 w-full justify-end">
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black uppercase tracking-widest text-white/20 text-right leading-none">Status</span>
          <span className="text-[11px] font-bold text-emerald-500 uppercase tracking-tighter">Active_Engagement</span>
        </div>
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      </div>
    </motion.div>
  );
};
