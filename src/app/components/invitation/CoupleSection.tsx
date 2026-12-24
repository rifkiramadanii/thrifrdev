"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

export default function CoupleSection() {
  const coupleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: coupleScroll } = useScroll({
    target: coupleRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(coupleScroll, [0, 1], [1, 1.2]);
  const photoParallaxY = useTransform(coupleScroll, [0, 1], [35, -35]);
  const nameParallaxY = useTransform(coupleScroll, [0, 1], [-25, 25]);
  const captionParallaxY = useTransform(coupleScroll, [0, 1], [-15, 25]);

  return (
    <section
      ref={coupleRef}
      className="py-32 px-6 md:px-20 max-w-7xl mx-auto relative overflow-hidden bg-[#11100f]"
    >
      {/* MAGAZINE MASTHEAD */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="mb-24 md:mb-32 w-full"
      >
        <motion.div
          variants={fadeUpElegant}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#36322d] py-3 mb-10 font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577]"
        >
          <span>Section 02 — Portrait &amp; Lineage</span>
          <span className="hidden sm:inline text-[#36322d]">•</span>
          <span>Two Souls, One Journey</span>
          <span className="hidden sm:inline text-[#36322d]">•</span>
          <span>Vol. 01 / 2027</span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <motion.div variants={fadeUpElegant} className="md:col-span-8">
            <h2 className="font-playwrite text-5xl sm:text-6xl md:text-7xl text-[#fdfcf5] leading-none">
              The Beloved
            </h2>
          </motion.div>
          <motion.div
            variants={fadeUpElegant}
            className="md:col-span-4 md:text-right border-l md:border-l-0 md:border-r border-[#36322d] pl-4 md:pl-0 md:pr-4"
          >
            <p className="font-serif italic text-sm md:text-base text-[#b0a999] leading-relaxed">
              &ldquo;Sebuah kisah tentang dua nama yang dipertemukan oleh waktu, dipersatukan oleh restu.&rdquo;
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* SPREAD 01: THE BRIDE */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10 items-center mb-32 md:mb-44 relative">
        <motion.div
          style={{ y: photoParallaxY }}
          className="md:col-span-6 lg:col-span-5 relative flex items-end gap-4 will-change-transform"
        >
          <motion.div
            style={{ y: captionParallaxY }}
            className="hidden sm:flex flex-col items-center justify-between h-72 pb-2 select-none"
          >
            <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#8c8577] [writing-mode:vertical-rl] rotate-180">
              FIG. 01 — PORTRAIT OF THE BRIDE
            </span>
            <span className="w-[1px] h-16 bg-[#36322d]" />
          </motion.div>

          <div className="relative w-full aspect-[3/4] bg-[#181715] overflow-hidden border border-[#36322d]/80 group shadow-2xl">
            <motion.img
              style={{ scale: imageScale }}
              src="https://cdn.jsdelivr.net/gh/rifkiramadanii/walimah-media/bride-v2.jpg"
              alt="Tuti Harianti"
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 filter grayscale-[25%] group-hover:grayscale-0 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11100f]/60 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-4 right-4 font-sans text-[10px] tracking-[0.3em] text-[#fdfcf5]/80 bg-[#11100f]/70 backdrop-blur-sm px-3 py-1 border border-[#36322d]">
              P. 01
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpElegant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="md:col-span-6 lg:col-span-7 md:pl-8 lg:pl-14 flex flex-col justify-center"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-serif italic text-xl text-[#8c8577]">01.</span>
            <span className="w-12 h-[1px] bg-[#36322d]" />
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#b0a999]">The Bride</span>
          </div>

          <motion.h3
            style={{ y: nameParallaxY }}
            className="font-serif text-6xl sm:text-7xl lg:text-8xl text-[#fdfcf5] italic leading-[0.95] mb-4 md:-ml-16 lg:-ml-24 relative z-20 drop-shadow-[0_4px_24px_rgba(17,16,15,0.9)] will-change-transform"
          >
            Tuti.
          </motion.h3>

          <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-[#d1cbbd] mb-8">
            Tuti Harianti, S.Hum.
          </p>

          <div className="w-full h-[1px] bg-[#36322d] mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] text-[#8c8577] uppercase mb-2">
                Lineage / Putri Dari
              </p>
              <p className="font-serif text-lg text-[#fdfcf5] leading-relaxed">
                Alm. Bapak Sudirman <br />
                <span className="text-[#8c8577] italic text-base">&amp;</span> Ibu Nurafni
              </p>
            </div>
            <div className="sm:border-l sm:border-[#36322d]/70 sm:pl-6 flex flex-col justify-between">
              <p className="font-sans text-[10px] tracking-[0.3em] text-[#8c8577] uppercase mb-2">
                Social Journal
              </p>
              <a
                href="https://instagram.com/tuti_harianti23"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 w-fit py-2 px-4 border border-[#36322d] hover:border-[#fdfcf5] hover:bg-[#fdfcf5] hover:text-[#11100f] text-[#d1cbbd] transition-all duration-500"
              >
                <span className="font-sans text-[11px] tracking-[0.2em] uppercase">@tuti_harianti23</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* EDITORIAL RULE */}
      <div className="w-full flex items-center justify-center gap-6 mb-32 md:mb-44">
        <div className="h-[1px] flex-1 bg-[#36322d]/60" />
        <span className="font-serif italic text-2xl text-[#8c8577]">&amp;</span>
        <div className="h-[1px] flex-1 bg-[#36322d]/60" />
      </div>

      {/* SPREAD 02: THE GROOM */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10 items-center relative">
        <motion.div
          variants={fadeUpElegant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="md:col-span-6 lg:col-span-7 md:pr-8 lg:pr-14 flex flex-col justify-center order-2 md:order-1 md:text-right md:items-end"
        >
          <div className="flex items-center gap-4 mb-6 md:flex-row-reverse">
            <span className="font-serif italic text-xl text-[#8c8577]">02.</span>
            <span className="w-12 h-[1px] bg-[#36322d]" />
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#b0a999]">The Groom</span>
          </div>

          <motion.h3
            style={{ y: nameParallaxY }}
            className="font-serif text-6xl sm:text-7xl lg:text-8xl text-[#fdfcf5] italic leading-[0.95] mb-4 md:-mr-16 lg:-mr-24 relative z-20 drop-shadow-[0_4px_24px_rgba(17,16,15,0.9)] will-change-transform"
          >
            Rifki.
          </motion.h3>

          <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-[#d1cbbd] mb-8">
            Rifki Ramadani, S.Kom.
          </p>

          <div className="w-full h-[1px] bg-[#36322d] mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 w-full text-left md:text-right">
            <div className="order-2 sm:order-1 flex flex-col justify-between md:items-end">
              <p className="font-sans text-[10px] tracking-[0.3em] text-[#8c8577] uppercase mb-2">
                Social Journal
              </p>
              <a
                href="https://instagram.com/rifkirmdhnii"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 w-fit py-2 px-4 border border-[#36322d] hover:border-[#fdfcf5] hover:bg-[#fdfcf5] hover:text-[#11100f] text-[#d1cbbd] transition-all duration-500"
              >
                <span className="font-sans text-[11px] tracking-[0.2em] uppercase">@rifkirmdhnii</span>
              </a>
            </div>

            <div className="order-1 sm:order-2 sm:border-l sm:border-[#36322d]/70 sm:pl-6">
              <p className="font-sans text-[10px] tracking-[0.3em] text-[#8c8577] uppercase mb-2">
                Lineage / Putra Dari
              </p>
              <p className="font-serif text-lg text-[#fdfcf5] leading-relaxed">
                Alm. Bapak Muhardi <br />
                <span className="text-[#8c8577] italic text-base">&amp;</span> Ibu Iflir Yenti
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ y: photoParallaxY }}
          className="md:col-span-6 lg:col-span-5 relative flex items-end gap-4 order-1 md:order-2 will-change-transform"
        >
          <div className="relative w-full aspect-[3/4] bg-[#181715] overflow-hidden border border-[#36322d]/80 group shadow-2xl">
            <motion.img
              style={{ scale: imageScale }}
              src="https://cdn.jsdelivr.net/gh/rifkiramadanii/walimah-media/groom-v2.jpg"
              alt="Rifki Ramadani"
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 filter grayscale-[25%] group-hover:grayscale-0 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11100f]/60 via-transparent to-transparent pointer-events-none" />
            <span className="absolute bottom-4 left-4 font-sans text-[10px] tracking-[0.3em] text-[#fdfcf5]/80 bg-[#11100f]/70 backdrop-blur-sm px-3 py-1 border border-[#36322d]">
              P. 02
            </span>
          </div>

          <motion.div
            style={{ y: captionParallaxY }}
            className="hidden sm:flex flex-col items-center justify-between h-72 pb-2 select-none"
          >
            <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#8c8577] [writing-mode:vertical-rl]">
              FIG. 02 — PORTRAIT OF THE GROOM
            </span>
            <span className="w-[1px] h-16 bg-[#36322d]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}