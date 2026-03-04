import { useState, useEffect } from "react";
import { Sun, Moon, Bell, Shield, Smartphone } from "lucide-react";
import { useAudio } from "../../hooks/useAudio";

export const SettingsApp = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { playSound } = useAudio();

  // Initialize theme from document class
  useEffect(() => {
    setIsDarkMode(document.documentElement.classList.contains("dark") || !document.documentElement.classList.contains("light"));
  }, []);

  const toggleTheme = () => {
    playSound("tap");
    if (document.documentElement.classList.contains("light")) {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      setIsDarkMode(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-2">
        <h2 className="text-4xl font-black tracking-tighter text-white dark:text-white light:text-black transition-colors">System <br /> Settings</h2>
        <p className="text-white/40 dark:text-white/40 light:text-black/40 font-medium">Configure your interface preferences.</p>
      </div>

      <div className="space-y-6">
        {/* Appearance Section */}
        <div className="space-y-3">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-white/20 dark:text-white/20 light:text-black/20 px-2">Appearance</h3>
          <div className="glass-card rounded-3xl overflow-hidden border-white/5 dark:border-white/5 light:border-black/5 transition-colors">
            <button 
              onClick={toggleTheme}
              className="w-full flex items-center justify-between p-5 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-black/5 transition-all group text-left"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-2xl bg-violet-500/10 dark:bg-violet-500/10 light:bg-violet-500/20">
                  {isDarkMode ? <Moon className="w-5 h-5 text-violet-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                </div>
                <div>
                  <p className="font-bold text-sm text-white dark:text-white light:text-black transition-colors">Interface Theme</p>
                  <p className="text-[10px] font-medium text-white/30 dark:text-white/30 light:text-black/30 uppercase tracking-widest">{isDarkMode ? "Dark Mode Active" : "Light Mode Active"}</p>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full transition-colors relative ${isDarkMode ? 'bg-cyan-500' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${isDarkMode ? 'left-7' : 'left-1'}`} />
              </div>
            </button>
          </div>
        </div>

        {/* System Info Section */}
        <div className="space-y-3">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-white/20 dark:text-white/20 light:text-black/20 px-2">System Resources</h3>
          <div className="glass-card rounded-3xl divide-y divide-white/5 dark:divide-white/5 light:divide-black/5 border-white/5 dark:border-white/5 light:border-black/5 transition-colors overflow-hidden">
            <div className="flex items-center gap-4 p-5">
              <div className="p-2.5 rounded-2xl bg-blue-500/10 dark:bg-blue-500/10 light:bg-blue-500/20">
                <Smartphone className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="font-bold text-sm text-white dark:text-white light:text-black transition-colors">MTENK OS</p>
                <p className="text-[10px] font-medium text-white/30 dark:text-white/30 light:text-black/30">Version 20.26.4-stable</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5 opacity-50 grayscale pointer-events-none">
              <div className="p-2.5 rounded-2xl bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-500/20">
                <Bell className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="font-bold text-sm text-white dark:text-white light:text-black transition-colors">Notifications</p>
                <p className="text-[10px] font-medium text-white/30 dark:text-white/30 light:text-black/30 uppercase tracking-widest text-left leading-none">Muted_Engagement_Mode</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5 opacity-50 grayscale pointer-events-none">
              <div className="p-2.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/10 light:bg-emerald-500/20">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="font-bold text-sm text-white dark:text-white light:text-black transition-colors">Security Protocol</p>
                <p className="text-[10px] font-medium text-white/30 dark:text-white/30 light:text-black/30 uppercase tracking-widest text-left leading-none">End_To_End_Encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-8">
        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/10 dark:text-white/10 light:text-black/10">MADE_WITH_PASSION_FOR_INNOVATION</p>
      </div>
    </div>
  );
};
