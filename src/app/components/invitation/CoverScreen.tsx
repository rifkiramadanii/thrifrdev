"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MailOpen } from "lucide-react";
import { GuestData } from "@/app/types/invitation";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

interface CoverScreenProps {
  isOpened: boolean;
  guest: GuestData;
  onOpen: () => void;
}

export default function CoverScreen({ isOpened, guest, onOpen }: CoverScreenProps) {
  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 h-[100dvh] w-screen z-50 flex flex-col items-center justify-center bg-[#11100f] px-6"
        >
          <div className="absolute inset-0 opacity-20">
            <img src="https://cdn.jsdelivr.net/gh/rifkiramadanii/walimah-media/screen-v2.jpeg" alt="Cover" className="w-full h-full object-cover" />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col items-center text-center"
          >
            <motion.p variants={fadeUpElegant} className="font-sans text-xs tracking-[0.3em] uppercase text-[#b0a999] mb-6">
              The Wedding Of
            </motion.p>
            <motion.h1 variants={fadeUpElegant} className="font-playwrite text-5xl md:text-7xl mb-10 text-[#fdfcf5] font-light">
              Tuti &amp; Rifki
            </motion.h1>

            <motion.div variants={fadeUpElegant} className="mb-10 text-[#d1cbbd]">
              <p className="font-sans text-xs uppercase tracking-widest mb-2 text-[#8c8577]">
                Kepada Yth.
              </p>
              <p className="font-serif text-2xl md:text-3xl italic text-[#fdfcf5]">
                {guest.name}
              </p>
              {guest.quota && guest.quota > 1 && (
                <p className="font-sans text-[11px] tracking-widest uppercase text-[#8c8577] mt-2">
                  Berlaku untuk {guest.quota} Orang
                </p>
              )}
            </motion.div>

            <motion.button
              variants={fadeUpElegant}
              whileHover={{ scale: 1.05, backgroundColor: "#fdfcf5", color: "#11100f" }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpen}
              className="flex items-center gap-3 px-8 py-4 border border-[#36322d] text-[#fdfcf5] font-sans text-xs tracking-widest uppercase transition-colors rounded-full shadow-[0_0_40px_rgba(253,252,245,0.05)] hover:border-[#fdfcf5]"
            >
              <MailOpen size={16} />
              Buka Undangan
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}