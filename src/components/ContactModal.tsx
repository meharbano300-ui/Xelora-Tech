import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const ContactModal = ({ open, onClose }: ContactModalProps) => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop - Strictly Dark & Blurred */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25 }}
            // Shadow added as requested: Intense Golden Glow
            className="relative w-full max-w-lg bg-[#050505] border border-[#facc15]/20 rounded-none p-10 shadow-[0_0_50px_rgba(250,204,21,0.15)]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#999999] hover:text-[#facc15] transition-colors"
            >
              <X size={24} strokeWidth={1} />
            </button>

            {/* Header with Golden Gradient */}
            <h2 className="font-display text-4xl font-black mb-2 bg-gradient-to-r from-[#facc15] via-[#fbbf24] to-[#facc15] bg-clip-text text-transparent italic tracking-tighter">
              Let's Talk
            </h2>
            <p className="text-[#999999] font-mono text-[10px] tracking-widest uppercase mb-8">
              INITIALIZING COLLABORATION
            </p>

            {!submitted ? (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="YOUR NAME"
                    required
                    className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-none font-mono text-[11px] tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#facc15]/50 transition-all"
                  />
                  <input
                    type="email"
                    placeholder="EMAIL ADDRESS"
                    required
                    className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-none font-mono text-[11px] tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#facc15]/50 transition-all"
                  />
                  <textarea
                    placeholder="TELL US ABOUT THE PROJECT"
                    rows={4}
                    required
                    className="w-full px-5 py-4 bg-white/[0.03] border border-white/10 rounded-none font-mono text-[11px] tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#facc15]/50 transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(250,204,21,0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-[#facc15] text-black font-display font-black tracking-[0.2em] uppercase text-xs rounded-none hover:brightness-110 transition-all"
                >
                  Send Message
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 border border-[#facc15] flex items-center justify-center mx-auto mb-6">
                   <div className="text-[#facc15] text-2xl">✓</div>
                </div>
                <p className="text-white font-display text-2xl font-bold tracking-tight">TRANSMISSION SENT</p>
                <p className="text-[#999999] font-mono text-[10px] mt-4 tracking-[0.3em] uppercase">We'll respond to your protocol shortly.</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;