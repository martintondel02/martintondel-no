import { motion } from "framer-motion";
import { Users, Car, Zap, ArrowUpRight, Activity } from "lucide-react";

const projects = [
  {
    id: "orgmanager",
    title: "orgmanager.space",
    category: "SaaS Solution",
    desc: "A management suite designed for Star Citizen organizations. Handles member governance and fleet logistics with high-performance protocols.",
    icon: <Users className="w-5 h-5 text-cyan-400" />,
    link: "https://orgmanager.space",
    tags: ["Logistics", "Management", "Governance"]
  },
  {
    id: "autodash",
    title: "autodash",
    category: "Community Tool",
    desc: "A traffic safety and vehicle management platform. Focuses on real-time hazard reporting and maintenance tracking for a safer driving experience.",
    icon: <Car className="w-5 h-5 text-violet-400" />,
    tags: ["Safety", "Offline", "Self-Dev"]
  },
  {
    id: "askit",
    title: "AskIt",
    category: "EdTech Solution",
    desc: "A classroom Q&A and response system designed to lower the threshold for student participation through anonymity and real-time interaction.",
    icon: <Users className="w-5 h-5 text-amber-400" />,
    link: "https://ask-it.no",
    tags: ["Education", "Offline", "School Project"]
  },
  {
    id: "mtenk",
    title: "MTENK Portfolio",
    category: "Professional Branding",
    desc: "The primary hub for personal and professional development projects. Housing innovative SaaS solutions and engineering passion projects.",
    icon: <Zap className="w-5 h-5 text-emerald-400" />,
    tags: ["Development", "SaaS", "Innovation"]
  }
];

export const ProjectsApp = () => {
  return (
    <div className="space-y-12 pb-12">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <Activity className="w-3 h-3 text-cyan-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Active Projects</span>
        </div>
        <h2 className="text-4xl font-black tracking-tighter text-white">Project <br /> Portfolio</h2>
      </div>

      <div className="space-y-4">
        {projects.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-card rounded-[2.5rem] p-6 space-y-4 group relative overflow-hidden"
          >
            <div className="flex justify-between items-start relative z-10">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-cyan-500/10 transition-colors duration-500">
                {p.icon}
              </div>
              {p.link && (
                <a href={p.link} target="_blank" className="p-2 rounded-full bg-white/5 border border-white/5 opacity-40 group-hover:opacity-100 transition-all">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </a>
              )}
            </div>
            
            <div className="space-y-2 relative z-10">
              <span className="text-[9px] font-black uppercase tracking-widest text-cyan-500 opacity-60">
                {p.category}
              </span>
              <h3 className="text-xl font-black tracking-tight text-white">{p.title}</h3>
              <p className="text-white/50 text-xs font-medium leading-relaxed">
                {p.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 relative z-10">
              {p.tags.map(tag => (
                <span key={tag} className="text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-500 group-hover:text-gray-300 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
