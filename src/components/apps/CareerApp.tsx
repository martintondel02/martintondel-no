import { motion } from "framer-motion";
import { Briefcase, Calendar, ShieldX, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    company: "MTENK",
    role: "Fullstack Developer",
    period: "Current",
    desc: "Directing technical architecture and end-to-end development for a portfolio of digital assets.",
    tags: ["Fullstack", "Architecture", "Engineering"],
    status: "Active"
  },
  {
    company: "Melhus Kommune",
    role: "Project Leader",
    period: "Previous",
    desc: "Led the gaming initiative for 'Sommer i Melhus', managing technical infrastructure and event operations.",
    tags: ["Leadership", "Project Management"],
  },
  {
    company: "Nordic Networks DA",
    role: "CEO",
    period: "Previous",
    desc: "Executive leadership and strategic planning for digital growth and organizational development.",
    tags: ["Strategy", "Executive Leadership"],
    status: "Closed"
  },
  {
    company: "Digiproff",
    role: "Business Developer",
    period: "Previous",
    desc: "Drove market strategy and digital expansion, connecting technical execution with commercial targets.",
    tags: ["Business Dev", "Market Strategy"]
  }
];

export const CareerApp = () => {
  return (
    <div className="space-y-12 pb-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black tracking-tighter text-white">Professional <br /> History</h2>
        <p className="text-white/40 font-medium">A trajectory of leadership and technical execution.</p>
      </div>

      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card rounded-[2rem] p-6 space-y-4 border ${exp.status === 'Closed' ? 'border-red-500/10' : exp.status === 'Active' ? 'border-cyan-500/20' : 'border-white/5'}`}
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black tracking-tight text-white">{exp.company}</h3>
                  {exp.status && (
                    <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border ${exp.status === 'Closed' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'}`}>
                      {exp.status}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-[10px] font-bold text-white/30">
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3" />
                    {exp.role}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                </div>
              </div>
              {exp.status === 'Active' ? <CheckCircle2 className="w-5 h-5 text-cyan-500/20" /> : exp.status === 'Closed' ? <ShieldX className="w-5 h-5 text-red-500/20" /> : null}
            </div>

            <p className="text-white/50 text-xs font-medium leading-relaxed">
              {exp.desc}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {exp.tags.map(tag => (
                <span key={tag} className="text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-white/40">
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
