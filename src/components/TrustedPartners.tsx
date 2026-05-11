import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Isometric helper ─────────────────────────────────────────────────── */
// Convert iso grid (gx,gy,gz) → screen (x,y)
const iso = (gx, gy, gz, cw = 48, ch = 24) => ({
  x: (gx - gy) * cw,
  y: (gx + gy) * ch - gz * ch * 2,
});

function darken(hex, f) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${Math.round(r * f)},${Math.round(g * f)},${Math.round(b * f)})`;
}

/* ─── Isometric Cube SVG ───────────────────────────────────────────────── */
const Cube = ({ color, size = 48, label = "" }) => {
  const s = size;
  const cw = s * 0.5;
  const ch = s * 0.25;
  const top = color;
  const left = darken(color, 0.62);
  const right = darken(color, 0.42);
  // Points for a flat-top iso cube
  const T = [
    [s * 0.5, 0],
    [s, ch * 2],
    [s * 0.5, ch * 4],
    [0, ch * 2],
  ];
  const L = [T[3], T[2], [s * 0.5, s * 0.7 + ch * 4 - ch * 4 + ch * 4], [0, s * 0.7 + ch * 2]];
  // simpler approach: just draw three parallelograms
  const h = s * 0.28; // depth
  return (
    <svg width={s} height={s * 0.95} viewBox={`0 0 ${s} ${s * 0.95}`} style={{ display: "block", overflow: "visible" }}>
      {/* Top */}
      <polygon
        points={`${s / 2},0 ${s},${ch * 2} ${s / 2},${ch * 4} 0,${ch * 2}`}
        fill={top}
        stroke={darken(color, 0.3)}
        strokeWidth="0.5"
      />
      {/* Left */}
      <polygon
        points={`0,${ch * 2} ${s / 2},${ch * 4} ${s / 2},${ch * 4 + h} 0,${ch * 2 + h}`}
        fill={left}
        stroke={darken(color, 0.2)}
        strokeWidth="0.5"
      />
      {/* Right */}
      <polygon
        points={`${s / 2},${ch * 4} ${s},${ch * 2} ${s},${ch * 2 + h} ${s / 2},${ch * 4 + h}`}
        fill={right}
        stroke={darken(color, 0.15)}
        strokeWidth="0.5"
      />
      {/* Label on top face */}
      {label && (
        <text
          x={s / 2}
          y={ch * 2.2}
          textAnchor="middle"
          fontSize={s * 0.12}
          fill="rgba(0,0,0,0.55)"
          fontFamily="'Courier New', monospace"
          fontWeight="bold"
          transform={`skewX(-20)`}
          style={{ pointerEvents: "none" }}
        >
          {label}
        </text>
      )}
    </svg>
  );
};

/* ─── Flat Isometric Platform / Screen ────────────────────────────────── */
const IsoScreen = ({ w = 120, h = 60, color = "#b8960c", textLines = [], label = "" }) => {
  const depth = 10;
  const ch = w * 0.25;
  const top = color;
  const left = darken(color, 0.55);
  const right = darken(color, 0.38);
  // screen face (tilted rectangle)
  const pts = (dx, dy) =>
    `${dx},${dy} ${dx + w},${dy + ch} ${dx + w},${dy + ch + h} ${dx},${dy + h}`;

  return (
    <svg width={w + 20} height={h + ch + depth + 20} viewBox={`-10 -10 ${w + 20} ${h + ch + depth + 20}`} style={{ overflow: "visible" }}>
      {/* Screen face */}
      <polygon points={pts(0, ch)} fill="#1a2533" stroke="#eab308" strokeWidth="1" />
      {/* top edge */}
      <polygon points={`0,${ch} ${w},${ch * 2} ${w},${ch * 2 - depth / 2} 0,${ch - depth / 2}`} fill={top} />
      {/* bottom edge */}
      <polygon points={`0,${ch + h} ${w},${ch + h + ch} ${w},${ch + h + ch + depth / 2} 0,${ch + h + depth / 2}`} fill={left} />
      {/* right edge */}
      <polygon points={`${w},${ch * 2} ${w},${ch + h + ch} ${w + depth / 2},${ch + h + ch - depth / 4} ${w + depth / 2},${ch * 2 - depth / 4}`} fill={right} />
      {/* text lines on screen */}
      {textLines.map((line, i) => (
        <text key={i} x={w * 0.12} y={ch + 14 + i * 11} fontSize="7" fill="#eab308aa" fontFamily="'Courier New', monospace">
          {line}
        </text>
      ))}
      {/* Bar chart bars */}
      {[0.4, 0.7, 0.55, 0.85, 0.6].map((v, i) => (
        <rect
          key={i}
          x={w * 0.12 + i * (w * 0.14)}
          y={ch + h * 0.45 - v * h * 0.28}
          width={w * 0.1}
          height={v * h * 0.28}
          fill="#eab308"
          opacity="0.7"
        />
      ))}
      {/* Pie chart arc */}
      <circle cx={w * 0.75} cy={ch + h * 0.38} r={h * 0.2} fill="none" stroke="#eab308" strokeWidth="2" opacity="0.5" />
      <path d={`M${w * 0.75},${ch + h * 0.38} L${w * 0.75},${ch + h * 0.18} A${h * 0.2},${h * 0.2} 0 0,1 ${w * 0.75 + h * 0.19},${ch + h * 0.42} Z`} fill="#eab308" opacity="0.7" />
    </svg>
  );
};

/* ─── Rocket SVG ───────────────────────────────────────────────────────── */
const Rocket = () => (
  <svg width="90" height="200" viewBox="0 0 90 200" style={{ filter: "drop-shadow(0 0 18px #eab30888)" }}>
    {/* Body */}
    <ellipse cx="45" cy="110" rx="22" ry="55" fill="#1a1a1a" />
    {/* Nose cone */}
    <path d="M45,20 Q65,65 67,100 Q45,92 23,100 Q25,65 45,20Z" fill="#2a2a2a" />
    {/* Gold stripe + FUTURE text */}
    <rect x="26" y="90" width="38" height="38" rx="2" fill="#0a0a0a" />
    <text x="45" y="117" textAnchor="middle" fontSize="9" fill="#eab308" fontFamily="'Arial Black', sans-serif" fontWeight="900" letterSpacing="1" transform="rotate(-90,45,104)">FUTURE</text>
    {/* Windows */}
    <circle cx="45" cy="75" r="9" fill="#111" stroke="#555" strokeWidth="1.5" />
    <circle cx="45" cy="75" r="6" fill="#1a2533" stroke="#eab308" strokeWidth="0.8" />
    <circle cx="42" cy="72" r="2" fill="#eab30844" />
    {/* Fins */}
    <path d="M23,135 L10,165 L23,155Z" fill="#b8960c" />
    <path d="M67,135 L80,165 L67,155Z" fill="#b8960c" />
    {/* Engine nozzle */}
    <ellipse cx="45" cy="165" rx="13" ry="6" fill="#333" />
  </svg>
);

/* ─── Animated Fire + Smoke ────────────────────────────────────────────── */
const FireSmoke = () => (
  <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "100%", marginTop: -8 }}>
    {/* Core fire */}
    <motion.div
      className="absolute left-1/2 -translate-x-1/2"
      style={{ width: 28, top: 0 }}
      animate={{ scaleY: [1, 1.35, 0.9, 1.2, 1], scaleX: [1, 0.85, 1.1, 0.9, 1] }}
      transition={{ duration: 0.18, repeat: Infinity }}
    >
      <svg width="28" height="55" viewBox="0 0 28 55">
        <ellipse cx="14" cy="30" rx="11" ry="24" fill="url(#fg)" opacity="0.95" />
        <ellipse cx="14" cy="38" rx="7" ry="16" fill="url(#fw)" opacity="0.9" />
        <defs>
          <radialGradient id="fg" cx="50%" cy="70%">
            <stop offset="0%" stopColor="#fff7aa" />
            <stop offset="40%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="fw" cx="50%" cy="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>

    {/* Smoke puffs */}
    {[0, 1, 2, 3].map((i) => (
      <motion.div
        key={i}
        className="absolute rounded-full"
        style={{
          width: 20 + i * 12,
          height: 20 + i * 12,
          background: "radial-gradient(circle, rgba(80,80,80,0.55) 0%, transparent 70%)",
          left: "50%",
          x: "-50%",
          top: 30 + i * 18,
        }}
        animate={{
          y: [0, -5, 0],
          scale: [1, 1.1, 1],
          opacity: [0.6 - i * 0.1, 0.3 - i * 0.05, 0.6 - i * 0.1],
        }}
        transition={{ duration: 0.8 + i * 0.2, repeat: Infinity, delay: i * 0.15 }}
      />
    ))}

    {/* Ground glow */}
    <div
      className="absolute left-1/2 -translate-x-1/2"
      style={{
        top: 55,
        width: 90,
        height: 18,
        background: "radial-gradient(ellipse, rgba(234,179,8,0.35) 0%, transparent 70%)",
        filter: "blur(4px)",
      }}
    />
  </div>
);

/* ─── Isometric "book/screen" panels ──────────────────────────────────── */
const BookPanel = ({ lines, x, y, rotate = 0, scale = 1, color = "#b8960c", delay = 0, inView }) => (
  <motion.div
    style={{ position: "absolute", left: x, top: y, transformOrigin: "center bottom" }}
    initial={{ opacity: 0, rotateY: 90, scale: 0.5 }}
    animate={inView ? { opacity: 1, rotateY: rotate, scale } : {}}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    <div
      style={{
        width: 80,
        height: 100,
        background: "#0f1a0a",
        border: `1.5px solid ${color}`,
        borderRadius: 3,
        padding: "6px 7px",
        boxShadow: `0 0 14px ${color}44, inset 0 0 8px rgba(0,0,0,0.5)`,
        transform: `perspective(300px) rotateY(${rotate}deg)`,
      }}
    >
      {lines.map((l, i) => (
        <div key={i} style={{ height: 7, marginBottom: 4, background: color, opacity: 0.3 + (i % 3) * 0.2, borderRadius: 1, width: `${55 + (i * 17) % 35}%` }} />
      ))}
      <div style={{ marginTop: 8, height: 24, width: "80%", background: `${color}33`, borderRadius: 2, border: `1px solid ${color}55` }} />
    </div>
  </motion.div>
);

/* ─── Small astronaut figure ───────────────────────────────────────────── */
const Astronaut = ({ x, y, flip = false, delay = 0, inView }) => (
  <motion.div
    style={{ position: "absolute", left: x, top: y, transform: flip ? "scaleX(-1)" : "none" }}
    initial={{ opacity: 0, y: 20 }}
    animate={inView ? { opacity: 1, y: [0, -4, 0] } : {}}
    transition={{ duration: 2.5, delay, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg width="30" height="52" viewBox="0 0 30 52">
      {/* helmet */}
      <circle cx="15" cy="11" r="9" fill="#d4a800" />
      <circle cx="15" cy="11" r="6" fill="#1a2533" opacity="0.8" />
      {/* body */}
      <rect x="8" y="20" width="14" height="16" rx="4" fill="#c8941a" />
      {/* legs */}
      <rect x="9" y="36" width="5" height="10" rx="2" fill="#b8860b" />
      <rect x="16" y="36" width="5" height="10" rx="2" fill="#b8860b" />
      {/* arms */}
      <rect x="2" y="22" width="6" height="3" rx="1.5" fill="#b8860b" />
      <rect x="22" y="22" width="6" height="3" rx="1.5" fill="#b8860b" />
    </svg>
  </motion.div>
);

/* ─── The full animated left scene ────────────────────────────────────── */
const LaunchpadScene = ({ inView }) => {
  return (
    <div className="relative w-full h-full" style={{ minHeight: 480 }}>
      {/* Base platform glow */}
      <div
        className="absolute"
        style={{
          left: "50%", top: "62%",
          transform: "translate(-50%,-50%)",
          width: 280, height: 60,
          background: "radial-gradient(ellipse, rgba(234,179,8,0.18) 0%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />

      {/* Isometric platform (gold base) */}
      <motion.div
        className="absolute"
        style={{ left: "50%", top: "52%", transform: "translate(-50%,-50%)" }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        {/* Platform built from cubes */}
        {[
          [0,0], [1,0], [2,0], [3,0],
          [0,1], [1,1], [2,1], [3,1],
          [0,2], [1,2], [2,2], [3,2],
        ].map(([gx,gy], i) => {
          const CW = 36, CH = 18;
          const sx = (gx - gy) * CW;
          const sy = (gx + gy) * CH;
          return (
            <motion.div
              key={i}
              style={{ position: "absolute", left: sx, top: sy }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.05 * i + 0.2 }}
            >
              <Cube color="#b8960c" size={36} />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Monitor / Screen panel center */}
      <motion.div
        className="absolute"
        style={{ left: "46%", top: "18%", transform: "translate(-50%,0)" }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        <IsoScreen
          w={130} h={80} color="#b8960c"
          textLines={["▬▬▬ LIVE DATA ▬▬▬", "IDO STATUS: ACTIVE", "RAISE: $4.2M / $5M"]}
        />
      </motion.div>

      {/* Left book panels */}
      <BookPanel lines={[1,1,1,1,1,1,1]} x="4%" y="22%" rotate={-28} scale={0.9} delay={0.5} inView={inView} />
      <BookPanel lines={[1,1,1,1,1,1]} x="8%" y="38%" rotate={-22} scale={0.8} color="#eab308" delay={0.7} inView={inView} />

      {/* Right book panel */}
      <BookPanel lines={[1,1,1,1,1,1,1]} x="72%" y="25%" rotate={22} scale={0.85} delay={0.6} inView={inView} />

      {/* ROCKET — center, floating up/down + slight rotate */}
      <motion.div
        className="absolute"
        style={{ left: "50%", top: "5%", transform: "translateX(-50%)", zIndex: 20 }}
        animate={inView ? {
          y: [0, -14, 0, -8, 0],
          rotate: [-2, 2, -1, 2, -2],
        } : {}}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div style={{ position: "relative" }}>
          <Rocket />
          <FireSmoke />
        </div>
      </motion.div>

      {/* Astronaut figures */}
      <Astronaut x="12%" y="57%" delay={0.3} inView={inView} />
      <Astronaut x="68%" y="55%" flip delay={0.5} inView={inView} />

      {/* Floating orbit rings around rocket */}
      {inView && (
        <motion.div
          className="absolute pointer-events-none"
          style={{
            left: "50%", top: "28%",
            width: 120, height: 120,
            marginLeft: -60, marginTop: -60,
            border: "1px dashed rgba(234,179,8,0.25)",
            borderRadius: "50%",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <div style={{ position: "absolute", top: -4, left: "50%", marginLeft: -4, width: 8, height: 8, background: "#eab308", borderRadius: "50%", opacity: 0.7 }} />
        </motion.div>
      )}

      {/* Particle sparks from fire */}
      {inView && [0,1,2,3,4].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `calc(50% + ${(Math.random() * 30 - 15).toFixed(0)}px)`,
            top: "48%",
            width: 3, height: 3,
            background: i % 2 === 0 ? "#eab308" : "#fbbf24",
          }}
          animate={{
            y: [0, 30 + i * 8],
            x: [(i - 2) * 6, (i - 2) * 14],
            opacity: [0.9, 0],
            scale: [1, 0.3],
          }}
          transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, delay: i * 0.18, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};

/* ─── Main Section ─────────────────────────────────────────────────────── */
const TRTLaunchpad = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{
        background: "#050505",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Subtle noise / grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,179,8,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Gold glow left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[45%] h-[70%] bg-[radial-gradient(ellipse,rgba(234,179,8,0.07)_0%,transparent_65%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 w-full grid lg:grid-cols-2 gap-0 items-center py-20">

        {/* ── LEFT: Animated Launchpad Scene ── */}
        <motion.div
          className="relative"
          style={{ height: 520 }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <LaunchpadScene inView={inView} />
        </motion.div>

        {/* ── RIGHT: Text ── */}
        <div className="space-y-7 lg:pl-10">
          <motion.h2
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              fontFamily: "'Arial Black', 'Impact', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.4rem, 4vw, 4rem)",
              color: "#ffffff",
              lineHeight: 1.05,
              letterSpacing: "-0.5px",
            }}
          >
            Xelora Launchpad
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.28 }}
            style={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              fontFamily: "Georgia, serif",
              maxWidth: 520,
            }}
          >
            Xelora Launchpad is a premier platform for launching cryptocurrency projects, supporting all blockchain networks. Our dedicated team of professionals rigorously evaluates each project, ensuring only high-potential, compliant ventures are approved for listing. 
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-8 pt-2"
          >
            {[
              { v: "200+", l: "Projects Launched" },
              { v: "$42M+", l: "Total Raised" },
              { v: "98%", l: "Success Rate" },
            ].map(({ v, l }) => (
              <div key={l}>
                <div style={{ fontFamily: "'Arial Black', sans-serif", fontWeight: 900, fontSize: "1.6rem", color: "#eab308" }}>{v}</div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{l}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.52 }}
          >
           <button
  className="relative group overflow-hidden transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(234,179,8,0.3)]"
  style={{
    // Wahi gold gradient jo image se match karta hai
    background: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
    color: "#000",
    // Aapke project ki main font family (Space Grotesk/Inter) yahan apply hogi
    fontFamily: "'Space Grotesk', 'Inter', 'Arial Black', sans-serif",
    fontWeight: 900,
    fontSize: "0.9rem",
    letterSpacing: "0.1em",
    padding: "14px 40px",
    // Wahi signature diagonal shape (Top-Left aur Bottom-Right round)
    borderRadius: "40px 4px 40px 4px", 
    border: "none",
    cursor: "pointer",
    textTransform: "uppercase",
  }}
>
  {/* Text layer */}
  <span className="relative z-10"> Launchpad</span>

  {/* Subtle shine effect on hover */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" 
       style={{ transition: '0.5s' }} />
</button>
          </motion.div>
        </div>
      </div>

      {/* Scroll-up button (bottom right, like in image) */}
      <motion.button
        className="absolute bottom-8 right-8 w-12 h-12 rounded-full border border-[#eab308]/60 flex items-center justify-center"
        style={{ background: "rgba(234,179,8,0.12)", color: "#eab308" }}
        whileHover={{ scale: 1.1, background: "rgba(234,179,8,0.25)" }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 14V4M9 4L4 9M9 4L14 9" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.button>
    </section>
  );
};

export default TRTLaunchpad;