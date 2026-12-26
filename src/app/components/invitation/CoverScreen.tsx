"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
          className="fixed inset-0 h-[100dvh] w-screen z-50 flex flex-col items-center justify-center bg-[#11100f] px-6 overflow-hidden"
        >
          {/* Background tetap sama */}
          <div className="absolute inset-0 opacity-20 pointer-events-none select-none">
            <img
              src="https://cdn.jsdelivr.net/gh/rifkiramadanii/walimah-media/screen-v2.jpeg"
              alt="Cover"
              className="w-full h-full object-cover"
            />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 w-full max-w-md flex flex-col items-center text-center"
          >
            {/* Eyebrow dengan aksen hairline */}
            <motion.div
              variants={fadeUpElegant}
              className="flex items-center gap-4 mb-5"
            >
              <span className="w-8 h-[1px] bg-[#d1cbbd]/30" />
              <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-[#b0a999]">
                The Wedding Of
              </p>
              <span className="w-8 h-[1px] bg-[#d1cbbd]/30" />
            </motion.div>

            {/* Nama Mempelai */}
            <motion.h1
              variants={fadeUpElegant}
              className="font-playwrite text-6xl sm:text-7xl md:text-8xl mb-12 text-[#fdfcf5] leading-none drop-shadow-lg"
            >
              Tuti
              <span className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#d1cbbd] mx-3 font-light">
                &amp;
              </span>
              Rifki
            </motion.h1>

            {/* Blok Nama Tamu ala Editorial Stationery */}
            <motion.div
              variants={fadeUpElegant}
              className="w-full max-w-xs border-y border-[#d1cbbd]/20 py-6 px-4 mb-12"
            >
              <p className="font-sans text-[9px] uppercase tracking-[0.45em] mb-3 text-[#8c8577]">
                Kepada Yth.
              </p>
              <p className="font-serif text-2xl sm:text-3xl italic font-light tracking-wide text-[#fdfcf5] leading-snug">
                {guest.name}
              </p>
              {guest.quota && guest.quota > 1 && (
                <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#8c8577] mt-3">
                  Berlaku untuk {guest.quota} Orang
                </p>
              )}
            </motion.div>

            {/* Button Sharp Editorial Frame dengan Efek Sweep */}
            <motion.button
              variants={fadeUpElegant}
              whileTap={{ scale: 0.97 }}
              onClick={onOpen}
              className="group relative inline-flex items-center gap-4 px-9 py-4 border border-[#d1cbbd]/40 text-[#fdfcf5] font-sans text-[10px] tracking-[0.35em] uppercase overflow-hidden transition-colors duration-500 hover:border-[#fdfcf5] cursor-pointer"
            >
              {/* Efek isian warna dari kiri ke kanan */}
              <span className="absolute inset-0 bg-[#fdfcf5] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

              <span className="relative z-10 group-hover:text-[#11100f] transition-colors duration-500">
                Buka Undangan
              </span>
              <ArrowRight
                size={14}
                className="relative z-10 text-[#d1cbbd] group-hover:text-[#11100f] group-hover:translate-x-1 transition-all duration-500"
              />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}