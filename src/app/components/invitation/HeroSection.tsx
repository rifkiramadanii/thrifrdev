"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { elegantEase } from "@/app/lib/animations";

interface HeroSectionProps {
  isOpened: boolean;
}

export default function HeroSection({ isOpened }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Paksa properti native DOM agar terbaca oleh iOS Safari
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      video.play().catch(() => {
        // Jika diblokir (misal Low Power Mode), tunggu sentuhan pertama user
      });
    };

    tryPlay();

    const onUserInteract = () => {
      tryPlay();
      window.removeEventListener("touchstart", onUserInteract);
      window.removeEventListener("click", onUserInteract);
    };

    window.addEventListener("touchstart", onUserInteract, { passive: true });
    window.addEventListener("click", onUserInteract);

    return () => {
      window.removeEventListener("touchstart", onUserInteract);
      window.removeEventListener("click", onUserInteract);
    };
  }, [isOpened]); // Coba putar ulang saat tombol "Buka Undangan" diklik

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#11100f]">
      <motion.div
        animate={isOpened ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 w-full h-full origin-center pointer-events-none select-none"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          preload="auto"
          className="w-full h-full object-cover opacity-50 pointer-events-none"
        >
          <source
            src="https://cdn.jsdelivr.net/gh/rifkiramadanii/walimah-media/hero-bg.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#11100f]/80 via-transparent to-[#11100f] pointer-events-none" />

      {isOpened && (
        <div className="relative z-10 w-full h-full flex flex-col justify-start pt-16 md:pt-24 px-6 md:px-16 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 1, ease: elegantEase }}
          >
            <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-sans text-[#d1cbbd]">
              The Wedding Of
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.5, ease: elegantEase }}
              className="w-12 h-[1px] bg-[#d1cbbd]/40 mt-4 origin-left"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 0.8, ease: elegantEase }}
            className="w-full overflow-hidden flex items-center mt-8 md:mt-12"
          >
            <motion.div
              className="flex whitespace-nowrap items-center text-[#fdfcf5]"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            >
              {[...Array(4)].map((_, i) => (
                <h1 key={i} className="font-playwrite text-6xl md:text-[9rem] drop-shadow-2xl mx-6 md:mx-12 flex-shrink-0 leading-tight py-4">
                  Tuti <span className="text-4xl md:text-7xl font-sans mx-4 md:mx-8 font-light text-[#b0a999]">&amp;</span> Rifki
                  <span className="text-[#36322d] text-3xl mx-8 md:mx-16 font-sans">•</span>
                </h1>
              ))}
            </motion.div>
          </motion.div>

          <div className="w-full flex flex-col md:flex-row justify-between items-start gap-8 mt-8 md:mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 1.4, ease: elegantEase }}
              className="max-w-xs md:max-w-md"
            >
              <p className="font-serif text-sm md:text-base text-[#e8e4d9] leading-relaxed italic drop-shadow-md">
                &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri...&rdquo;
              </p>
              <p className="font-sans text-[10px] md:text-xs tracking-widest text-[#8c8577] uppercase mt-3">
                (QS. Ar-Rum: 21)
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 1.2, ease: elegantEase }}
              className="text-left md:text-right"
            >
              <p className="font-sans text-sm md:text-lg tracking-[0.3em] text-[#fdfcf5] uppercase">
                Sabtu
              </p>
              <p className="font-sans text-xs md:text-sm tracking-widest text-[#b0a999] mt-2">
                9 Januari 2027
              </p>
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
}