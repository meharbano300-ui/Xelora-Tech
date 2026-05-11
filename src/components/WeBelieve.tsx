import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import cubeGlow from "@/assets/cube-glow.jpg";

const WeBelieve = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  return (
    // BG strictly Pure Black (#000000)
    <section id="we-believe" ref={ref} className="relative py-32 px-6 md:px-12 overflow-hidden bg-[#000000]">
      
      {/* Background Decor - Navy & Gold Premium Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        {/* Navy Blue Depth */}
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-[#1e40af]/10 blur-[140px] rounded-full" />
        {/* Golden Subsurface Glow */}
        <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-[#facc15]/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Animated Visual Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
          animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex-shrink-0 z-10"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Rotating Outer Border - Now Golden (was cyan) */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#facc15]/20 via-transparent to-[#facc15]/20 rounded-full animate-spin-slow opacity-30" />
            
            {/* Golden Technical Border */}
            <div className="absolute -inset-1 border border-[#facc15]/30 rounded-2xl opacity-100 shadow-[0_0_40px_rgba(250,204,21,0.1)]" />
            
            {/* Main Image Wrapper - Color Conversion Applied Here */}
            <div className="absolute inset-0 bg-[#0a0a0a]/60 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden group">
              <img
                src={cubeGlow}
                alt="AI Cube"
                // Image opacity set to full, then gold blended over it
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 animate-float"
              />
              {/* GOLD COLOR BLEND OVERLAY - Converts cyan texture to golden */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#facc15] via-[#facc15]/50 to-transparent mix-blend-color opacity-90" />
              
              {/* Dark Gradient Overlay for Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 to-transparent" />
            </div>

            {/* Floating particles - Gold & Navy */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#facc15]/20 blur-xl animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#1e40af]/15 blur-2xl animate-pulse delay-700" />
          </div>
        </motion.div>

        {/* Text content */}
        <div className="flex-1 relative z-10">
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            {/* Golden Marker */}
            <span className="w-8 h-[1px] bg-[#facc15]"></span>
            <p className="font-mono text-[10px] tracking-[0.5em] uppercase text-[#facc15]/80">
              Our_Philosophy
            </p>
          </motion.div>

          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl font-bold mb-10 leading-tight text-white tracking-tighter"
          >
            We <span className="text-[#facc15]">Believe</span><span className="text-[#1e40af]">_</span>
          </motion.h2>

          <div className="space-y-6">
            {[
              "Innovation is not just about technology, it's about transforming how people work and live.",
              "Every challenge is an opportunity to create something extraordinary with AI.",
              "The future belongs to those who embrace intelligent automation today.",
            ].map((text, i) => (
              <motion.div
                key={i}
                initial={{ x: 30, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.2 }}
                className="flex gap-4 group"
              >
                {/* Visual marker - Golden dot */}
                <div className="mt-3 w-1.5 h-1.5 rounded-full bg-[#facc15]/30 group-hover:bg-[#facc15] transition-colors flex-shrink-0 shadow-[0_0_5px_#facc15]" />
                
                <p className="text-lg md:text-xl text-[#999999] leading-relaxed group-hover:text-white transition-colors duration-300 font-light border-l border-[#1e40af]/20 pl-6 group-hover:border-[#facc15]/50">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Decorative faint text - Ghost XELORA */}
          <div className="absolute -bottom-10 -right-10 font-display text-[120px] font-bold text-white/[0.02] select-none pointer-events-none hidden lg:block tracking-tighter">
            Xelora
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeBelieve;