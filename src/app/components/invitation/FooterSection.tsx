"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FamilyData } from "@/app/types/invitation";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

function CreditRoll({ members, speed = 16 }: { members: string[]; speed?: number }) {
  const [isPaused, setIsPaused] = useState(false);

  if (!members || members.length === 0) return null;

  if (members.length <= 2) {
    return (
      <ul className="space-y-3 w-full py-4">
        {members.map((member, idx) => (
          <li key={idx} className="font-sans text-sm text-[#d1cbbd] font-light tracking-wide">
            {member}
          </li>
        ))}
      </ul>
    );
  }

  const duplicatedMembers = [...members, ...members];
  const duration = members.length * (speed / 5);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="relative w-full h-64 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] select-none"
    >
      <motion.div
        animate={isPaused ? {} : { y: ["0%", "-50%"] }}
        transition={{ y: { repeat: Infinity, repeatType: "loop", duration, ease: "linear" } }}
        className="flex flex-col items-center"
      >
        {duplicatedMembers.map((member, idx) => (
          <div key={idx} className="py-2.5 px-2 font-sans text-sm text-[#d1cbbd] font-light tracking-wide text-center">
            {member}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function FooterSection({ family }: { family: FamilyData }) {
  return (
    <footer className="pt-32 pb-20 px-6 md:px-20 bg-[#11100f] relative overflow-hidden">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <div className="mb-20 md:mb-24">
          <motion.div
            variants={fadeUpElegant}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#36322d] py-3 mb-12 font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577]"
          >
            <span>Section 07 — The Credits</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>With Love &amp; Respect</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>Colophon</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <motion.div variants={fadeUpElegant} className="md:col-span-7">
              <p className="font-sans text-[11px] tracking-[0.4em] uppercase text-[#b0a999] mb-4">Honored Families</p>
              <h2 className="font-playwrite text-4xl sm:text-5xl md:text-6xl text-[#fdfcf5] leading-tight">Turut Mengundang</h2>
            </motion.div>
            <motion.div variants={fadeUpElegant} className="md:col-span-5 md:text-right border-l md:border-l-0 md:border-r border-[#36322d] pl-4 md:pl-0 md:pr-5">
              <p className="font-serif italic text-sm md:text-base text-[#b0a999] leading-relaxed">
                &ldquo;Dengan penuh rasa syukur, keluarga besar kedua mempelai turut mengundang dan menantikan kehadiran Anda.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>

        {(family.groomFamily.length > 0 || family.brideFamily.length > 0) && (
          <div className="w-full border-t border-b border-[#36322d] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#36322d] mb-28 md:mb-36">
            <motion.div variants={fadeUpElegant} className="py-12 px-4 sm:px-10 md:px-12 flex flex-col items-center text-center bg-[#181715]/30">
              <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#8c8577] mb-3">Side A — Groom&apos;s Family</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#fdfcf5] italic mb-2">Keluarga Mempelai Pria</h3>
              <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#b0a999] mb-6">Rifki Ramadani</p>
              <div className="w-12 h-[1px] bg-[#36322d] mb-4" />
              <CreditRoll members={family.groomFamily} speed={16} />
              <span className="mt-4 font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c8577]/70">Hover / Sentuh untuk menjeda</span>
            </motion.div>

            <motion.div variants={fadeUpElegant} className="py-12 px-4 sm:px-10 md:px-12 flex flex-col items-center text-center bg-[#181715]/30">
              <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-[#8c8577] mb-3">Side B — Bride&apos;s Family</span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#fdfcf5] italic mb-2">Keluarga Mempelai Wanita</h3>
              <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#b0a999] mb-6">Tuti Harianti</p>
              <div className="w-12 h-[1px] bg-[#36322d] mb-4" />
              <CreditRoll members={family.brideFamily} speed={16} />
              <span className="mt-4 font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c8577]/70">Hover / Sentuh untuk menjeda</span>
            </motion.div>
          </div>
        )}

        <motion.div variants={fadeUpElegant} className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <span className="font-sans text-[10px] tracking-[0.45em] uppercase text-[#8c8577] mb-6">Closing Note</span>
          <p className="font-serif italic text-lg sm:text-xl text-[#d1cbbd] leading-relaxed mb-12">
            &ldquo;Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.&rdquo;
          </p>
          <div className="w-[1px] h-14 bg-[#36322d] mb-10" />
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#8c8577] mb-4">Kami yang berbahagia</p>
          <h3 className="font-playwrite text-4xl sm:text-5xl md:text-6xl text-[#fdfcf5] mb-6">Rifki &amp; Tuti</h3>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#b0a999] mb-16">
            Kel. Alm. Bapak Muhardi &amp; Ibu Iflir Yenti • Kel. Alm. Bapak Sudirman &amp; Ibu Nurafni
          </p>
          <div className="w-full border-t border-[#36322d]/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577]">
            <span>The Wedding Edition</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>08 — 09 Januari 2027</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>Ampang Gadang</span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}