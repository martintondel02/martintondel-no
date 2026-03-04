import { Wallet, TrendingUp, ShieldAlert, Zap, Coins, ArrowUpRight } from "lucide-react";

const assets = [
  {
    name: "Bitcoin (BTC)",
    role: "The Digital Gold",
    desc: "The ultimate store of value. Decentralized, finite, and immutable. The foundation of sovereign finance.",
    color: "text-orange-500",
    icon: <Coins className="w-5 h-5 text-orange-500" />
  },
  {
    name: "Solana (SOL)",
    role: "High-Performance Layer 1",
    desc: "Engineered for speed and scalability. Decentralized infrastructure capable of supporting global-scale ecosystems.",
    color: "text-cyan-400",
    icon: <Zap className="w-5 h-5 text-cyan-400" />
  }
];

export const CryptoApp = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Wallet className="w-6 h-6 text-cyan-400" />
          <h2 className="text-3xl font-black tracking-tighter text-white uppercase">Decentralized_Vault</h2>
        </div>
        <p className="text-white/40 text-xs font-bold leading-relaxed uppercase tracking-widest">
          Sovereign ownership through cryptographic truth.
        </p>
      </div>

      {/* Why Crypto? */}
      <div className="glass-card rounded-[2rem] p-8 border-cyan-500/10 bg-cyan-500/[0.02] space-y-6">
        <h3 className="text-lg font-black text-cyan-400 uppercase tracking-tighter flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          The Power of Decentralization
        </h3>
        <ul className="space-y-4">
          <li className="flex gap-4 items-start">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
            <p className="text-sm text-white/70"><span className="text-white font-bold">Self-Sovereignty:</span> You are your own bank. No middleman can freeze your assets or dictate your transactions.</p>
          </li>
          <li className="flex gap-4 items-start">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
            <p className="text-sm text-white/70"><span className="text-white font-bold">Transparency:</span> Public ledgers provide a level of accountability that traditional systems cannot match.</p>
          </li>
        </ul>
      </div>

      {/* Asset Focus */}
      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-2 flex items-center gap-2">
          Strategic_Assets
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {assets.map(asset => (
            <div key={asset.name} className="glass-card rounded-2xl p-6 border-white/5 space-y-3 group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-all">
                    {asset.icon}
                  </div>
                  <div>
                    <h4 className={`font-black text-lg ${asset.color}`}>{asset.name}</h4>
                    <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{asset.role}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
              </div>
              <p className="text-xs text-white/50 leading-relaxed font-medium">
                {asset.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CBDC Warning */}
      <div className="glass-card rounded-[2rem] p-8 border-red-500/20 bg-red-500/[0.03] space-y-4">
        <div className="flex items-center gap-3 text-red-500">
          <ShieldAlert className="w-6 h-6 animate-pulse" />
          <h3 className="text-lg font-black uppercase tracking-tighter">System Alert: CBDCs</h3>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-white/70 leading-relaxed">
            Central Bank Digital Currencies (CBDCs) represent the ultimate tool for financial surveillance and social control. Unlike decentralized crypto, CBDCs are:
          </p>
          <ul className="grid grid-cols-1 gap-3">
            {["Programmable (Expire/Restricted)", "Full Transaction Visibility", "Easily Censored/Frozen"].map(warn => (
              <li key={warn} className="flex items-center gap-3 text-[11px] font-bold text-red-400/80">
                <div className="w-1 h-1 rounded-full bg-red-500" />
                {warn}
              </li>
            ))}
          </ul>
          <p className="text-[10px] font-black uppercase text-red-500/40 text-center pt-2 italic">
            Protect your freedom. Opt-out of the centralized trap.
          </p>
        </div>
      </div>
    </div>
  );
};
