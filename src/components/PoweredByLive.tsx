import { useRef, useEffect, useState } from "react";
import { motion, useInView, useAnimation, animate } from "framer-motion";

// ─── Particle Canvas Background ───────────────────────────────────────────────
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // golden + blue tiny dots
    const COUNT = 120;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      color: Math.random() > 0.5 ? "#eab308" : "#3b82f6",
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // connect nearby particles with faint lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#eab308";
            ctx.globalAlpha = ((80 - dist) / 80) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
};

// ─── Floating binary bits (like in the screenshot) ─────────────────────────
const FloatingBits = () => {
  const bits = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    text: Math.random() > 0.5 ? "1" : "0",
    x: 50 + Math.random() * 50,
    y: Math.random() * 100,
    delay: Math.random() * 4,
    dur: 3 + Math.random() * 4,
    size: Math.random() > 0.7 ? "text-sm" : "text-xs",
  }));

  return (
    <div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden pointer-events-none">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className={`absolute font-mono text-blue-300/30 ${b.size}`}
          style={{ left: `${b.x}%`, top: `${b.y}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: b.dur, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
        >
          {b.text}
        </motion.span>
      ))}
    </div>
  );
};

// ─── Isometric Cube ─────────────────────────────────────────────────────────
const IsoCube = ({ color, size = 44, brightness = 1 }) => {
  const top = color;
  const left = adjustBrightness(color, 0.6 * brightness);
  const right = adjustBrightness(color, 0.4 * brightness);

  const s = size;
  const h = s * 0.5;
  const d = s * 0.25;

  return (
    <svg
      width={s * 1.15}
      height={s * 1.1}
      viewBox={`0 0 ${s * 1.15} ${s * 1.1}`}
      style={{ display: "block", filter: `drop-shadow(0 4px 12px ${color}44)` }}
    >
      {/* Top face */}
      <polygon
        points={`${s * 0.575},${d} ${s * 1.075},${d + h * 0.5} ${s * 0.575},${d + h} ${s * 0.075},${d + h * 0.5}`}
        fill={top}
      />
      {/* Left face */}
      <polygon
        points={`${s * 0.075},${d + h * 0.5} ${s * 0.575},${d + h} ${s * 0.575},${s * 1.05} ${s * 0.075},${s * 0.8}`}
        fill={left}
      />
      {/* Right face */}
      <polygon
        points={`${s * 0.575},${d + h} ${s * 1.075},${d + h * 0.5} ${s * 1.075},${s * 0.8} ${s * 0.575},${s * 1.05}`}
        fill={right}
      />
    </svg>
  );
};

function adjustBrightness(hex, factor) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.round(r * factor)},${Math.round(g * factor)},${Math.round(b * factor)})`;
}

// ─── Isometric House Scene ───────────────────────────────────────────────────
/*  We lay blocks in an isometric grid.
    Grid origin (screen space): center-right of the container.
    iso-x goes right+down, iso-y goes left+down, iso-z goes up.          */

const toScreen = (gx, gy, gz, CUBE_W = 46, CUBE_H = 23) => ({
  x: (gx - gy) * CUBE_W,
  y: (gx + gy) * CUBE_H - gz * CUBE_H * 2,
});

// Define which blocks exist:  [gridX, gridY, gridZ, colorKey]
// colorKey: 'blue' | 'gold' | 'dark'
const HOUSE_BLOCKS = [
  // --- Platform / floor (dark navy) ---
  ...[
    [0,0,0],[1,0,0],[2,0,0],[3,0,0],
    [0,1,0],[1,1,0],[2,1,0],[3,1,0],
    [0,2,0],[1,2,0],[2,2,0],[3,2,0],
    [0,3,0],[1,3,0],[2,3,0],[3,3,0],
  ].map(([x,y,z]) => [x,y,z,'dark']),

  // --- Walls layer 1 (blue) ---
  ...[
    [0,0,1],[1,0,1],[2,0,1],[3,0,1],
    [0,3,1],[1,3,1],[2,3,1],[3,3,1],
    [0,1,1],[0,2,1],
    [3,1,1],[3,2,1],
  ].map(([x,y,z]) => [x,y,z,'blue']),

  // --- Walls layer 2 (blue) ---
  ...[
    [0,0,2],[1,0,2],[2,0,2],[3,0,2],
    [0,3,2],[1,3,2],[2,3,2],[3,3,2],
    [0,1,2],[0,2,2],
    [3,1,2],[3,2,2],
  ].map(([x,y,z]) => [x,y,z,'blue']),

  // --- Roof base (gold) ---
  ...[
    [0,0,3],[1,0,3],[2,0,3],[3,0,3],
    [0,1,3],[1,1,3],[2,1,3],[3,1,3],
    [0,2,3],[1,2,3],[2,2,3],[3,2,3],
    [0,3,3],[1,3,3],[2,3,3],[3,3,3],
  ].map(([x,y,z]) => [x,y,z,'gold']),

  // --- Roof peak (gold, smaller) ---
  ...[
    [1,1,4],[2,1,4],[1,2,4],[2,2,4],
  ].map(([x,y,z]) => [x,y,z,'gold']),

  // --- Spire / coin (gold top) ---
  [1,1,5,'gold'], [2,2,5,'gold'],

  // --- Scattered accent blocks around the house ---
  [-1, 1, 0,'gold'],  [-1,2,0,'gold'],
  [4, 0, 0,'gold'],   [4,3,0,'gold'],
  [-1,0,1,'gold'],
  [4,1,1,'blue'],
  [-1,3,0,'blue'],
  [4,2,0,'dark'],
];

const COLOR_MAP = {
  blue: "#5b9bd5",
  gold: "#eab308",
  dark: "#1a2a4a",
};

// Sort back-to-front for painter's algorithm (iso depth sort)
const sortedBlocks = [...HOUSE_BLOCKS].sort(
  ([ax,ay,az],[bx,by,bz]) => (ax+ay+az) - (bx+by+bz)
);

// ─── Scanning Lens ──────────────────────────────────────────────────────────
const ScanLens = () => (
  <motion.div
    className="absolute z-30 w-28 h-28 rounded-full border border-blue-400/60 bg-blue-500/5 backdrop-blur-sm flex flex-col items-center justify-center"
    style={{ boxShadow: "0 0 40px rgba(91,155,213,0.25), inset 0 0 20px rgba(91,155,213,0.05)" }}
    animate={{ x: [-30, 60, 20, -30], y: [-20, 10, 50, -20] }}
    transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
  >
    <div className="text-[7px] font-mono text-blue-300/80 uppercase tracking-widest text-center leading-relaxed">
      Analyzing<br />Structure...
    </div>
    {/* crosshair */}
    <div className="absolute w-full h-[1px] bg-blue-400/20" />
    <div className="absolute h-full w-[1px] bg-blue-400/20" />
    {/* corner ticks */}
    {[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sy],i) => (
      <div key={i} className="absolute w-3 h-3"
        style={{
          top: sy < 0 ? 4 : "auto", bottom: sy > 0 ? 4 : "auto",
          left: sx < 0 ? 4 : "auto", right: sx > 0 ? 4 : "auto",
          borderTop: sy < 0 ? "1px solid #60a5fa" : "none",
          borderBottom: sy > 0 ? "1px solid #60a5fa" : "none",
          borderLeft: sx < 0 ? "1px solid #60a5fa" : "none",
          borderRight: sx > 0 ? "1px solid #60a5fa" : "none",
        }}
      />
    ))}
  </motion.div>
);

// ─── Ladder ──────────────────────────────────────────────────────────────────
const Ladder = () => (
  <div
    className="absolute bottom-12 right-16 opacity-70"
    style={{ transform: "rotate(8deg)" }}
  >
    <svg width="36" height="140" viewBox="0 0 36 140">
      {/* rails */}
      <line x1="4" y1="0" x2="4" y2="140" stroke="white" strokeWidth="2.5" strokeOpacity="0.6" />
      <line x1="32" y1="0" x2="32" y2="140" stroke="white" strokeWidth="2.5" strokeOpacity="0.6" />
      {/* rungs */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1="4" y1={14 + i * 14} x2="32" y2={14 + i * 14}
          stroke="white" strokeWidth="2" strokeOpacity="0.5" />
      ))}
    </svg>
  </div>
);

// ─── The Main Animated House ─────────────────────────────────────────────────
const IsoHouse = ({ inView }) => {
  const CUBE_W = 44;
  const CUBE_H = 22;

  // Find bounds to center
  const screenPositions = sortedBlocks.map(([gx,gy,gz]) => toScreen(gx,gy,gz,CUBE_W,CUBE_H));
  const minX = Math.min(...screenPositions.map(p => p.x));
  const maxX = Math.max(...screenPositions.map(p => p.x));
  const minY = Math.min(...screenPositions.map(p => p.y));
  const maxY = Math.max(...screenPositions.map(p => p.y));
  const offsetX = -(minX + maxX) / 2;
  const offsetY = -(minY + maxY) / 2;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow under the house */}
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-64 h-16 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-48 h-10 rounded-full bg-yellow-400/10 blur-2xl" />

      {/* Block field */}
      <div className="relative" style={{ width: 380, height: 380 }}>
        <div style={{ position: "absolute", left: "50%", top: "55%", transform: "translate(-50%,-50%)" }}>
          {sortedBlocks.map(([gx, gy, gz, colorKey], i) => {
            const { x, y } = toScreen(gx, gy, gz, CUBE_W, CUBE_H);
            const totalBlocks = sortedBlocks.length;
            // Stagger: floor first, then walls, then roof
            const layerDelay = i * 0.06;
            const cycleDur = 7; // assemble + hold + disassemble

            return (
              <motion.div
                key={i}
                style={{
                  position: "absolute",
                  left: x + offsetX,
                  top: y + offsetY,
                  zIndex: i,
                }}
                initial={{ opacity: 0, y: -60, scale: 0.4 }}
                animate={inView ? {
                  opacity:  [0, 1,   1,    1,   0],
                  y:        [-60, 0,  0,    0,   -60],
                  scale:    [0.4, 1,  1,    1,  0.4],
                } : { opacity: 0 }}
                transition={{
                  duration: cycleDur,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  delay: layerDelay,
                  times: [0, 0.18, 0.5, 0.82, 1],
                  ease: "easeOut",
                }}
              >
                <IsoCube
                  color={COLOR_MAP[colorKey]}
                  size={CUBE_W}
                  brightness={colorKey === 'blue' ? 0.9 : 1}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Scanning lens overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {inView && <ScanLens />}
        </div>
      </div>

      <Ladder />
    </div>
  );
};

// ─── Main Section ─────────────────────────────────────────────────────────────
const PoweredByLive = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full flex items-center overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 30% 60%, #0f1a0a 0%, #0a0a00 40%, #050505 100%)",
      }}
    >
      {/* Diagonal stripe texture overlay (like the screenshot) */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #eab308 0px, #eab308 1px, transparent 1px, transparent 40px)",
        }}
      />

      {/* Radial gold glow top-left */}
      <div className="absolute top-0 left-0 w-[50%] h-full bg-[radial-gradient(ellipse_at_0%_30%,rgba(234,179,8,0.12)_0%,transparent_60%)] pointer-events-none" />
      {/* Radial blue glow right */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-[radial-gradient(ellipse_at_100%_50%,rgba(59,130,246,0.08)_0%,transparent_60%)] pointer-events-none" />

      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Floating binary bits */}
      <FloatingBits />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 w-full grid lg:grid-cols-2 gap-10 items-center py-24">

        {/* ── LEFT: Text ── */}
        <div className="space-y-8">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-6 h-[2px] bg-[#eab308]" />
            <span
              className="text-[#eab308] font-mono text-[10px] uppercase tracking-[0.25em]"
              style={{ fontFamily: "'Courier New', monospace" }}
            >
              Create Anything – AI With No Restrictions
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.7, delay: 0.1 }}
  className="text-white font-black leading-[0.88] tracking-[-0.04em]"
  style={{
    fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
    fontFamily: "'Space Grotesk', 'Satoshi', 'Urbanist', sans-serif",
  }}
>
  Automation  – <br />
   Think Beyond <br />
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#facc15] via-white to-gray-500">
    Workflows
  </span>
</motion.h1>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-4 pt-2"
          >
           <div className="flex flex-wrap gap-6 mt-10 pointer-events-auto items-center">
  
  {/* BUY NOW — Custom Leaf Shape */}
  <button
    className="relative px-12 py-4 font-black text-black uppercase tracking-[0.1em] text-[13px] overflow-hidden transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(234,179,8,0.3)]"
    style={{
      background: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
      // Image ki tarah diagonal corners: Top-Left aur Bottom-Right round, baqi sharp
      borderRadius: "40px 4px 40px 4px", 
      fontFamily: "'Arial Black', sans-serif",
    }}
  >
    <span className="relative z-10">BUY NOW</span>
    {/* Shine effect on hover */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
  </button>

  {/* STAKE  — Ghost Leaf Shape */}
  <button
    className="relative px-12 py-4 font-black text-[#eab308] uppercase tracking-[0.1em] text-[13px] border border-[#eab308]/40 hover:border-[#eab308] hover:bg-[#eab308]/5 transition-all duration-300 group shadow-[0_0_20px_rgba(234,179,8,0.1)]"
    style={{
      // Match the exact same diagonal shape
      borderRadius: "40px 4px 40px 4px", 
      fontFamily: "'Arial Black', sans-serif",
    }}
  >
    <span className="relative z-10 group-hover:drop-shadow-[0_0_8px_#eab308]">
      Stake Tech
    </span>
    {/* Inner glow on hover */}
    <div className="absolute inset-0 bg-[#eab308]/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </button>

</div>
          </motion.div>
        </div>

        {/* ── RIGHT: Isometric Animated House ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[480px] lg:h-[540px]"
        >
          <IsoHouse inView={inView} />
        </motion.div>
      </div>
    </section>
  );
};

export default PoweredByLive;