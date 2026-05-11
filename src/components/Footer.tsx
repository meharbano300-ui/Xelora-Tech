import { motion } from "framer-motion";

const Footer = () => {
  return (
    // BG strictly Pure Black, height reduced from py-20 to py-10
    <footer className="relative border-t border-[#1e40af]/20 bg-[#000000] py-10 px-6 md:px-12 overflow-hidden">
      
      {/* Golden Scanning Line (Image 4/5 vibe) */}
      <motion.div 
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-[#facc15] to-transparent opacity-50" 
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-2xl font-bold tracking-tighter"
            >
              <span className="text-[#facc15]">XELORA </span>
              <span className="text-white">TECH</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              // Subtle gray for text as per Image 4 sub-text
              className="text-[#999999] mt-4 text-[12px] leading-relaxed font-mono"
            >
              Transforming businesses through intelligent AI automation.
            </motion.p>
          </div>

          {/* Links Layout Maintained */}
          {[
            { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
            { title: "Services", links: ["AI Solutions", "Automation", "Cloud", "Security"] },
            { title: "Connect", links: ["LinkedIn", "Twitter", "GitHub", "Contact"] },
          ].map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              {/* Titles in Golden with very subtle navy glow */}
              <h4 className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#facc15] mb-6">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-[#999999] hover:text-white hover:pl-2 transition-all duration-300 text-[13px] border-l border-transparent hover:border-[#1e40af]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          // Very subtle navy border
          className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-[#1e40af]/10"
        >
          <p className="text-[#999999] font-mono text-[10px] tracking-widest">
            © 2026 XELORA TECH. All Rights Reserved
          </p>
          
          <div className="flex items-center gap-2 mt-4 md:mt-0">
             <div className="w-1.5 h-1.5 bg-[#facc15] rounded-full animate-pulse shadow-[0_0_8px_#facc15]" />
             <p className="text-[#999999] font-mono text-[10px] uppercase">
                Core: <span className="text-white">AI Automation Company</span>
             </p>
          </div>
        </motion.div>
      </div>

      {/* Ghost text for depth background */}
      <div className="absolute -bottom-10 -right-10 opacity-[0.02] pointer-events-none select-none">
        <h2 className="text-[12rem] font-black text-white">XELORA</h2>
      </div>
    </footer>
  );
};

export default Footer;