"use client";

import { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { Gift, Copy, Check } from "lucide-react";
import { bankAccounts } from "@/app/data/invitationData";
import { staggerContainer, fadeUpElegant } from "@/app/lib/animations";

interface BankCard3DProps {
  bank: string;
  accountNumber: string;
  accountName: string;
  index: number;
  isCopied: boolean;
  onCopy: () => void;
}

function BankCard3D({
  bank,
  accountNumber,
  accountName,
  index,
  isCopied,
  onCopy,
}: BankCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Koordinat kursor / sentuhan ternormalisasi (-0.5 sampai 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Koordinat persentase untuk pantulan cahaya (0% sampai 100%)
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  // Pegas halus agar kemiringan terasa berbobot seperti kartu logam
  const springConfig = { stiffness: 180, damping: 22, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${sheenX}% ${sheenY}%, rgba(253, 252, 245, 0.08), transparent 75%)`;

  const updatePointerPosition = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (clientX - rect.left) / rect.width - 0.5;
    const yPct = (clientY - rect.top) / rect.height - 0.5;

    mouseX.set(xPct);
    mouseY.set(yPct);
    sheenX.set((xPct + 0.5) * 100);
    sheenY.set((yPct + 0.5) * 100);
  };

  const resetPointerPosition = () => {
    mouseX.set(0);
    mouseY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  return (
    <motion.div
      variants={fadeUpElegant}
      style={{ perspective: 1100 }}
      className="w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => updatePointerPosition(e.clientX, e.clientY)}
        onMouseLeave={resetPointerPosition}
        onTouchMove={(e) => {
          if (e.touches[0]) {
            updatePointerPosition(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={resetPointerPosition}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative bg-[#181715]/90 border border-[#36322d] p-8 sm:p-10 flex flex-col justify-between text-left hover:border-[#d1cbbd]/60 transition-colors duration-700 shadow-[0_25px_50px_-15px_rgba(0,0,0,0.75)] will-change-transform"
      >
        {/* Specular Light Sheen Overlay */}
        <motion.div
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Header Kartu (Elevated Z-Layer) */}
        <div
          style={{ transform: "translateZ(18px)" }}
          className="relative z-10 flex items-start justify-between gap-4 pb-8 border-b border-[#36322d]/70"
        >
          <div>
            <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577] mb-1">
              Account 0{index + 1}
            </p>
            <p className="font-sans text-xs sm:text-sm tracking-[0.2em] uppercase text-[#d1cbbd]">
              {bank}
            </p>
          </div>
          <span className="font-serif italic text-xl text-[#8c8577] group-hover:text-[#d1cbbd] transition-colors">
            R&amp;T
          </span>
        </div>

        {/* Tengah Kartu: Nomor Rekening (Highest Z-Layer) */}
        <div
          style={{ transform: "translateZ(30px)" }}
          className="relative z-10 py-8"
        >
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c8577] mb-2">
            Account Number
          </p>
          <p className="font-serif text-3xl sm:text-4xl text-[#fdfcf5] tracking-wider mb-3 select-all">
            {accountNumber}
          </p>
          <p className="font-sans text-xs text-[#b0a999] tracking-[0.25em] uppercase">
            a.n. {accountName}
          </p>
        </div>

        {/* Bawah Kartu: Tombol Salin */}
        <div
          style={{ transform: "translateZ(20px)" }}
          className="relative z-10 pt-2 flex items-center justify-between"
        >
          <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#8c8577]">
            Tap to copy
          </span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onCopy}
            className={`flex items-center gap-2.5 px-6 py-3 font-sans text-[11px] tracking-[0.25em] uppercase transition-all duration-500 border ${
              isCopied
                ? "bg-[#fdfcf5] text-[#11100f] border-[#fdfcf5]"
                : "bg-transparent text-[#d1cbbd] border-[#36322d] hover:border-[#fdfcf5] hover:bg-[#fdfcf5] hover:text-[#11100f]"
            }`}
          >
            {isCopied ? (
              <>
                <Check size={14} strokeWidth={2} />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy size={14} strokeWidth={1.5} />
                <span>Salin Nomor</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GiftSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyAccount = (accountNumber: string, index: number) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <section className="py-32 px-6 md:px-20 bg-[#11100f] relative overflow-hidden">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <div className="mb-20">
          <motion.div
            variants={fadeUpElegant}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-b border-[#36322d] py-3 mb-12 font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c8577]"
          >
            <span>Section 05 — Wedding Registry</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>Cashless Gift</span>
            <span className="hidden sm:inline text-[#36322d]">•</span>
            <span>With Gratitude</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.div variants={fadeUpElegant} className="md:col-span-6">
              <div className="flex items-center gap-3 text-[#8c8577] mb-4">
                <Gift size={16} strokeWidth={1.5} />
                <span className="font-sans text-[11px] tracking-[0.4em] uppercase">
                  Token of Love
                </span>
              </div>
              <h2 className="font-playwrite text-4xl sm:text-5xl text-[#fdfcf5] leading-tight">
                Tanda Kasih
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUpElegant}
              className="md:col-span-6 border-l border-[#36322d] pl-6"
            >
              <p className="font-sans text-[#b0a999] text-sm leading-relaxed font-light">
                Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
                Namun jika memberi adalah ungkapan tanda kasih, Anda dapat
                memberikannya secara cashless melalui rekening berikut:
              </p>
            </motion.div>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {bankAccounts.map((item, index) => (
            <BankCard3D
              key={index}
              bank={item.bank}
              accountNumber={item.accountNumber}
              accountName={item.accountName}
              index={index}
              isCopied={copiedIndex === index}
              onCopy={() => handleCopyAccount(item.accountNumber, index)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}