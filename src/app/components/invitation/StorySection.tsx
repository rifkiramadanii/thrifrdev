"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { timelineData } from "@/app/data/invitationData";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

export default function StorySection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });

  const storyVideoY = useTransform(storyScroll, [0, 1], ["-8%", "18%"]);
  const chapterNumberY = useTransform(storyScroll, [0, 1], [45, -45]);
  const readingProgress = useTransform(storyScroll, [0.15, 0.85], [0, 1]);

  // Paksa muted & autoplay untuk iOS Safari + fallback saat user sentuh layar
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      video.play().catch(() => {
        // Jika iOS memblokir (misal Low Power Mode), tunggu interaksi pertama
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
  }, []);

  return (
    <section
      ref={storyRef}
      className="py-32 px-6 md:px-20 min-h-screen relative overflow-hidden bg-[#11100f]"
    >
      {/* Wrapper video & overlay dibuat tembus sentuhan (pointer-events-none) */}
      <div className="absolute top-0 left-0 w-full h-[55vh] md:h-[65vh] z-0 overflow-hidden pointer-events-none select-none">
        <motion.div
          style={{ y: storyVideoY }}
          className="w-full h-[120%] -top-[10%] relative will-change-transform pointer-events-none"
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            controls={false}
            preload="auto"
            className="w-full h-full object-cover opacity-65 mix-blend-luminosity pointer-events-none"
          >
            <source
              src="https://cdn.jsdelivr.net/gh/rifkiramadanii/walimah-media/prologue-bg-v2.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#11100f]/40 via-[#11100f]/25 to-[#11100f] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="mb-24 md:mb-32"
        >
          <motion.div
            variants={fadeUpElegant}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#36322d] py-3 mb-12 font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577]"
          >
            <span>Section 03 — Feature Story</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>The Journey of Us</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>3 Chapters</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.div variants={fadeUpElegant} className="md:col-span-7">
              <p className="font-sans text-[11px] tracking-[0.4em] uppercase text-[#b0a999] mb-4">
                Chronicle of Love
              </p>
              <h2 className="font-playwrite text-4xl sm:text-5xl md:text-6xl text-[#fdfcf5] leading-tight">
                Our Prologue
              </h2>
            </motion.div>

            <motion.div variants={fadeUpElegant} className="md:col-span-5 border-l border-[#36322d] pl-6">
              <p className="font-serif italic text-base md:text-lg text-[#d1cbbd] leading-relaxed">
                Dari sebuah pesan singkat untuk mencari partner kondangan, hingga keyakinan untuk berjalan beriringan seumur hidup.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute left-3 md:left-[28%] top-2 bottom-2 w-[1px] bg-[#36322d]/50">
            <motion.div style={{ scaleY: readingProgress }} className="w-full h-full bg-[#d1cbbd] origin-top" />
          </div>

          <div className="space-y-24 md:space-y-36">
            {timelineData.map((item, index) => {
              const chapterNumber = String(index + 1).padStart(2, "0");
              const firstLetter = item.description.charAt(0);
              const restOfDescription = item.description.slice(1);

              return (
                <motion.article
                  key={index}
                  variants={fadeUpElegant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-15%" }}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start pl-10 md:pl-0 group"
                >
                  <div className="absolute left-[7px] md:left-[calc(28%-5px)] top-3 z-20 flex items-center justify-center">
                    <span className="w-[11px] h-[11px] rounded-full bg-[#11100f] border border-[#d1cbbd] group-hover:bg-[#fdfcf5] group-hover:scale-125 transition-all duration-500" />
                  </div>

                  <motion.div style={{ y: chapterNumberY }} className="md:col-span-3 md:text-right md:pr-8 relative will-change-transform">
                    <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#8c8577] block mb-2">
                      Chapter {chapterNumber}
                    </span>
                    <span className="font-serif italic text-6xl sm:text-7xl md:text-8xl text-[#36322d]/80 group-hover:text-[#d1cbbd]/40 transition-colors duration-700 leading-none select-none block">
                      {chapterNumber}
                    </span>
                    <span className="inline-block mt-3 font-sans text-xs tracking-[0.3em] text-[#b0a999] border-t border-[#36322d] pt-2">
                      {item.year}
                    </span>
                  </motion.div>

                  <div className="md:col-span-9 md:pl-10">
                    <div className="bg-[#181715]/40 backdrop-blur-sm border-t border-b border-[#36322d]/70 py-8 px-6 md:px-10 group-hover:bg-[#181715]/75 group-hover:border-[#d1cbbd]/40 transition-all duration-700">
                      <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577] mb-3 flex items-center gap-3">
                        <span className="w-6 h-[1px] bg-[#36322d]" />
                        Part {chapterNumber}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#fdfcf5] italic mb-6">
                        {item.title}
                      </h3>
                      <p className="font-sans text-[#b0a999] text-sm md:text-base leading-[1.9] font-light text-justify">
                        <span className="float-left font-serif text-5xl md:text-6xl text-[#fdfcf5] leading-[0.8] mr-3.5 mt-1 italic">
                          {firstLetter}
                        </span>
                        {restOfDescription}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}