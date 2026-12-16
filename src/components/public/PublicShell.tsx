"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTapeAudio } from "./TapeAudioContext";
import { ButterPixelNavbar } from "./ButterPixelNavbar";
import { ScrambleCursorPill } from "./ScrambleCursorPill";
import { CrtIntroLoader } from "./CrtIntroLoader";
import { Footer } from "./Footer";

gsap.registerPlugin(ScrollTrigger);

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { setCursorPill } = useTapeAudio();
  const isDarkRoute = pathname === "/live";

  useEffect(() => {
    setCursorPill(null);
  }, [pathname, setCursorPill]);

  // Single RAF loop: Lenis synced cleanly with GSAP ticker
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <div
      className={`min-h-screen flex flex-col relative ${
        isDarkRoute
          ? "bg-[#050606] text-[#F1F0EC]"
          : "bg-[#F1F0EC] text-[#111111]"
      }`}
    >
      {/* Ultra-Subtle Analog Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] tromagnon-grain opacity-[0.025]"
      />

      {/* Once-per-session CRT Phosphor Opening Loader */}
      <CrtIntroLoader />

      {/* Pixel-Adapted Butter.video Dual-Island Floating Navbar */}
      <ButterPixelNavbar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Monks-Style Deep Charcoal Footer */}
      <Footer />

      {/* Auge-XP Scramble-Text Cursor Pill */}
      <ScrambleCursorPill />
    </div>
  );
}
