import { useRef, useEffect } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  vx: number;
  vy: number;
  type: "dot" | "cube";
  angle: number;
}

const InteractiveParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles();
    };

    const initParticles = () => {
      const particles: Particle[] = [];
      // Spacing thori kam ki hai taaki density zyada lage aur "blank" na dikhe
      const spacing = 30; 
      const cols = Math.floor(canvas.width / spacing);
      const rows = Math.floor(canvas.height / spacing);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = (i + 0.5) * spacing;
          const y = (j + 0.5) * spacing;
          const type = (i + j) % 6 === 0 ? "cube" : "dot";
          
          particles.push({ 
            x, y, 
            baseX: x, 
            baseY: y, 
            size: type === "cube" ? 3 : 1.2, 
            vx: 0, 
            vy: 0,
            type,
            angle: Math.random() * Math.PI * 2
          });
        }
      }
      particlesRef.current = particles;
    };

    const animate = () => {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particlesRef.current.forEach((p) => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 120;
        const force = Math.max(0, maxDist - dist) / maxDist;

        if (dist < maxDist) {
          p.vx -= (dx / dist) * force * 5;
          p.vy -= (dy / dist) * force * 5;
        }

        p.vx += (p.baseX - p.x) * 0.05;
        p.vy += (p.baseY - p.y) * 0.05;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.x += p.vx;
        p.y += p.vy;
        p.angle += 0.015;

        // Glow Logic: Dur hone par Navy Blue, Paas hone par Gold
        const isNear = dist < 100;
        const color = isNear ? "#facc15" : "#1e40af";
        
        // Base opacity 0.4 rakhi hai taaki samny se "blank" na lage
        const opacity = isNear ? Math.min(1, force * 2 + 0.5) : 0.4;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = opacity;
        
        if (isNear) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#facc15";
        }

        if (p.type === "cube") {
          ctx.rotate(p.angle);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.strokeRect(-p.size, -p.size, p.size * 2, p.size * 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    resize();
    animate();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    // Height reduced from py-24 to py-12/16
    <section className="relative py-16 bg-[#000000] overflow-hidden">
      
      <div className="absolute top-6 left-10 font-mono text-[8px] text-[#1e40af]/30 uppercase tracking-[0.4em] pointer-events-none">
        Interface_Status: Active <br />
        Nodes: {particlesRef.current.length}
      </div>

      <div className="text-center mb-10 relative z-10">
        <p className="font-mono text-[9px] tracking-[0.5em] uppercase text-[#facc15]/80 mb-2">
          Xelora_Haptic_Field
        </p>
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic">
          TOUCH THE <span className="text-[#facc15]">FUTURE</span>
        </h2>
      </div>

      <div className="relative group max-w-6xl mx-auto">
        <canvas
          ref={canvasRef}
          // Height set to 400px/450px for a more compact look
          className="w-full h-[400px] md:h-[450px] cursor-none relative z-10"
        />
        
        {/* Custom Cursor Ring */}
        <div 
          className="hidden md:block absolute pointer-events-none z-50"
          style={{
            left: mouseRef.current.x,
            top: mouseRef.current.y,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="w-10 h-10 border-2 border-[#facc15]/40 rounded-full animate-ping" />
        </div>
      </div>

      {/* Subtle Bottom Line */}
      <div className="mt-8 px-12 flex items-center opacity-10">
        <div className="h-[1px] flex-1 bg-[#1e40af]" />
        <span className="font-mono text-[6px] text-white mx-6 tracking-[0.8em]">ENCRYPTED_STREAM_V4</span>
        <div className="h-[1px] flex-1 bg-[#1e40af]" />
      </div>
    </section>
  );
};

export default InteractiveParticles;