import { Hash, Mic, Headphones, Settings, Plus, Compass } from "lucide-react";

export const DiscordApp = () => {
  return (
    <div className="bg-[#313338] text-white min-h-full -mx-6 -mt-8 flex flex-col pb-4 overflow-hidden relative">
      {/* Disclaimer Banner */}
      <div className="bg-[#5865F2] px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-center z-30">
        System_Interface_Clone • Professional_Representation
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Server Sidebar */}
        <div className="w-16 bg-[#1E1F22] flex flex-col items-center py-3 gap-2 flex-shrink-0">
          <div className="w-12 h-12 bg-[#5865F2] rounded-2xl flex items-center justify-center group cursor-pointer hover:rounded-xl transition-all duration-200">
            <span className="font-black text-xs">MTENK</span>
          </div>
          <div className="w-8 h-[2px] bg-[#35363C] rounded-full mx-auto" />
          <div className="w-12 h-12 bg-[#313338] rounded-[24px] flex items-center justify-center text-[#23A559] hover:bg-[#23A559] hover:text-white hover:rounded-xl transition-all duration-200 cursor-pointer">
            <Plus className="w-6 h-6" />
          </div>
          <div className="w-12 h-12 bg-[#313338] rounded-[24px] flex items-center justify-center text-[#23A559] hover:bg-[#23A559] hover:text-white hover:rounded-xl transition-all duration-200 cursor-pointer">
            <Compass className="w-6 h-6" />
          </div>
        </div>

        {/* Channel Sidebar */}
        <div className="w-60 bg-[#2B2D31] flex flex-col flex-shrink-0 hidden md:flex">
          <div className="h-12 px-4 flex items-center shadow-sm font-bold border-b border-[#1F2023]">
            MTENK Infrastructure
          </div>
          <div className="flex-1 py-4 px-2 space-y-4">
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase text-[#949BA4] px-2 mb-1">Portfolio Channels</p>
              {['welcome', 'about-me', 'tech-stack', 'projects', 'career-path'].map(ch => (
                <div key={ch} className={`flex items-center gap-1.5 px-2 py-1.5 rounded hover:bg-[#35373C] cursor-pointer group ${ch === 'about-me' ? 'bg-[#3F4147] text-white' : 'text-[#949BA4]'}`}>
                  <Hash className="w-4 h-4 text-[#80848E]" />
                  <span className={`text-sm font-medium group-hover:text-[#DBDEE1]`}>{ch}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#232428] p-2 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden relative">
              <img src="/profile.webp" className="w-full h-full object-cover" alt="" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#23A559] border-[3px] border-[#232428] rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">martintondel</p>
              <p className="text-[10px] text-[#B5BAC1] truncate">#0001</p>
            </div>
            <div className="flex gap-1">
              <Mic className="w-4 h-4 text-[#B5BAC1] hover:text-[#DBDEE1] cursor-pointer" />
              <Headphones className="w-4 h-4 text-[#B5BAC1] hover:text-[#DBDEE1] cursor-pointer" />
              <Settings className="w-4 h-4 text-[#B5BAC1] hover:text-[#DBDEE1] cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-[#313338]">
          <div className="h-12 px-4 flex items-center shadow-sm border-b border-[#1F2023] gap-2">
            <Hash className="w-5 h-5 text-[#80848E]" />
            <span className="font-bold text-sm">about-me</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img src="/profile.webp" className="w-full h-full object-cover" alt="" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#F2F3F5] hover:underline cursor-pointer">Martin Tøndel</span>
                  <span className="text-[10px] text-[#949BA4]">Today at 20:45</span>
                </div>
                <p className="text-sm text-[#DBDEE1] leading-relaxed">
                  Welcome to the MTENK Infrastructure server. I'm a <span className="text-[#00A8FC]">Fullstack Developer</span> and <span className="text-[#00A8FC]">Business Strategist</span>.
                </p>
                <div className="glass-card rounded-lg p-4 mt-2 border-l-4 border-blue-500 bg-[#2B2D31] max-w-md">
                  <h4 className="text-xs font-black uppercase text-[#B5BAC1] mb-1">Core Identity</h4>
                  <p className="text-sm">Engineering high-performance digital ecosystems where technical precision meets market strategy.</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img src="/profile.webp" className="w-full h-full object-cover" alt="" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#F2F3F5]">Martin Tøndel</span>
                  <span className="text-[10px] text-[#949BA4]">Today at 20:46</span>
                </div>
                <p className="text-sm text-[#DBDEE1]">Checkout <span className="text-[#00A8FC] cursor-pointer hover:underline">#projects</span> for more info on orgmanager.space and autodash!</p>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="bg-[#38333C] rounded-lg px-4 py-2 text-sm text-[#949BA4]">
              Message #about-me
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
