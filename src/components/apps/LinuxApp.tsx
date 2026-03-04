import { Terminal, Shield, Cpu, Zap, Box, HardDrive, Gamepad2 } from "lucide-react";

const distros = [
  {
    name: "Fedora Workstation",
    flavor: "GNOME / KDE Plasma",
    useCase: "Primary Workstation",
    desc: "Bleeding edge features with rock-solid stability. The perfect balance for development and daily productivity.",
    color: "text-blue-400"
  },
  {
    name: "Ubuntu Server LTS",
    flavor: "Headless",
    useCase: "Infrastructure",
    desc: "The industry standard for reliable, long-term support server deployments.",
    color: "text-orange-500"
  },
  {
    name: "Debian",
    flavor: "Stable",
    useCase: "Core Server Nodes",
    desc: "Universal OS. When absolute stability and minimalism are required for mission-critical nodes.",
    color: "text-red-500"
  }
];

export const LinuxApp = () => {
  return (
    <div className="space-y-12 pb-12 font-mono">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Terminal className="w-6 h-6 text-emerald-400" />
          <h2 className="text-3xl font-black tracking-tighter text-white uppercase">Kernel_Access</h2>
        </div>
        <p className="text-white/40 text-xs font-bold leading-relaxed uppercase tracking-widest">
          Exploring the superiority of open-source architectures.
        </p>
      </div>

      {/* Why Linux? */}
      <div className="glass-card rounded-[2rem] p-8 border-emerald-500/10 bg-emerald-500/[0.02] space-y-6">
        <h3 className="text-lg font-black text-emerald-400 uppercase tracking-tighter flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Why Linux &gt; Windows
        </h3>
        <ul className="space-y-4">
          <li className="flex gap-4 items-start">
            <Zap className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
            <p className="text-sm text-white/70"><span className="text-white font-bold underline decoration-emerald-500/50">Performance:</span> Zero bloat. System resources are dedicated to your work, not telemetry or forced updates.</p>
          </li>
          <li className="flex gap-4 items-start">
            <Cpu className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
            <p className="text-sm text-white/70"><span className="text-white font-bold underline decoration-emerald-500/50">Freedom:</span> Complete control over the environment. From the kernel to the DE, you own the system.</p>
          </li>
          <li className="flex gap-4 items-start">
            <Box className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
            <p className="text-sm text-white/70"><span className="text-white font-bold underline decoration-emerald-500/50">Security:</span> Granular permission models and rapid community-driven patching.</p>
          </li>
        </ul>
      </div>

      {/* Gaming on Linux */}
      <div className="glass-card rounded-[2rem] p-8 border-cyan-500/10 bg-cyan-500/[0.02] space-y-6">
        <h3 className="text-lg font-black text-cyan-400 uppercase tracking-tighter flex items-center gap-2">
          <Gamepad2 className="w-5 h-5" />
          Gaming_Performance
        </h3>
        <div className="space-y-4">
          <p className="text-sm text-white/70 leading-relaxed text-left">
            The narrative that "Linux isn't for gaming" is obsolete. In my personal testing, I achieve <span className="text-white font-bold underline decoration-cyan-500/50">superior performance</span> and stability on Linux across a demanding library:
          </p>
          <div className="flex flex-wrap gap-2">
            {["Star Citizen", "Minecraft", "Hytale", "RoadCraft", "MudRunner"].map(game => (
              <span key={game} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-cyan-400/80">
                {game}
              </span>
            ))}
          </div>
          <p className="text-xs text-white/40 italic font-medium text-left">
            Reduced kernel overhead and optimized drivers result in higher FPS and smoother frame timings compared to Windows environments.
          </p>
        </div>
      </div>

      {/* Distro Stack */}
      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-2 flex items-center gap-2">
          <HardDrive className="w-3 h-3" />
          Distribution_Stack
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {distros.map(distro => (
            <div key={distro.name} className="glass-card rounded-2xl p-6 border-white/5 space-y-3 group">
              <div className="flex justify-between items-start">
                <div className="text-left">
                  <h4 className={`font-black text-lg ${distro.color}`}>{distro.name}</h4>
                  <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{distro.flavor}</p>
                </div>
                <span className="text-[9px] font-black px-2 py-1 rounded bg-white/5 border border-white/10 uppercase tracking-tighter text-white/40">
                  {distro.useCase}
                </span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed font-medium text-left">
                {distro.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-black border border-white/5 font-mono text-[10px] text-emerald-500/50">
        <p>$ sudo rm -rf /windows/system32</p>
        <p className="animate-pulse">Operation successful. Freedom initialized...</p>
      </div>
    </div>
  );
};
