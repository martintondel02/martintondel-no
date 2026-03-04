import { useState, useEffect, Suspense, lazy, memo } from "react";
import { LiquidBackground } from "./components/LiquidBackground";
import { StatusBar } from "./components/MobileOS/StatusBar";
import { HomeScreen } from "./components/MobileOS/HomeScreen";
import { AppWindow } from "./components/MobileOS/AppWindow";
import { SystemManifest } from "./components/MobileOS/SystemManifest";
import { SystemStats } from "./components/MobileOS/SystemStats";
import { DevelopmentNotice } from "./components/MobileOS/DevelopmentNotice";
import { CursorTrail } from "./components/MobileOS/CursorTrail";
import { useAudio } from "./hooks/useAudio";

// Lazy load all heavy modules
const AboutApp = lazy(() => import("./components/apps/AboutApp").then(m => ({ default: m.AboutApp })));
const ProjectsApp = lazy(() => import("./components/apps/ProjectsApp").then(m => ({ default: m.ProjectsApp })));
const CareerApp = lazy(() => import("./components/apps/CareerApp").then(m => ({ default: m.CareerApp })));
const ConnectApp = lazy(() => import("./components/apps/ConnectApp").then(m => ({ default: m.ConnectApp })));
const SettingsApp = lazy(() => import("./components/apps/SettingsApp").then(m => ({ default: m.SettingsApp })));
const EducationApp = lazy(() => import("./components/apps/EducationApp").then(m => ({ default: m.EducationApp })));
const LinuxApp = lazy(() => import("./components/apps/LinuxApp").then(m => ({ default: m.LinuxApp })));
const CryptoApp = lazy(() => import("./components/apps/CryptoApp").then(m => ({ default: m.CryptoApp })));
const InstagramApp = lazy(() => import("./components/apps/InstagramApp").then(m => ({ default: m.InstagramApp })));
const TwitterApp = lazy(() => import("./components/apps/TwitterApp").then(m => ({ default: m.TwitterApp })));
const DiscordApp = lazy(() => import("./components/apps/DiscordApp").then(m => ({ default: m.DiscordApp })));
const GameApp = lazy(() => import("./components/apps/GameApp").then(m => ({ default: m.GameApp })));

const LoadingModule = () => (
  <div className="h-full flex items-center justify-center text-[10px] font-black uppercase tracking-[0.4em] text-white/20 animate-pulse">
    Loading_System_Module...
  </div>
);

function App() {
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [showNotice, setShowNotice] = useState(false);
  const { playSound } = useAudio();

  const openApp = (id: string) => {
    playSound("open");
    setActiveApp(id);
  };

  const closeApp = () => {
    playSound("close");
    setActiveApp(null);
  };

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const timer = setTimeout(() => {
      setShowNotice(true);
      playSound("notify");
    }, 1500);
    return () => clearTimeout(timer);
  }, [playSound]);

  return (
    <div className="fixed inset-0 bg-[#050506] dark:bg-[#050506] light:bg-[#F0EDE9] flex items-center justify-center overflow-hidden font-sans text-white dark:text-white light:text-black transition-colors duration-500 cursor-none selection:bg-cyan-500/30">
      <div className="grain-overlay" />
      <LiquidBackground />
      <CursorTrail />
      
      <DevelopmentNotice isOpen={showNotice} onClose={() => setShowNotice(false)} />

      <div className="relative w-full h-full max-w-[1600px] max-h-[900px] flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 gap-8 z-20">
        
        <div className="hidden xl:block w-1/4">
          <SystemManifest />
        </div>

        <div className="relative w-full h-full md:h-[min(850px,95%)] md:w-[400px] flex-shrink-0 md:rounded-[3.5rem] md:border-[10px] md:border-white/10 md:shadow-2xl overflow-hidden flex flex-col bg-transparent md:backdrop-blur-md transition-all duration-500">
          <StatusBar />
          <main className="flex-1 flex flex-col relative overflow-hidden">
            <HomeScreen onOpenApp={openApp} />

            <Suspense fallback={<LoadingModule />}>
              <AppWindow id="about" name="System Profile" isOpen={activeApp === "about"} onClose={closeApp} color="bg-gradient-to-b from-[#08080a] to-[#050506] light:from-[#fdfcfb] light:to-[#f0ede9]">
                <AboutApp />
              </AppWindow>

              <AppWindow id="projects" name="Ecosystem" isOpen={activeApp === "projects"} onClose={closeApp} color="bg-[#050506] light:bg-[#f0ede9]">
                <ProjectsApp />
              </AppWindow>

              <AppWindow id="career" name="Trajectory" isOpen={activeApp === "career"} onClose={closeApp} color="bg-[#050506] light:bg-[#f0ede9]">
                <CareerApp />
              </AppWindow>

              <AppWindow id="connect" name="Interface" isOpen={activeApp === "connect"} onClose={closeApp} color="bg-[#050506] light:bg-[#f0ede9]">
                <ConnectApp />
              </AppWindow>

              <AppWindow id="settings" name="Settings" isOpen={activeApp === "settings"} onClose={closeApp} color="bg-[#050506] light:bg-[#f0ede9]">
                <SettingsApp />
              </AppWindow>

              <AppWindow id="education" name="Academy" isOpen={activeApp === "education"} onClose={closeApp} color="bg-[#050506] light:bg-[#f0ede9]">
                <EducationApp />
              </AppWindow>

              <AppWindow id="linux" name="Linux" isOpen={activeApp === "linux"} onClose={closeApp} color="bg-[#050506]">
                <LinuxApp />
              </AppWindow>

              <AppWindow id="crypto" name="Ledger" isOpen={activeApp === "crypto"} onClose={closeApp} color="bg-[#050506]">
                <CryptoApp />
              </AppWindow>

              <AppWindow id="instagram" name="InstaUI Example" isOpen={activeApp === "instagram"} onClose={closeApp} color="bg-black">
                <InstagramApp />
              </AppWindow>

              <AppWindow id="twitter" name="TweetUI Example" isOpen={activeApp === "twitter"} onClose={closeApp} color="bg-black">
                <TwitterApp />
              </AppWindow>

              <AppWindow id="discord" name="DiscordUI Example" isOpen={activeApp === "discord"} onClose={closeApp} color="bg-[#313338]">
                <DiscordApp />
              </AppWindow>

              <AppWindow id="game" name="Orbital Defender" isOpen={activeApp === "game"} onClose={closeApp} color="bg-black">
                <GameApp />
              </AppWindow>
            </Suspense>
          </main>

          <div className="h-6 w-full flex justify-center items-center pb-2 cursor-pointer group" onClick={closeApp}>
            <div className="w-32 h-1.5 rounded-full bg-white/10 light:bg-black/10 group-hover:bg-white/20 light:group-hover:bg-black/20 transition-colors" />
          </div>
        </div>

        <div className="hidden xl:flex w-1/4 flex-col gap-12 items-end">
          <SystemStats />
        </div>
      </div>

      <div className="hidden lg:block absolute left-12 bottom-12 opacity-5 select-none pointer-events-none">
        <h1 className="text-[10vw] font-black tracking-tighter leading-none text-white dark:text-white light:text-black">MARTIN</h1>
      </div>
      
      <div className="hidden lg:block absolute right-12 top-12 opacity-5 select-none pointer-events-none">
        <h1 className="text-[10vw] font-black tracking-tighter leading-none text-white dark:text-white light:text-black">TØNDEL</h1>
      </div>
    </div>
  );
}

export default memo(App);
