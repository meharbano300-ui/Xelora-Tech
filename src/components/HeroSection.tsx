import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import cubeGlow from "@/assets/cube-glow.jpg";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const cubeScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.5, 3]);
  const cubeOpacity = useTransform(scrollYProgress, [0.6, 1], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    // BG strictly Pure Black
    <section ref={ref} className="relative h-[200vh] bg-[#000000]">
      {/* Sticky container */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        {/* Background - Darkened for high contrast */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0"
        >
          <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          {/* Deep Navy to Black Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#1e40af]/5 to-[#000000]" />
        </motion.div>

        {/* Rotating Cube - Industrial Gold & Navy Style */}
        <motion.div
          style={{ scale: cubeScale, opacity: cubeOpacity }}
          className="relative z-10"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 relative animate-spin-slow" style={{ perspective: "1000px", transformStyle: "preserve-3d" }}>
            {/* Cube faces - Using Golden borders and very faint Navy glass effect */}
            {[
              "translateZ(128px)",
              "rotateY(90deg) translateZ(128px)",
              "rotateY(180deg) translateZ(128px)",
              "rotateY(-90deg) translateZ(128px)",
              "rotateX(90deg) translateZ(128px)",
              "rotateX(-90deg) translateZ(128px)"
            ].map((transform, i) => (
              <div 
                key={i}
                className="absolute inset-0 border border-[#facc15]/50 bg-[#0a0a0a]/80 backdrop-blur-sm"
                style={{ transform }}
              >
                {/* Tech lines inside cube faces */}
                <div className="absolute inset-2 border-[0.5px] border-[#1e40af]/60 opacity-70" />
              </div>
            ))}
          </div>

          {/* Golden Glow image behind cube */}
          <img
            src={cubeGlow}
            alt=""
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] opacity-40 blur-2xl -z-10 mix-blend-screen"
          />
        </motion.div>

        {/* Hero text */}
        <div className="absolute bottom-24 left-0 right-0 text-center z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
             <span className="h-[1px] w-8 bg-[#facc15]/50" />
             <p className="font-mono text-[10px] tracking-[0.6em] uppercase text-[#facc15]">
                AUTOMATION AGENCY 
             </p>
             <span className="h-[1px] w-8 bg-[#facc15]/50" />
          </motion.div>

       <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.7, duration: 0.8 }}
  // Tailwind classes basic styling ke liye
  className="font-display text-6xl md:text-8xl lg:text-9xl font-black text-[#facc15] tracking-tighter"
  // Multi-layered Golden Shadow using Inline CSS (Ye paka kaam karega)
  style={{
    textShadow: `
      0 0 10px rgba(250,204,21, 1),   /* Tight glow - Full Opacity */
      0 0 25px rgba(250,204,21, 0.1), /* Halo - Mid Opacity */
      0 0 50px rgba(216,156,0, 0.1)   /* Soft Bleed - Lower Opacity */
    `,
  }}
>
  XELORA <span className="text-[#facc15] italic"> TECH</span> 
</motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-6 text-[#999999] text-sm md:text-base max-w-lg mx-auto font-light leading-relaxed px-6"
          >
            Transforming businesses through <span className="text-white">intelligent automation</span> and high-precision AI solutions. Optimized for the future.
          </motion.p>
        </div>

        {/* Industrial Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[8px] text-[#facc15]/40 tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border border-[#facc15]/20 rounded-full flex justify-center pt-1.5">
            <div className="w-1 h-1.5 bg-[#facc15] rounded-full shadow-[0_0_8px_#facc15]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;