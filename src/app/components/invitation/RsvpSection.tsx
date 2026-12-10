"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { GuestData, RsvpItem } from "@/app/types/invitation";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

interface RsvpSectionProps {
  guest: GuestData;
  initialRsvps: RsvpItem[];
}

export default function RsvpSection({ guest, initialRsvps }: RsvpSectionProps) {
  const [rsvps, setRsvps] = useState<RsvpItem[]>(initialRsvps);
  const [guestName, setGuestName] = useState(
    guest.name !== "Tamu Kehormatan" ? guest.name : ""
  );
  const [attendanceStatus, setAttendanceStatus] = useState("Hadir");
  const [wishMessage, setWishMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !wishMessage.trim()) {
      setSubmitFeedback({ type: "error", text: "Mohon isi nama dan ucapan terlebih dahulu." });
      return;
    }

    setIsSubmitting(true);
    setSubmitFeedback(null);

    try {
      const scriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
      if (!scriptUrl) throw new Error("URL Apps Script belum dikonfigurasi.");

      const response = await fetch(scriptUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          slug: guest.slug,
          name: guestName.trim(),
          status: attendanceStatus,
          message: wishMessage.trim(),
        }),
      });

      const result = await response.json();

      if (result.success) {
        const newRsvp: RsvpItem = {
          timestamp: "Baru saja",
          slug: guest.slug,
          name: guestName.trim(),
          status: attendanceStatus,
          message: wishMessage.trim(),
        };
        setRsvps((prev) => [newRsvp, ...prev]);
        setWishMessage("");
        setSubmitFeedback({ type: "success", text: "Terima kasih! Konfirmasi & ucapan Anda telah tersimpan." });
      } else {
        throw new Error(result.error || "Gagal menyimpan data.");
      }
    } catch (error) {
      console.error("Error submitting RSVP:", error);
      setSubmitFeedback({ type: "error", text: "Maaf, terjadi gangguan saat mengirim. Silakan coba lagi." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-32 px-6 md:px-20 min-h-screen overflow-hidden bg-[#11100f]">
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          src="/assets/footer-bg.jpg"
          alt="Footer Background"
          className="w-full h-full object-cover opacity-10 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#11100f] via-[#11100f]/85 to-[#11100f]" />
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
            <span>Section 06 — Correspondence</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>RSVP &amp; Wishes</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>{rsvps.length} Entries</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <motion.div variants={fadeUpElegant} className="md:col-span-7">
              <p className="font-sans text-[11px] tracking-[0.4em] uppercase text-[#b0a999] mb-4">
                Guestbook &amp; Confirmation
              </p>
              <h2 className="font-playwrite text-4xl sm:text-5xl md:text-6xl text-[#fdfcf5] leading-tight">
                Be Part of Our Story
              </h2>
            </motion.div>
            <motion.div variants={fadeUpElegant} className="md:col-span-5 md:text-right border-l md:border-l-0 md:border-r border-[#36322d] pl-4 md:pl-0 md:pr-5">
              <p className="font-serif italic text-sm md:text-base text-[#b0a999] leading-relaxed">
                &ldquo;Tinggalkan jejak doa, harapan, serta konfirmasi kehadiran Anda dalam lembaran kisah kami.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* FORMULIR */}
          <motion.div variants={fadeUpElegant} className="lg:col-span-5 bg-[#181715]/80 backdrop-blur-md border border-[#36322d] p-8 sm:p-10">
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#36322d]/80">
              <div>
                <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577] mb-1">Reply Card</p>
                <h3 className="font-serif text-2xl text-[#fdfcf5] italic">Konfirmasi &amp; Doa</h3>
              </div>
              <span className="font-serif italic text-lg text-[#8c8577]">06.</span>
            </div>

            <form onSubmit={handleSubmitRsvp} className="space-y-7 flex flex-col">
              <div>
                <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c8577] mb-2">Nama Tamu</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Tuliskan nama lengkap Anda"
                  required
                  className="w-full bg-transparent border-b border-[#36322d] py-2.5 text-sm text-[#fdfcf5] focus:outline-none focus:border-[#d1cbbd] transition-colors font-sans placeholder-[#8c8577]/60"
                />
              </div>

              <div>
                <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c8577] mb-3">Konfirmasi Kehadiran</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "Hadir", label: "Hadir" },
                    { value: "Tidak Hadir", label: "Berhalangan" },
                    { value: "Ragu-ragu", label: "Masih Ragu" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setAttendanceStatus(option.value)}
                      className={`py-2.5 px-2 border font-sans text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                        attendanceStatus === option.value
                          ? "bg-[#fdfcf5] text-[#11100f] border-[#fdfcf5]"
                          : "bg-transparent text-[#b0a999] border-[#36322d] hover:border-[#d1cbbd]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c8577] mb-2">Pesan &amp; Doa Restu</label>
                <textarea
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder="Tuliskan ucapan dan doa untuk Rifki & Tuti..."
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-[#36322d] py-2.5 text-sm text-[#fdfcf5] focus:outline-none focus:border-[#d1cbbd] transition-colors font-sans resize-none placeholder-[#8c8577]/60 leading-relaxed"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full bg-[#fdfcf5] text-[#11100f] py-4 font-sans tracking-[0.3em] text-xs uppercase transition-all duration-500 hover:bg-[#d1cbbd] flex items-center justify-center gap-3 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Mengirim...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} strokeWidth={1.5} />
                    <span>Kirim Konfirmasi</span>
                  </>
                )}
              </motion.button>

              {submitFeedback && (
                <p className={`text-center font-sans text-xs tracking-wide pt-1 ${submitFeedback.type === "success" ? "text-[#d1cbbd]" : "text-red-400"}`}>
                  {submitFeedback.text}
                </p>
              )}
            </form>
          </motion.div>

          {/* DAFTAR UCAPAN */}
          <motion.div variants={fadeUpElegant} className="lg:col-span-7 flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#36322d]">
              <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577]">Letters &amp; Blessings</span>
              <span className="font-serif italic text-sm text-[#d1cbbd]">{rsvps.length} Ucapan Terkumpul</span>
            </div>

            {rsvps.length === 0 ? (
              <div className="py-16 text-center border-b border-[#36322d]/50">
                <p className="font-serif italic text-lg text-[#8c8577]">
                  Belum ada ucapan. Jadilah yang pertama menuliskan doa restu untuk kedua mempelai.
                </p>
              </div>
            ) : (
              <div className="max-h-[540px] overflow-y-auto pr-2 divide-y divide-[#36322d]/70 scrollbar-thin scrollbar-thumb-[#36322d] scrollbar-track-transparent">
                {rsvps.map((item, idx) => (
                  <article key={idx} className="py-6 first:pt-2 group transition-colors">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-xl text-[#fdfcf5] italic">{item.name}</span>
                        <span className="font-sans text-[9px] tracking-[0.25em] uppercase px-2.5 py-0.5 border border-[#36322d] text-[#d1cbbd]">
                          {item.status}
                        </span>
                      </div>
                      <span className="font-sans text-[10px] tracking-widest text-[#8c8577]">{item.timestamp}</span>
                    </div>
                    <p className="font-sans text-sm text-[#b0a999] font-light leading-[1.8] pl-4 border-l border-[#36322d] group-hover:border-[#d1cbbd]/60 transition-colors duration-500">
                      &ldquo;{item.message}&rdquo;
                    </p>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}