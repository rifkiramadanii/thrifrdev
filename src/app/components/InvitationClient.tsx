"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { GuestData, RsvpItem, FamilyData } from "@/app/types/invitation";

import CoverScreen from "./invitation/CoverScreen";
import HeroSection from "./invitation/HeroSection";
import CoupleSection from "./invitation/CoupleSection";
import StorySection from "./invitation/StorySection";
import EventSection from "./invitation/EventSection";
import GiftSection from "./invitation/GiftSection";
import RsvpSection from "./invitation/RsvpSection";
import FooterSection from "./invitation/FooterSection";

interface InvitationClientProps {
  guest: GuestData;
  initialRsvps: RsvpItem[];
  family: FamilyData;
}

export default function InvitationClient({
  guest,
  initialRsvps,
  family,
}: InvitationClientProps) {
  const [isOpened, setIsOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const openInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.warn("Audio tidak dapat diputar:", error);
      });
      setIsPlaying(true);
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((error) => {
        console.warn("Audio tidak dapat diputar:", error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    document.body.style.overflow = isOpened ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpened]);

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden bg-[#11100f] selection:bg-[#d1cbbd]/30 text-[#fdfcf5]">
      <audio ref={audioRef} src="/assets/backsound.mp3" loop />

      <AnimatePresence>
        {isOpened && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={toggleAudio}
            aria-label="Toggle Music"
            className="fixed bottom-6 right-6 z-50 p-4 bg-[#fdfcf5] text-[#11100f] rounded-full shadow-[0_0_20px_rgba(253,252,245,0.2)] hover:scale-110 transition-transform duration-300"
          >
            {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </motion.button>
        )}
      </AnimatePresence>

      <CoverScreen isOpened={isOpened} guest={guest} onOpen={openInvitation} />
      <HeroSection isOpened={isOpened} />
      <CoupleSection />
      <StorySection />
      <EventSection />
      <GiftSection />
      <RsvpSection guest={guest} initialRsvps={initialRsvps} />
      <FooterSection family={family} />
    </main>
  );
}