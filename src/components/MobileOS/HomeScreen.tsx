import { AppIcon } from "./AppIcon";
import { User, Layers, Briefcase, MessageSquare, Truck, Zap, Settings, Instagram, Twitter, Target, GraduationCap, Wallet } from "lucide-react";
import { useAudio } from "../../hooks/useAudio";

interface HomeScreenProps {
  onOpenApp: (id: string) => void;
}

export const HomeScreen = ({ onOpenApp }: HomeScreenProps) => {
  const { playSound } = useAudio();

  const handleAppClick = (id: string) => {
    playSound("tap");
    onOpenApp(id);
  };

  return (
    <div className="flex-1 flex flex-col justify-between pt-12 pb-32">
      <div className="grid grid-cols-4 gap-x-4 gap-y-10 px-6">
        <AppIcon 
          name="Profile" 
          icon={<User className="w-8 h-8" />} 
          onClick={() => handleAppClick("about")}
          color="bg-gradient-to-br from-cyan-400/80 to-blue-500/80"
        />
        <AppIcon 
          name="Ecosystem" 
          icon={<Layers className="w-8 h-8" />} 
          onClick={() => handleAppClick("projects")}
          color="bg-gradient-to-br from-violet-500/80 to-fuchsia-500/80"
        />
        <AppIcon 
          name="Trajectory" 
          icon={<Briefcase className="w-8 h-8" />} 
          onClick={() => handleAppClick("career")}
          color="bg-gradient-to-br from-amber-500/80 to-orange-600/80"
        />
        <AppIcon 
          name="InstaUI" 
          icon={<Instagram className="w-8 h-8" />} 
          onClick={() => handleAppClick("instagram")}
          color="bg-gradient-to-br from-pink-500/80 to-orange-500/80"
        />
        <AppIcon 
          name="TweetUI" 
          icon={<Twitter className="w-8 h-8" />} 
          onClick={() => handleAppClick("twitter")}
          color="bg-black/80"
        />
        <AppIcon 
          name="DiscordUI" 
          icon={<MessageSquare className="w-8 h-8" />} 
          onClick={() => handleAppClick("discord")}
          color="bg-[#5865F2]/80"
        />
        <AppIcon 
          name="Logistics" 
          icon={<Truck className="w-8 h-8" />} 
          onClick={() => handleAppClick("career")}
          color="bg-gradient-to-br from-slate-500/80 to-gray-700/80"
        />
        <AppIcon 
          name="MTENK" 
          icon={<Zap className="w-8 h-8" />} 
          onClick={() => handleAppClick("projects")}
          color="bg-gradient-to-br from-emerald-500/80 to-teal-600/80"
        />
        <AppIcon 
          name="Academy" 
          icon={<GraduationCap className="w-8 h-8" />} 
          onClick={() => handleAppClick("education")}
          color="bg-gradient-to-br from-red-500/80 to-rose-600/80"
        />
        <AppIcon 
          name="Linux" 
          icon={<img src="/tux.webp" alt="Tux" className="w-10 h-10 object-contain" />} 
          onClick={() => handleAppClick("linux")}
          color="bg-white/10 border border-white/5"
        />
        <AppIcon 
          name="Ledger" 
          icon={<Wallet className="w-8 h-8" />} 
          onClick={() => handleAppClick("crypto")}
          color="bg-gradient-to-br from-orange-500/80 to-yellow-600/80"
        />
        <AppIcon 
          name="Settings" 
          icon={<Settings className="w-8 h-8" />} 
          onClick={() => handleAppClick("settings")}
          color="bg-gradient-to-br from-gray-400/80 to-gray-600/80"
        />
        <AppIcon 
          name="Defender" 
          icon={<Target className="w-8 h-8" />} 
          onClick={() => handleAppClick("game")}
          color="bg-gradient-to-br from-red-600/80 to-purple-900/80"
        />
      </div>

      {/* Dock */}
      <div className="px-4 absolute bottom-8 left-0 right-0">
        <div className="glass-card rounded-[2.5rem] p-4 flex justify-between items-center bg-white/10 border-white/20">
          <AppIcon 
            name="" 
            icon={<User className="w-7 h-7" />} 
            onClick={() => handleAppClick("about")}
            color="bg-white/10"
          />
          <AppIcon 
            name="" 
            icon={<Layers className="w-7 h-7" />} 
            onClick={() => handleAppClick("projects")}
            color="bg-white/10"
          />
          <AppIcon 
            name="" 
            icon={<Briefcase className="w-7 h-7" />} 
            onClick={() => handleAppClick("career")}
            color="bg-white/10"
          />
          <AppIcon 
            name="" 
            icon={<MessageSquare className="w-7 h-7" />} 
            onClick={() => handleAppClick("connect")}
            color="bg-white/10"
          />
        </div>
      </div>
    </div>
  );
};
