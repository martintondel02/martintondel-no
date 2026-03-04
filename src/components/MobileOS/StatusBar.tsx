import { useState, useEffect } from "react";
import { Signal, Wifi, Battery } from "lucide-react";

export const StatusBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center px-6 py-3 w-full text-white/90 select-none z-50">
      <div className="text-sm font-bold tracking-tight">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
      <div className="flex items-center gap-2">
        <Signal className="w-3.5 h-3.5" />
        <Wifi className="w-3.5 h-3.5" />
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-black">98%</span>
          <Battery className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
