import { MessageSquare, Instagram, Globe, Activity } from "lucide-react";

export const ConnectApp = () => {
  return (
    <div className="space-y-12 pb-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black tracking-tighter text-white">Let's <br /> Connect</h2>
        <p className="text-white/40 font-medium leading-relaxed">
          Initialize interaction for strategic mandates or engineering engagement.
        </p>
      </div>

      <div className="space-y-4">
        <a 
          href="https://mtenk.no" 
          target="_blank" 
          className="flex items-center justify-between p-6 rounded-3xl glass-card hover:bg-white/5 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20">
              <Globe className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white">mtenk.no</h4>
              <p className="text-[10px] uppercase font-black tracking-widest text-white/30 text-left">Main Portal</p>
            </div>
          </div>
        </a>

        <a 
          href="https://instagram.com/martintondel" 
          target="_blank" 
          className="flex items-center justify-between p-6 rounded-3xl glass-card hover:bg-white/5 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 group-hover:bg-rose-500/20">
              <Instagram className="w-5 h-5 text-rose-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white">@martintondel</h4>
              <p className="text-[10px] uppercase font-black tracking-widest text-white/30 text-left">Social Interface</p>
            </div>
          </div>
        </a>

        <div className="flex items-center justify-between p-6 rounded-3xl glass-card group">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20">
              <MessageSquare className="w-5 h-5 text-blue-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white">Staxern</h4>
              <p className="text-[10px] uppercase font-black tracking-widest text-white/30 text-left">Discord Username</p>
            </div>
          </div>
        </div>

        <a 
          href="https://status.mtenk.no" 
          target="_blank" 
          className="flex items-center justify-between p-6 rounded-3xl glass-card hover:bg-white/5 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/20">
              <Activity className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white">status.mtenk.no</h4>
              <p className="text-[10px] uppercase font-black tracking-widest text-white/30 text-left">System Uptime</p>
            </div>
          </div>
        </a>
      </div>

      <div className="glass-card rounded-[2.5rem] p-8 text-center space-y-4 bg-white/[0.02]">
        <h4 className="text-sm font-black uppercase tracking-[0.3em] text-white/30">Engagement Status</h4>
        <div className="flex items-center justify-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <p className="font-bold text-sm">Available for Q4 mandates</p>
        </div>
      </div>
    </div>
  );
};
