import { motion } from "framer-motion";
import { Briefcase, Calendar, ExternalLink } from "lucide-react";

const experiences = [
  {
    company: "Nordic Networks DA",
    role: "CEO",
    period: "Previous",
    status: "Closed",
    desc: "Executive leadership and strategic growth. Directed high-level digital transformation workflows and organizational strategy.",
    tags: ["Leadership", "Strategy", "Operations"],
    color: "border-red-500/20 bg-red-500/5"
  },
  {
    company: "Melhus Kommune",
    role: "Project Leader",
    period: "Sommer i Melhus",
    desc: "Directed the gaming event for 'Sommer i Melhus'. Managed technical infrastructure, community engagement, and event logistics for the municipality.",
    tags: ["Project Management", "Event Tech", "Leadership"],
    color: "border-cyan-500/20 bg-cyan-500/5"
  },
  {
    company: "MTENK",
    role: "Fullstack Developer",
    period: "Current",
    desc: "End-to-end web architecture and development for a diverse portfolio of B2B and B2C projects.",
    tags: ["React", "TypeScript", "Node.js", "Low-code"],
    color: "border-cyan-500/20 bg-cyan-500/5"
  },
  {
    company: "Digiproff",
    role: "Business Developer",
    period: "Previous",
    desc: "Scaling digital presence and market strategy. Bridged the gap between technical execution and market demand.",
    tags: ["Market Strategy", "Growth", "B2B"],
    color: "border-white/10 bg-white/5"
  },
  {
    company: "Forsvaret / Hob Gods",
    role: "Specialized Driver",
    period: "Logistics",
    desc: "Specialized logistics and heavy transport operations requiring high responsibility and technical skill.",
    tags: ["Logistics", "Heavy Transport", "Ops"],
    color: "border-white/10 bg-white/5"
  },
  {
    company: "Jordbærpikene",
    role: "Barista",
    period: "Operations",
    desc: "Customer experience and fast-paced operational management.",
    tags: ["Customer CX", "Efficiency"],
    color: "border-white/10 bg-white/5"
  }
];

export const WorkExperience = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32 space-y-16">
      <div className="space-y-4">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">Professional <br /> Trajectory</h2>
        <p className="text-gray-400 max-w-xl font-medium">A history of leadership, technical execution, and operational logistics.</p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card rounded-3xl p-8 border ${exp.color} relative overflow-hidden group`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-black tracking-tight text-white">{exp.company}</h3>
                  {exp.status && (
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                      {exp.status}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm font-bold text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />
                    {exp.role}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>
              </div>

              <div className="max-w-md">
                <p className="text-gray-400 text-sm leading-relaxed font-medium">
                  {exp.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-20 transition-opacity">
              <ExternalLink className="w-12 h-12 text-white" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
