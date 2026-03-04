import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, MessageSquare } from "lucide-react";

const messages = [
  "Welcome back, Martin. MTENK systems are operational.",
  "Project Highlight: orgmanager.space — Enhancing Star Citizen org governance.",
  "Project Highlight: autodash — Crowdsourcing road safety and gas metrics.",
  "MTENK Node: All personal, hobby, and passion projects centralized.",
  "Academic Status: Digital Communications & Marketing @ BI Norwegian BS.",
  "System Status: Low-code / Fullstack hybrid mode active."
];

export const CopilotUI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMsgIndex, setCurrentMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMsgIndex((prev) => (prev + 1) % messages.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-80 p-6 rounded-[2rem] backdrop-blur-2xl border border-white/60 bg-white/30 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-cyan-600 animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[#1A1A1B]">AI Co-pilot</span>
              <button onClick={() => setIsOpen(false)} className="ml-auto text-[#1A1A1B]/50 hover:text-[#1A1A1B]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <motion.p
              key={currentMsgIndex}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm font-medium leading-relaxed text-[#1A1A1B]"
            >
              {messages[currentMsgIndex]}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 bg-[#1A1A1B] text-white rounded-full shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] hover:bg-gray-800 transition-colors"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>
    </div>
  );
};
