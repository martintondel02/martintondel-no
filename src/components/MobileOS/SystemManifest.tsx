import { motion } from "framer-motion";
import { Info, Smartphone } from "lucide-react";

export const SystemManifest = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      className="hidden xl:flex flex-col gap-8 max-w-xs absolute left-12 top-1/2 -translate-y-1/2 z-10"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-cyan-400">
          <Info className="w-5 h-5" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">System_Manifest</span>
        </div>
        <h3 className="text-2xl font-black tracking-tighter text-white">Why the Mobile UI?</h3>
        <p className="text-sm text-white/40 font-medium leading-relaxed">
          In 2026, the web is a <span className="text-white">Living System</span>. This portfolio is designed as a Mobile OS to prioritize "one-hand" ergonomic efficiency and fluid, app-based modularity.
        </p>
      </div>

      <div className="glass-card rounded-[2rem] p-6 space-y-6 bg-white/[0.02]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Smartphone className="w-4 h-4 text-white/60" />
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/80">Navigation</h4>
          </div>
          <ul className="space-y-3 text-[11px] font-medium text-white/40">
            <li className="flex items-start gap-2">
              <div className="w-1 h-1 rounded-full bg-cyan-500 mt-1.5" />
              Initialize applications via tactile icons.
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1 h-1 rounded-full bg-cyan-500 mt-1.5" />
              Global home bar for instant navigation.
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1 h-1 rounded-full bg-cyan-500 mt-1.5" />
              Responsive edge-to-edge architecture.
            </li>
          </ul>
        </div>
      </div>

      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 italic">
        Made with passion for innovation and technology
      </p>
    </motion.div>
  );
};
