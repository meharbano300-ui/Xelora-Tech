import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const ideas = [
  { title: "Xelora Networks", desc: "Building self-learning architecture for autonomous decision making.", tag: "AI_CORE" },
  { title: "RPA 2.0", desc: "Beyond scripts: Intelligent process automation with cognitive capabilities.", tag: "AUTOMATION" },
  { title: "Predictive Analytics", desc: "Forecasting market shifts with 99.9% precision using deep learning.", tag: "DATA_ENGINE" },
  { title: "LLM Fine-tuning", desc: "Domain-specific large language models tailored for your enterprise.", tag: "GEN_AI" },
  { title: "Edge Computing", desc: "Real-time AI processing at the source for zero-latency operations.", tag: "HARDWARE" },
];

const IdeasSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-50%"]);

  return (
    // BG strictly #000000 (Pure Black)
    <section 
      ref={containerRef} 
      className="py-32 overflow-hidden bg-[#000000] relative"
    >
      {/* 1. LAYER: Graphite Grid (Strictly dark, subtle navy blue tint only on lines) */}
      <div className="absolute inset-0 opacity-[0.07]" 
           style={{ 
             backgroundImage: `linear-gradient(#1e40af 0.5px, transparent 0.5px), linear-gradient(90deg, #1e40af 0.5px, transparent 0.5px)`, 
             backgroundSize: '80px 80px' 
           }} 
      />

      {/* 2. LAYER: Golden Radar Scans (Automation feel) */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/2 -left-1/4 w-[1000px] h-[1000px] border border-[#facc15]/5 rounded-full pointer-events-none"
      />

      <div className="px-6 md:px-12 mb-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-2 h-2 bg-[#facc15] shadow-[0_0_10px_#facc15]" />
          <p className="font-mono text-[10px] tracking-[0.6em] uppercase text-[#facc15]">
            Xelora_Core_Initiated
          </p>
        </motion.div>
        
        <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none">
          BIG <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#facc15] to-[#854d0e]">IDEAS</span><span className="text-[#1e40af]">_</span>
        </h2>
      </div>

      {/* Horizontal Machine Cards */}
      <motion.div style={{ x }} className="flex gap-10 px-6">
        {ideas.map((idea, i) => (
          <motion.div
            key={i}
            className="min-w-[400px] md:min-w-[550px] p-12 border border-white/5 bg-[#0a0a0a] rounded-none relative group"
          >
            {/* Top Bar Accent */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1e40af]/50 to-transparent" />
            
            {/* Right Side Golden ID */}
            <div className="absolute top-8 right-8 font-mono text-[10px] text-[#facc15]/40 text-right">
              CyberFlow AI{i + 1}<br/>
              Digital agency
            </div>

            <div className="mb-16">
              <span className="text-[#1e40af] font-mono text-[9px] tracking-widest px-3 py-1 border border-[#1e40af]/30 uppercase">
                {idea.tag}
              </span>
            </div>

            <h3 className="text-4xl font-bold text-white mb-6 group-hover:text-[#facc15] transition-colors">
              {idea.title}
            </h3>
            
            <p className="text-gray-500 font-normal leading-relaxed mb-10 max-w-sm">
              {idea.desc}
            </p>

            <div className="flex items-center justify-between">
              <button className="text-[#facc15] font-mono text-[10px] tracking-[0.4em] uppercase border-b border-[#facc15]/0 hover:border-[#facc15] transition-all pb-1">
                Initialize_Task
              </button>
              
              {/* Card Index Number (Image 4 style) */}
              <span className="text-white/5 font-black text-8xl absolute bottom-4 right-8 pointer-events-none group-hover:text-[#1e40af]/10 transition-colors">
                0{i + 1}
              </span>
            </div>

            {/* Glowing Golden Corner on Hover */}
            <div className="absolute bottom-0 left-0 w-1 h-0 bg-[#facc15] group-hover:h-full transition-all duration-700 shadow-[0_0_15px_#facc15]" />
          </motion.div>
        ))}
      </motion.div>

     
    </section>
  );
};

export default IdeasSection;