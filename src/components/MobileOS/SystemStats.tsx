import { motion, animate } from "framer-motion";
import { useEffect, useState } from "react";
import { Code2, Cpu, Zap, BarChart3 } from "lucide-react";

const Counter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
      ease: "easeOut"
    });
    return () => controls.stop();
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
};

export const SystemStats = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8 }}
      className="flex flex-col gap-8 max-w-xs text-right items-end"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-violet-400 justify-end transition-colors">
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Runtime_Metrics</span>
          <BarChart3 className="w-5 h-5" />
        </div>
        <h3 className="text-2xl font-black tracking-tighter text-white dark:text-white light:text-black transition-colors">General info about this website</h3>
      </div>

      <div className="glass-card rounded-[2.5rem] p-8 space-y-8 min-w-[280px]">
        {/* Code Stats */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 justify-end text-white/40 dark:text-white/40 light:text-black/40 text-[10px] font-bold uppercase tracking-widest transition-colors">
            Lines of Code Deployed
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <div className="text-4xl font-black text-white dark:text-white light:text-black tracking-tighter transition-colors">
            <Counter value={2760} />
            <span className="text-cyan-500 text-xl">+</span>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="space-y-4 pt-4 border-t border-white/5 dark:border-white/5 light:border-black/5 transition-colors">
          <div className="flex items-center gap-2 justify-end text-white/40 dark:text-white/40 light:text-black/40 text-[10px] font-bold uppercase tracking-widest transition-colors">
            Core Tech Stack
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-wrap gap-2 justify-end">
            {["React 19", "Bun", "TypeScript", "Three.js", "Tailwind 4", "Framer Motion", "Docker", "Node.js"].map((tech, i) => (
              <motion.span 
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.05 }}
                className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[9px] font-black uppercase tracking-tighter text-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Real-time "Fun" Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 dark:border-white/5 light:border-black/5 transition-colors">
          <div className="text-right">
            <p className="text-[9px] font-bold text-white/20 dark:text-white/20 light:text-black/20 uppercase tracking-widest transition-colors">Uptime</p>
            <p className="text-lg font-black text-emerald-500">99.99%</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-bold text-white/20 dark:text-white/20 light:text-black/20 uppercase tracking-widest transition-colors">Coffee/Loc</p>
            <p className="text-lg font-black text-amber-500">0.82</p>
          </div>
        </div>

        <div className="pt-4 flex items-center gap-3 justify-end opacity-40">
          <Zap className="w-4 h-4 text-cyan-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white dark:text-white light:text-black">High_Efficiency_Mode</span>
        </div>
      </div>
    </motion.div>
  );
};
