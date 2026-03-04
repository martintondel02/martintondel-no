import { motion } from "framer-motion";

interface AppIconProps {
  id?: string;
  name: string;
  icon: React.ReactNode;
  onClick: () => void;
  color?: string;
}

export const AppIcon = ({ name, icon, onClick, color = "bg-white/10" }: AppIconProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 cursor-pointer group"
    >
      <div
        className={`w-16 h-16 rounded-[1.25rem] flex items-center justify-center text-white shadow-lg backdrop-blur-md border border-white/20 group-active:brightness-75 transition-all duration-200 ${color} overflow-hidden`}
      >
        <div className="flex items-center justify-center">
          {icon}
        </div>
      </div>
      <span className="text-[11px] font-bold text-white/90 tracking-tight text-center drop-shadow-md">
        {name}
      </span>
    </motion.div>
  );
};
