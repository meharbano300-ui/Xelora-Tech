import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import ContactModal from "./ContactModal";

const menuItems = [
  { label: "What We Are", href: "#what-we-are" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "We Believe", href: "#we-believe" },
  { label: "Our Work", href: "#case-studies" },
  { label: "Partners", href: "#partners" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        // BG strictly Pure Black with very subtle golden border
        className="fixed top-0 left-0 w-full z-50 bg-[#000000]/90 backdrop-blur-md border-b border-[#facc15]/10"
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-4">
          {/* Logo + Menu toggle */}
          <div className="flex items-center gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-display text-2xl font-bold tracking-tight"
            >
              {/* Golden Gradient Text  */}
              <span className="bg-gradient-to-r from-[#facc15] via-[#fbbf24] to-[#facc15] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]">
                XELORA
              </span>
              <span className="text-white"> TECH</span>
            </motion.div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="font-mono text-[12px] tracking-[0.4em] uppercase text-[#999999] hover:text-[#facc15] transition-colors flex items-center gap-2"
            >
              <span className={`w-2 h-2 rounded-full ${menuOpen ? 'bg-[#facc15] animate-pulse' : 'bg-white/20'}`} />
              {menuOpen ? "CLOSE_FILE" : "OPEN_MENU"}
            </button>
          </div>

          {/* Let's Talk - Golden Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(250,204,21,0.2)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setContactOpen(true)}
            // Golden border and text
            className="px-6 py-2 border border-[#facc15]/50 text-[#facc15] font-display text-[10px] tracking-[0.2em] uppercase hover:bg-[#facc15] hover:text-black transition-all duration-300 rounded-none italic font-bold"
          >
            Let's Talk
          </motion.button>
        </div>

        {/* Horizontal Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              // Dark background for dropdown
              className="overflow-hidden border-t border-white/5 bg-[#050505]"
            >
              <div className="flex items-center gap-0 px-6 md:px-12">
                {menuItems.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    onClick={() => setMenuOpen(false)}
                    // Subtle golden hover effect
                    className="px-8 py-5 font-mono text-[10px] tracking-widest uppercase text-[#999999] hover:text-[#facc15] hover:bg-white/[0.02] transition-all duration-300 border-r border-white/5 last:border-r-0"
                  >
                    <span className="text-[#facc15]/40 mr-2">0{i + 1}.</span>
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default Header;