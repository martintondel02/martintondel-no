import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ClickCircle {
  id: number;
  x: number;
  y: number;
}

export const CursorTrail = () => {
  const [clicks, setClicks] = useState<ClickCircle[]>([]);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update the dot immediately for zero latency feel
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
    };

    const handleClick = (e: MouseEvent) => {
      const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
      setClicks((prev) => [...prev, newClick].slice(-5)); // Limit concurrent ripples
      setTimeout(() => {
        setClicks((prev) => prev.filter((c) => c.id !== newClick.id));
      }, 800);
    };

    const animate = () => {
      // Smoothly interpolate the ring position (lerp)
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 12}px, ${ringY - 12}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    const animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Main Cursor Dot - Pure CSS for speed */}
      <div
        ref={dotRef}
        className="fixed w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)] hidden md:block will-change-transform"
        style={{ left: 0, top: 0 }}
      />

      {/* Lagging Outer Ring - Lerp animated */}
      <div
        ref={ringRef}
        className="fixed w-6 h-6 border border-cyan-400/40 rounded-full hidden md:block will-change-transform"
        style={{ left: 0, top: 0 }}
      />

      {/* Click Ripples - Keep Framer Motion for complex exit */}
      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 0, scale: 2.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute w-10 h-10 border border-cyan-400/60 rounded-full"
            style={{ left: click.x - 20, top: click.y - 20 }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
