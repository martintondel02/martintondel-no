import { motion } from "framer-motion";
import { GraduationCap, Film, Camera, Gamepad2, BookOpen, Award } from "lucide-react";

const education = [
  {
    institution: "BI Norwegian Business School",
    degree: "Bachelor in Digital Communication & Marketing",
    period: "Current",
    desc: "Focusing on the intersection of digital strategy, consumer psychology, and market architecture.",
    icon: <BookOpen className="w-5 h-5 text-amber-400" />,
    tags: ["Strategy", "Marketing", "Digital Comms"],
    color: "border-amber-500/20 bg-amber-500/5"
  },
  {
    institution: "Tiller High School",
    degree: "Media and Communication",
    period: "Previous",
    desc: "Foundation in digital media production with specialized focus on visual storytelling and competitive gaming.",
    icon: <Award className="w-5 h-5 text-cyan-400" />,
    addons: [
      { name: "Esports", icon: <Gamepad2 className="w-3.5 h-3.5" /> },
      { name: "Filmmaking", icon: <Film className="w-3.5 h-3.5" /> },
      { name: "Photography", icon: <Camera className="w-3.5 h-3.5" /> }
    ],
    tags: ["Media", "Production", "Visuals"],
    color: "border-cyan-500/20 bg-cyan-500/5"
  }
];

export const EducationApp = () => {
  return (
    <div className="space-y-12 pb-12">
      <div className="space-y-4 text-center px-4">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <GraduationCap className="w-4 h-4 text-amber-400" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Academic_History</span>
        </div>
        <h2 className="text-4xl font-black tracking-tighter text-white">Education <br /> Pathway</h2>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card rounded-[2.5rem] p-8 border ${edu.color} space-y-6`}
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {edu.icon}
                  <h3 className="text-xl font-black tracking-tight text-white">{edu.institution}</h3>
                </div>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest leading-none mt-1">{edu.period}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-bold text-white/90 leading-snug">{edu.degree}</h4>
              <p className="text-white/50 text-sm leading-relaxed font-medium">{edu.desc}</p>
            </div>

            {edu.addons && (
              <div className="pt-4 border-t border-white/5 space-y-3">
                <p className="text-[9px] font-black uppercase tracking-widest text-white/20">Specialized Add-ons</p>
                <div className="flex flex-wrap gap-3">
                  {edu.addons.map(addon => (
                    <div key={addon.name} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-white/40">{addon.icon}</span>
                      <span className="text-[10px] font-bold text-white/60">{addon.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-2">
              {edu.tags.map(tag => (
                <span key={tag} className="text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-white/30">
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
