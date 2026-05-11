import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
// Nayi Library Import
import Globe, { GlobeMethods } from "react-globe.gl";

// Map textures (Humein inki zaroorat padegi real look ke liye)
// Aap yeh images internet se download karke assets mein rakh sakte hain,
// ya phir directly URLs use kar sakte hain (jaise maine niche kiye hain).
const EARTH_DAY_URL = "//unpkg.com/three-globe/example/img/earth-blue-marble.jpg";
const EARTH_NIGHT_URL = "//unpkg.com/three-globe/example/img/earth-night.jpg";
const EARTH_TOPOLOGY_URL = "//unpkg.com/three-globe/example/img/earth-topology.png";

import caseWork from "@/assets/case-work.jpg";
import caseGoogle from "@/assets/case-google.jpg";
import caseMicrosoft from "@/assets/case-microsoft.jpg";
import caseHealth from "@/assets/case-health.jpg";
import automationBg from "@/assets/automation-bg.jpg";

const cases = [
  { title: "Work Flow", subtitle: "Xelora Workflow", desc: "Autonomous ecosystems that optimize enterprise operations without human intervention.", image: caseWork },
  { title: "Google Cloud", subtitle: "Cloud Automation", desc: "Self-healing cloud infrastructures powered by advanced machine learning models.", image: caseGoogle },
  { title: "Microsoft", subtitle: "Azure Synapse", desc: "Seamless AI integration for large-scale industrial data processing.", image: caseMicrosoft },
  { title: "UN Health", subtitle: "Bio-Automation", desc: "Revolutionizing diagnostics through real-time predictive patient analytics.", image: caseHealth },
  { title: "Core Labs", subtitle: "R&D Automation", desc: "Next-gen prototyping using generative AI and neural research.", image: automationBg },
];

const RealGlobe = ({ isInView }: { isInView: boolean }) => {
  const globeRef = useRef<GlobeMethods>();

  useEffect(() => {
    if (globeRef.current) {
      // Globe auto-rotation setup
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.7; // Speed adjust karein
      
      // Camera distance setup (taaki globe frame mein fit aaye)
      globeRef.current.pointOfView({ altitude: 2.0 });
    }
  }, []);

  return (
    <div className="w-[450px] h-[450px] relative rounded-full border border-white/[0.05] flex items-center justify-center overflow-hidden">
       {/* 3D Real Globe Instance */}
       <Globe
          ref={globeRef}
          width={440}
          height={440}
          backgroundColor="rgba(0,0,0,0)" // Transparent BG
          globeImageUrl={EARTH_NIGHT_URL}    // Night texture (automation vibe)
          bumpImageUrl={EARTH_TOPOLOGY_URL}  // Topology for depth
          backgroundImageUrl={undefined}     // No stars in container
          showAtmosphere={true}
          atmosphereColor="#facc15"         // Golden aura around globe
          atmosphereAltitude={0.15}
        />
        
        {/* Golden Overlay Glow (taaki purana interface se match kare) */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[#facc15]/10 to-transparent pointer-events-none" />
    </div>
  );
};

const CaseItem = ({ c, index }: { c: typeof cases[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <div ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      
      {/* 1. LAYER: Graphite Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1a1a1a_0%,#000000_100%)] opacity-80" />
      
      {/* 2. LAYER: Parallax BG Image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0 opacity-[0.15]">
        <img src={c.image} alt={c.title} className="w-full h-full object-cover grayscale brightness-50" />
      </motion.div> 

      {/* 3. LAYER: Scanning Line Effect */}
      <motion.div 
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[1px] bg-[#facc15]/20 z-10 shadow-[0_0_20px_#facc1533]"
      />

      {/* 4. LAYER: HUD Grid */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: `linear-gradient(#facc15 0.5px, transparent 0.5px), linear-gradient(90deg, #facc15 0.5px, transparent 0.5px)`, backgroundSize: '80px 80px' }} 
      />

      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center">
        
        <div className="text-left space-y-8">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            className="flex items-center gap-4"
          >
            <div className="flex gap-1.5">
               {[...Array(3)].map((_, i) => (
                 <motion.div 
                   key={i}
                   animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                   transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                   className="w-1 h-1 bg-[#facc15] rounded-full shadow-[0_0_8px_#facc15]" 
                 />
               ))}
            </div>
            <span className="font-mono text-[10px] tracking-[0.6em] uppercase text-[#facc15]/80">
              {c.subtitle}
            </span>
          </motion.div>

          <motion.h3
            initial={{ y: 40, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            className="text-7xl md:text-[7rem] font-bold tracking-tight leading-[0.80] text-white"
          >
            {c.title}<span className="text-[#facc15]">_</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-[#999999] text-lg max-w-sm font-normal leading-relaxed border-l border-[#facc15]/40 pl-8"
          >
            {c.desc}
          </motion.p>
        </div>

        {/* Right Side: *UPDATE* Real 3D Globe */}
        <div className="hidden lg:flex justify-end relative">
           {/* Humein isse alag component banana pada taaki ref handle ho sake */}
           <RealGlobe isInView={inView} />
           
           {/* Floating HUD Stats (Maintained) */}
           <div className="absolute bottom-10 right-0 space-y-3 font-mono text-[9px] text-[#facc15]/40 text-right">
              <div className="flex items-center justify-end gap-3">
                <span>CORE_TEMP: 32°C</span>
                <div className="w-12 h-1 bg-white/5 overflow-hidden"><div className="w-2/3 h-full bg-[#facc15]/50"/></div>
              </div>
              <p>ENCRYPTION: 256_BIT</p>
              <p>UI_STATUS: OPTIMIZED</p>
           </div>
        </div>
      </div>

      {/* Background Index */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:block">
         <span className="text-white/[0.02] text-[25rem] font-black select-none leading-none tracking-tighter">
            0{index + 1}
         </span>
      </div>
    </div>
  );
};

const CaseStudies = () => {
  return (
    <section id="case-studies" className="bg-[#0a0a0a]">
      {cases.map((c, i) => (
        <CaseItem key={i} c={c} index={i} />
      ))}
    </section>
  );
};

export default CaseStudies;