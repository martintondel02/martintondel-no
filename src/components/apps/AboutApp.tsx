import { MapPin, GraduationCap, Zap, Cpu } from "lucide-react";

export const AboutApp = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Identity Header */}
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="relative group">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 p-0.5 shadow-2xl transition-transform duration-500">
            <div className="w-full h-full rounded-full bg-[#050506] flex items-center justify-center overflow-hidden">
              <img src="/profile.webp" alt="Martin Tøndel" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tighter text-white leading-none text-gradient-silver">Martin Tøndel</h1>
          <div className="flex flex-col items-center gap-1">
            <p className="text-cyan-400 font-bold uppercase tracking-widest text-[10px]">Fullstack Developer & Business Strategist</p>
            <p className="text-white/40 font-medium text-[10px]">B2B & B2C Digital Architecture</p>
          </div>
        </div>
      </div>

      {/* Profile Brief */}
      <div className="space-y-4 px-2">
        <p className="text-white/80 text-base leading-relaxed font-medium text-center">
          Building high-performance digital solutions by bridging the gap between technical execution and market strategy.
        </p>
      </div>

      {/* Expertise */}
      <div className="grid grid-cols-1 gap-4">
        <div className="glass-card rounded-[2rem] p-6 space-y-3 border-white/5">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Hybrid Development</h3>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            Combining the precision of custom fullstack development with the speed of low-code platforms to deliver scalable results efficiently.
          </p>
        </div>

        <div className="glass-card rounded-[2rem] p-6 space-y-3 border-white/5">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-violet-400" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Strategic Growth</h3>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            Integrating market intelligence and consumer psychology into technical architecture, backed by a background in Digital Communications & Marketing from BI Norwegian Business School.
          </p>
        </div>
      </div>

      {/* Interests & Skills */}
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white px-2">Personal Interests</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-card rounded-2xl p-4 space-y-2">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/20">Outdoor</span>
            <p className="text-xs font-bold text-white/70">Hiking & Camping</p>
          </div>
          <div className="glass-card rounded-2xl p-4 space-y-2">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/20">Gaming</span>
            <p className="text-xs font-bold text-white/70">Star Citizen & Strategy</p>
          </div>
          <div className="glass-card rounded-2xl p-4 space-y-2">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/20">Technical</span>
            <p className="text-xs font-bold text-white/70">3D Printing & SaaS Ideas</p>
          </div>
          <div className="glass-card rounded-2xl p-4 space-y-2">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/20">Logistics</span>
            <p className="text-xs font-bold text-white/70">Advanced Driving Licenses</p>
          </div>
        </div>
      </div>

      {/* Location & Academic */}
      <div className="flex items-center justify-center gap-6 py-8 border-t border-white/5 opacity-40">
        <div className="flex flex-col items-center">
          <MapPin className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-bold">MELHUS, NORWAY</span>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div className="flex flex-col items-center">
          <GraduationCap className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-bold text-center">BI NORWEGIAN BUSINESS SCHOOL</span>
        </div>
      </div>

      <div className="text-center pt-4">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/10 italic">
          Built with passion for innovation and technology
        </p>
      </div>
    </div>
  );
};
