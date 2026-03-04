import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export const KineticHero = () => {
  return (
    <div className="relative h-screen w-full flex flex-col md:flex-row items-center justify-between px-12 md:px-24 py-32 overflow-hidden perspective-2000">
      
      {/* Massive Vertical Branding */}
      <div className="absolute left-10 bottom-10 hidden md:block select-none pointer-events-none opacity-[0.03]">
        <h1 className="text-[25rem] font-black leading-none -rotate-90 origin-bottom-left translate-y-full tracking-tighter text-white">
          MTENK
        </h1>
      </div>

      <div className="z-10 flex flex-col items-start gap-12 text-left max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.5em] text-cyan-400"
        >
          <div className="w-12 h-px bg-cyan-400/30" />
          SYSTEM_VERSION.20.26
        </motion.div>

        <div className="relative group">
          <motion.h1 
            initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2 }}
            className="text-7xl md:text-[11rem] font-black leading-[0.85] tracking-tighter text-gradient-silver"
          >
            MARTIN <br /> TØNDEL
          </motion.h1>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-8"
        >
          <h2 className="text-xl md:text-3xl font-light text-white/50 tracking-tight leading-relaxed max-w-xl">
            A hybrid approach to <span className="text-white font-medium italic">digital architecture</span>, merging high-performance fullstack execution with strategic business development.
          </h2>
          
          <div className="flex flex-col md:flex-row items-start gap-12 pt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-12 py-5 bg-white text-black font-black text-xs uppercase tracking-widest rounded-full overflow-hidden transition-all hover:pr-16"
            >
              <span className="relative z-10 flex items-center gap-3">
                Initialize Interaction
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </motion.button>

            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Operational Focus</p>
              <p className="text-sm font-bold text-white/60">B2B SaaS | Infrastructure | Consumer UX</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hero Metadata - Technical Overlay */}
      <div className="hidden lg:flex flex-col items-end gap-16 text-right z-10">
        <div className="space-y-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-cyan-400/50">Core Coordinates</p>
          <div className="text-5xl font-black text-white italic tracking-tighter opacity-10 leading-none">
            63.28° N <br /> 10.28° E
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="h-px w-32 bg-gradient-to-l from-white/20 to-transparent ml-auto" />
          <div className="space-y-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Current Protocol</p>
            <div className="flex flex-col gap-1 text-xs font-black tracking-widest uppercase">
              <span className="text-white/40">Fullstack Low-code</span>
              <span className="text-white/60 underline decoration-cyan-400">Business Developer</span>
              <span className="text-white/40">Innovation Specialist</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
