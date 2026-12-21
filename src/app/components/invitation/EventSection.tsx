"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

function CountdownTimer() {
  const targetDate = new Date("2027-01-08T08:00:00+07:00").getTime();
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const diff = targetDate - new Date().getTime();
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: "Hari", value: timeLeft?.days ?? 0 },
    { label: "Jam", value: timeLeft?.hours ?? 0 },
    { label: "Menit", value: timeLeft?.minutes ?? 0 },
    { label: "Detik", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <motion.div variants={fadeUpElegant} className="w-full max-w-3xl mx-auto mb-16 md:mb-20">
      <div className="grid grid-cols-4 gap-3 sm:gap-6 md:gap-8">
        {timeUnits.map((unit, index) => (
          <div
            key={unit.label}
            className="group relative bg-[#181715]/60 backdrop-blur-md border border-[#36322d] rounded-2xl py-5 px-2 sm:py-7 sm:px-4 flex flex-col items-center justify-center text-center hover:border-[#d1cbbd]/50 transition-all duration-700 shadow-xl"
          >
            {index === 0 && <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#d1cbbd]/40" />}
            {index === 3 && <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#d1cbbd]/40" />}
            <span className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#fdfcf5] tracking-tight tabular-nums mb-2">
              {String(unit.value).padStart(2, "0")}
            </span>
            <div className="w-6 h-[1px] bg-[#36322d] mb-2 group-hover:bg-[#d1cbbd]/50 transition-colors duration-500" />
            <span className="font-sans text-[9px] sm:text-[11px] tracking-[0.3em] uppercase text-[#8c8577]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function EventSection() {
  return (
    <section className="py-32 px-6 md:px-20 bg-[#11100f] relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/assets/event-bg.jpg" alt="Event Vibe" className="w-full h-full object-cover opacity-10 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11100f] via-[#11100f]/85 to-[#11100f]" />
      </div>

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
            <span>Section 04 — The Itinerary</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>The Celebration</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>Ampang Gadang</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <motion.div variants={fadeUpElegant} className="md:col-span-7">
              <p className="font-sans text-[11px] tracking-[0.4em] uppercase text-[#b0a999] mb-4">Mark Your Calendar</p>
              <h2 className="font-playwrite text-4xl sm:text-5xl md:text-6xl text-[#fdfcf5] leading-tight">Save The Date</h2>
            </motion.div>
            <motion.div variants={fadeUpElegant} className="md:col-span-5 md:text-right border-l md:border-l-0 md:border-r border-[#36322d] pl-4 md:pl-0 md:pr-5">
              <p className="font-serif italic text-sm md:text-base text-[#b0a999] leading-relaxed">
                &ldquo;Kehadiran dan doa restu Anda adalah kehormatan terbesar dalam langkah awal kehidupan baru kami.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>

        <CountdownTimer />

        <div className="border-t border-[#36322d] divide-y divide-[#36322d]">
          {/* AKAD NIKAH */}
          <motion.div variants={fadeUpElegant} className="group py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center hover:bg-[#181715]/40 transition-colors duration-700 px-2 md:px-6">
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="font-serif italic text-6xl sm:text-7xl md:text-8xl text-[#fdfcf5] leading-none">08</span>
              <div>
                <p className="font-sans text-xs tracking-[0.35em] uppercase text-[#d1cbbd]">Januari 2027</p>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c8577] mt-1">Jum&apos;at</p>
              </div>
            </div>
            <div className="md:col-span-5 md:border-l md:border-[#36322d]/70 md:pl-8">
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#8c8577] mb-2">Part 01 — Sacred Vows</p>
              <h3 className="font-serif text-3xl md:text-4xl text-[#fdfcf5] italic mb-3">Akad Nikah</h3>
              <p className="font-sans text-sm text-[#d1cbbd] font-light mb-1">14.00 WIB — Selesai</p>
              <p className="font-sans text-xs text-[#8c8577] tracking-widest uppercase">Kediaman Tuti • Ampang Gadang</p>
            </div>
            <div className="md:col-span-3 flex md:justify-end">
              <a
                href="https://maps.app.goo.gl/NgAYt3poF9BC86mB7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-transparent border border-[#36322d] text-[#d1cbbd] hover:border-[#fdfcf5] hover:bg-[#fdfcf5] hover:text-[#11100f] transition-all duration-500"
              >
                <MapPin size={15} strokeWidth={1.5} />
                <span className="font-sans text-[11px] tracking-[0.25em] uppercase">Open Map</span>
              </a>
            </div>
          </motion.div>

          {/* RESEPSI */}
          <motion.div variants={fadeUpElegant} className="group py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center hover:bg-[#181715]/40 transition-colors duration-700 px-2 md:px-6">
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="font-serif italic text-6xl sm:text-7xl md:text-8xl text-[#fdfcf5] leading-none">09</span>
              <div>
                <p className="font-sans text-xs tracking-[0.35em] uppercase text-[#d1cbbd]">Januari 2027</p>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c8577] mt-1">Sabtu</p>
              </div>
            </div>
            <div className="md:col-span-5 md:border-l md:border-[#36322d]/70 md:pl-8">
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#8c8577] mb-2">Part 02 — The Reception</p>
              <h3 className="font-serif text-3xl md:text-4xl text-[#fdfcf5] italic mb-3">Resepsi</h3>
              <p className="font-sans text-sm text-[#d1cbbd] font-light mb-1">10.00 WIB — Selesai</p>
              <p className="font-sans text-xs text-[#8c8577] tracking-widest uppercase">Kediaman Tuti • Ampang Gadang</p>
            </div>
            <div className="md:col-span-3 flex md:justify-end">
              <a
                href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Rifki+%26+Tuti&dates=20270109T010000Z/20270109T090000Z&location=Kediaman+Tuti,+Ampang+Gadang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-transparent border border-[#36322d] text-[#d1cbbd] hover:border-[#fdfcf5] hover:bg-[#fdfcf5] hover:text-[#11100f] transition-all duration-500"
              >
                <Calendar size={15} strokeWidth={1.5} />
                <span className="font-sans text-[11px] tracking-[0.25em] uppercase">Save Date</span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}