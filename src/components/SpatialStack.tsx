import { motion } from "framer-motion";
import { 
  Activity,
  GraduationCap, Truck,
  Zap, Car, Users,
  ArrowUpRight
} from "lucide-react";

const ecosystem = [
  {
    id: "orgmanager",
    title: "orgmanager.space",
    category: "SaaS Infrastructure",
    desc: "Built for complex member governance and fleet logistics within the Star Citizen ecosystem.",
    icon: <Users className="w-5 h-5" />,
    width: "md:w-3/5",
    tags: ["Logistics", "Governance"],
  },
  {
    id: "autodash",
    title: "autodash",
    category: "Community Utility",
    desc: "A traffic safety innovation crowdsourcing real-time hazard data and vehicle diagnostics.",
    icon: <Car className="w-5 h-5" />,
    width: "md:w-2/5",
    tags: ["Safety", "IoT"],
  },
  {
    id: "mtenk",
    title: "MTENK",
    category: "Innovation Hub",
    desc: "The primary vehicle for high-impact passion projects and professional engineering exploration.",
    icon: <Zap className="w-5 h-5" />,
    width: "md:w-2/5",
    tags: ["Engineering", "Incubation"],
  },
  {
    id: "bi_norway",
    title: "BI Norwegian BS",
    category: "Academic Architecture",
    desc: "Digital Communications & Marketing. Bridging human psychology with technical ecosystems.",
    icon: <GraduationCap className="w-5 h-5" />,
    width: "md:w-3/5",
    tags: ["Growth", "Market Strategy"],
  }
];

export const SpatialStack = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-64 space-y-48">
      
      {/* Dynamic Header */}
      <div className="flex flex-col gap-12 max-w-4xl">
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/5">
            <Activity className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/30">System_Capabilities</span>
        </div>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-gradient-silver leading-none">
          ENGINEERING <br /> THE FRONTIER.
        </h2>
        <p className="text-xl md:text-2xl font-light text-white/40 leading-relaxed max-w-2xl italic">
          "Architecture isn't just about building—it's about creating systems that solve real-world problems through passion and technical precision."
        </p>
      </div>

      {/* Asymmetrical Gallery */}
      <div className="flex flex-wrap gap-8">
        {ecosystem.map((node, index) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`${node.width} glass-card rounded-[3rem] p-12 flex flex-col justify-between group h-[450px] relative overflow-hidden`}
          >
            {/* Background Accent */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-white/[0.02] blur-3xl group-hover:bg-cyan-500/10 transition-colors duration-1000" />
            
            <div className="flex justify-between items-start z-10">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400">{node.category}</span>
                <h3 className="text-3xl md:text-5xl font-black tracking-tighter text-white">{node.title}</h3>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 group-hover:rotate-12 transition-transform duration-500">
                <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-white transition-colors" />
              </div>
            </div>

            <div className="space-y-6 z-10 max-w-sm">
              <p className="text-lg text-white/50 font-medium leading-relaxed">
                {node.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                {node.tags.map(tag => (
                  <span key={tag} className="text-[9px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-white/30 group-hover:text-white/60 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Infrastructure Note */}
      <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-12 gap-8 opacity-20 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-4">
          <Truck className="w-8 h-8" />
          <div className="space-y-1 text-left">
            <h4 className="text-sm font-black uppercase tracking-widest">Logistic Core</h4>
            <p className="text-xs font-medium">Equipped for precision operations (B-D1E Licenses)</p>
          </div>
        </div>
        <div className="flex gap-12 font-black text-[10px] uppercase tracking-[0.4em]">
          <span>Fullstack High-Code</span>
          <span className="text-cyan-400">|</span>
          <span>Scalable Low-Code</span>
          <span className="text-cyan-400">|</span>
          <span>Strategic Dev</span>
        </div>
      </div>
    </section>
  );
};
