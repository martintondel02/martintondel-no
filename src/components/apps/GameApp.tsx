import { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, Target } from "lucide-react";
import { useAudio } from "../../hooks/useAudio";

interface Particle {
  x: number;
  y: number;
  radius: number;
  color: string;
  velocity: { x: number; y: number };
  alpha: number;
}

interface Enemy {
  x: number;
  y: number;
  radius: number;
  color: string;
  velocity: { x: number; y: number };
}

interface Projectile {
  x: number;
  y: number;
  radius: number;
  color: string;
  velocity: { x: number; y: number };
}

export const GameApp = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<"start" | "playing" | "gameover">("start");
  const [highScore, setHighScore] = useState(0);
  const { playSound } = useAudio();

  const requestRef = useRef<number>(null!);
  const projectiles = useRef<Projectile[]>([]);
  const enemies = useRef<Enemy[]>([]);
  const particles = useRef<Particle[]>([]);

  const initGame = () => {
    playSound("open");
    projectiles.current = [];
    enemies.current = [];
    particles.current = [];
    setScore(0);
    setGameState("playing");
  };

  const spawnEnemy = (canvas: HTMLCanvasElement) => {
    const radius = Math.random() * (25 - 10) + 10;
    let x, y;

    if (Math.random() < 0.5) {
      x = Math.random() < 0.5 ? 0 - radius : canvas.width + radius;
      y = Math.random() * canvas.height;
    } else {
      x = Math.random() * canvas.width;
      y = Math.random() < 0.5 ? 0 - radius : canvas.height + radius;
    }

    const angle = Math.atan2(canvas.height / 2 - y, canvas.width / 2 - x);
    const velocity = {
      x: Math.cos(angle) * 1.5,
      y: Math.sin(angle) * 1.5,
    };

    enemies.current.push({ x, y, radius, color: "#8B5CF6", velocity });
  };

  const handleCanvasClick = (e: any) => {
    if (gameState !== "playing" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const angle = Math.atan2(y - canvas.height / 2, x - canvas.width / 2);
    const velocity = {
      x: Math.cos(angle) * 5,
      y: Math.sin(angle) * 5,
    };

    projectiles.current.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      radius: 5,
      color: "#00F2FF",
      velocity,
    });
    playSound("shoot");
  };

  useEffect(() => {
    if (gameState !== "playing" || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    const ctx = canvas.getContext("2d")!;
    let enemySpawnTimer = 0;

    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      ctx.fillStyle = "rgba(5, 5, 6, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Player Nucleus
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, 15, 0, Math.PI * 2);
      ctx.fillStyle = "white";
      ctx.fill();
      ctx.shadowBlur = 20;
      ctx.shadowColor = "#00F2FF";

      // Handle Projectiles
      projectiles.current.forEach((projectile, index) => {
        projectile.x += projectile.velocity.x;
        projectile.y += projectile.velocity.y;

        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
        ctx.fillStyle = projectile.color;
        ctx.fill();

        if (projectile.x < 0 || projectile.x > canvas.width || projectile.y < 0 || projectile.y > canvas.height) {
          projectiles.current.splice(index, 1);
        }
      });

      // Handle Particles
      particles.current.forEach((particle, index) => {
        if (particle.alpha <= 0) {
          particles.current.splice(index, 1);
        } else {
          particle.x += particle.velocity.x;
          particle.y += particle.velocity.y;
          particle.alpha -= 0.02;
          ctx.save();
          ctx.globalAlpha = particle.alpha;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.fill();
          ctx.restore();
        }
      });

      // Handle Enemies
      enemies.current.forEach((enemy, index) => {
        enemy.x += enemy.velocity.x;
        enemy.y += enemy.velocity.y;

        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
        ctx.fillStyle = enemy.color;
        ctx.fill();

        const distToPlayer = Math.hypot(enemy.x - canvas.width / 2, enemy.y - canvas.height / 2);
        if (distToPlayer - enemy.radius - 15 < 1) {
          setGameState("gameover");
          playSound("gameover");
        }

        projectiles.current.forEach((projectile, pIndex) => {
          const dist = Math.hypot(projectile.x - enemy.x, projectile.y - enemy.y);
          if (dist - enemy.radius - projectile.radius < 1) {
            playSound("explode");
            for (let i = 0; i < 8; i++) {
              particles.current.push({
                x: enemy.x, y: enemy.y, radius: Math.random() * 2, color: enemy.color,
                velocity: { x: (Math.random() - 0.5) * 5, y: (Math.random() - 0.5) * 5 },
                alpha: 1,
              });
            }
            setScore((s) => s + 100);
            enemies.current.splice(index, 1);
            projectiles.current.splice(pIndex, 1);
          }
        });
      });

      enemySpawnTimer++;
      if (enemySpawnTimer % 60 === 0) spawnEnemy(canvas);
    };

    animate();
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameState, playSound]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div ref={containerRef} className="absolute inset-0 bg-black overflow-hidden select-none">
      {/* Score HUD */}
      <div className="absolute top-12 left-8 z-30 pointer-events-none">
        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none">System_Score</p>
        <p className="text-3xl font-black text-white drop-shadow-lg">{score}</p>
      </div>

      {/* Start Screen */}
      {gameState === "start" && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-6 bg-black/40 backdrop-blur-md">
          <div className="text-center space-y-8 max-w-xs w-full">
            <div className="flex justify-center">
              <div className="p-6 rounded-[2rem] bg-cyan-500/10 border border-cyan-500/20">
                <Target className="w-12 h-12 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">Orbital <br /> Defender</h2>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest leading-relaxed">Protect the digital nucleus from <br /> market volatility.</p>
            </div>
            <button 
              onClick={initGame}
              className="w-full py-5 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              <Play className="w-4 h-4 fill-current" />
              Initialize_Game
            </button>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {gameState === "gameover" && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-6 bg-red-950/20 backdrop-blur-xl">
          <div className="text-center space-y-8 max-w-xs w-full glass-card p-10 rounded-[3rem] border-red-500/20">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">System <br /> Failure</h2>
              <p className="text-red-400/60 text-xs font-bold uppercase tracking-widest">Nucleus compromised.</p>
            </div>
            <div className="flex justify-around py-6 border-y border-white/5">
              <div>
                <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">Final</p>
                <p className="text-2xl font-black text-white">{score}</p>
              </div>
              <div>
                <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">Peak</p>
                <p className="text-2xl font-black text-cyan-400">{highScore}</p>
              </div>
            </div>
            <button 
              onClick={initGame}
              className="w-full py-5 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              <RotateCcw className="w-4 h-4" />
              Reboot_System
            </button>
          </div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        onMouseDown={handleCanvasClick}
        onTouchStart={handleCanvasClick}
        className="w-full h-full cursor-crosshair transition-opacity duration-1000"
        style={{ opacity: gameState === "playing" ? 1 : 0.3 }}
      />

      {gameState === "playing" && (
        <div className="absolute bottom-12 left-0 right-0 text-center pointer-events-none opacity-20 animate-pulse">
          <p className="text-[9px] font-black text-white uppercase tracking-[0.5em]">Interaction_Active</p>
        </div>
      )}
    </div>
  );
};
