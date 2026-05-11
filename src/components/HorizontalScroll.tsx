import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import automationBg from "@/assets/automation-bg.jpg"; 

const services = [
  {
    title: "Product & Platform",
    desc: "Xelora Tech builds AI-driven products and platforms that scale with your business needs. From concept to deployment, we handle it all.",
    cta: "Explore Products",
    tag: "SYS_BUILD"
  },
  {
    title: "Data & AI",
    desc: "Unlock the power of your data with our advanced analytics and machine learning solutions. Turn raw data into actionable insights.",
    cta: "Learn More",
    tag: "INTEL_CORE"
  },
  {
    title: "Cloud Infrastructure",
    desc: "Modern cloud architecture designed for performance, reliability, and security. We migrate, optimize, and manage your cloud.",
    cta: "View Solutions",
    tag: "CLOUD_NODE"
  },
  {
    title: "Automation & RPA",
    desc: "Streamline workflows with intelligent automation. Reduce manual tasks and increase efficiency across your organization.",
    cta: "Get Started",
    tag: "AUTO_FLOW"
  },
  {
    title: "Cybersecurity",
    desc: "Protect your digital assets with our comprehensive security solutions. From threat detection to compliance management.",
    cta: "Secure Now",
    tag: "SEC_SHIELD"
  },
   
];

const HorizontalScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(services.length - 1) * 45}%`]);

  return (
    <section id="what-we-do" ref={containerRef} style={{ height: `${services.length * 100}vh` }} className="relative bg-[#000000]">
      <div className="sticky top-0 h-screen overflow-hidden">
        
        {/* Subtle Navy Grid Background */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(#1e40af 0.5px, transparent 0.5px)`, backgroundSize: '40px 40px' }} />

        {/* Section header */}
        <div className="absolute top-5 left-6 md:left-16 z-20">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="font-mono text-[10px] tracking-[0.5em] uppercase text-[#facc15] mb-2"
          >
             CORE_CAPABILITIES
          </motion.p>
          <h2 className="font-display text-4xl md:text-7xl font-black text-white tracking-tighter uppercase italic">
            Our <span className="text-[#facc15]">Services</span>
          </h2>
        </div>

        {/* Horizontal cards container */}
        <motion.div style={{ x }} className="flex h-full items-center pt-28 pl-6 md:pl-16">
          {services.map((service, i) => (
            <div key={i} className="relative h-full min-w-[85vw] md:min-w-[55vw] flex items-center pr-12">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="relative w-full max-w-4xl min-h-[500px] flex flex-col justify-center p-10 md:p-20 border border-[#1e40af]/20 bg-[#050505] overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,1)]"
              >
                {/* Background Image with Deep Contrast */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={automationBg}
                    alt={service.title}
                    className="w-full h-full object-cover opacity-10 group-hover:opacity-20 grayscale transition-all duration-1000 scale-110 group-hover:scale-100"
                  />
                  {/* Navy to Black Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#000000] via-transparent to-[#1e40af]/10" />
                </div>

                <div className="relative z-10">
                  {/* Golden Tag */}
                  <div className="font-mono text-[9px] text-[#facc15] tracking-[0.3em] mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#facc15] rounded-full animate-pulse" />
                    {service.tag}
                  </div>

                  {/* Big Transparent Number */}
                  <span className="font-black text-[12rem] text-white/[0.03] absolute -top-24 -left-10 select-none group-hover:text-[#facc15]/5 transition-colors">
                    0{i + 1}
                  </span>
                  
                  <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter group-hover:text-[#facc15] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-[#999999] text-base md:text-lg max-w-xl leading-relaxed mb-10 border-l border-[#1e40af]/30 pl-8 group-hover:border-[#facc15]">
                    {service.desc}
                  </p>
                  
                  <motion.button
                    whileHover={{ x: 10 }}
                    className="group/btn flex items-center gap-4 px-0 text-[#facc15] font-mono text-[11px] tracking-[0.4em] uppercase"
                  >
                    <span>{service.cta}</span>
                    <span className="h-[1px] w-12 bg-[#facc15] group-hover/btn:w-20 transition-all" />
                  </motion.button>
                </div>

                {/* Corner Accents */}
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#1e40af]/20 group-hover:border-[#facc15]/40 transition-colors" />
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1e40af]/20 to-transparent" />
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HorizontalScroll;