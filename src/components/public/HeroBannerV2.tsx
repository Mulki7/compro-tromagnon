"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { HeroBanner } from "@/types/models";
import { PixelArrowUpRightIcon } from "./PixelIcons";
import { getMediaUrl } from "@/lib/utils";
import { playSoftTick } from "@/lib/sfx";
import { useTapeAudio } from "./TapeAudioContext";

interface HeroBannerV2Props {
  banners: HeroBanner[];
}

const AUTOPLAY_MS = 6500;

/**
 * Full 100svh Cinema Bleed Hero with bold Salmont display typography
 * overlaid inside the bottom-left of the photography + crisp bottom control bar.
 */
export function HeroBannerV2({ banners }: HeroBannerV2Props) {
  const activeBanners = banners.filter((b) => b.is_active !== false);
  const slides = activeBanners.length > 0 ? activeBanners : banners;
  const [current, setCurrent] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const { sfxEnabled, setHeroNavTone } = useTapeAudio();

  const total = slides.length;

  // Auto-sample the top 18% luminance of the active hero photo:
  // Dark photo top -> crisp Light navbar; Bright photo top -> crisp Dark navbar.
  const detectNavbarTone = useCallback(
    (img: HTMLImageElement) => {
      try {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const canvas = document.createElement("canvas");
        canvas.width = 32;
        canvas.height = 8;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        const topCropHeight = Math.max(1, Math.round(img.naturalHeight * 0.2));
        ctx.drawImage(img, 0, 0, img.naturalWidth, topCropHeight, 0, 0, 32, 8);
        const { data } = ctx.getImageData(0, 0, 32, 8);

        let sum = 0;
        const pixels = data.length / 4;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i] / 255;
          const g = data[i + 1] / 255;
          const b = data[i + 2] / 255;
          sum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
        }
        const avgLuminance = sum / Math.max(1, pixels);
        setHeroNavTone(avgLuminance < 0.42 ? "light" : "dark");
      } catch {
        setHeroNavTone("light");
      }
    },
    [setHeroNavTone]
  );

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      detectNavbarTone(imgRef.current);
    }
  }, [current, detectNavbarTone]);

  useEffect(() => {
    return () => setHeroNavTone(null);
  }, [setHeroNavTone]);

  const goNext = useCallback(() => {
    setCurrent((prev) => (total > 0 ? (prev + 1) % total : 0));
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (total > 0 ? (prev - 1 + total) % total : 0));
  }, [total]);

  useEffect(() => {
    if (total <= 1) return;
    const id = window.setTimeout(goNext, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [total, current, goNext]);

  if (slides.length === 0) return null;
  const slide = slides[current] ?? slides[0];
  const ctaText = slide.cta_text?.trim() || "Explore";
  const ctaLink = slide.cta_link?.trim() || "/releases";

  return (
    <section
      aria-label="Featured Hero"
      className="relative w-full h-[100svh] min-h-[600px] bg-[#050606] text-[#F1F0EC] overflow-hidden select-none"
    >
      {/* Full-Bleed 100svh Photography (upper-weighted focal crop protects heads) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            ref={imgRef}
            src={getMediaUrl(slide.image_url)}
            alt={slide.title}
            onLoad={(e) => detectNavbarTone(e.currentTarget)}
            className="w-full h-full object-cover object-[50%_22%] block"
          />
        </motion.div>
      </AnimatePresence>

      {/* Filmic Edge Scrim — protects top navbar & bottom Salmont typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,6,0.44) 0%, rgba(5,6,6,0.0) 24%, rgba(5,6,6,0.12) 60%, rgba(5,6,6,0.86) 100%)",
        }}
      />

      {/* Foreground Lockup Inside Photo */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-10 pt-24 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* Bottom-Left: Bold Salmont Title + Subtitle + Optional CTA */}
          <div className="max-w-[780px] space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5"
              >
                <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.75rem)] leading-[0.94] tracking-[-0.02em] text-[#F1F0EC]">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-sm sm:text-base text-white/80 max-w-[48ch] font-light">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="pt-2">
              <Link
                href={ctaLink}
                onClick={() => playSoftTick(sfxEnabled)}
                className="group inline-flex items-center gap-2.5 rounded-[8px] border border-white/35 bg-white/10 backdrop-blur-md text-[#F1F0EC] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-[#F1F0EC] hover:text-[#111111] hover:border-[#F1F0EC] transition-all duration-200"
              >
                <span>{ctaText}</span>
                <PixelArrowUpRightIcon className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Bottom-Right: Solid White Squircle Timer Capsule + Persistent Bouncy Scroll Icon */}
          <div className="flex items-center gap-3 shrink-0">
            {total > 1 && (
              <div className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#F1F0EC] text-[#111111] p-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.28)]">
                <button
                  type="button"
                  onClick={() => {
                    playSoftTick(sfxEnabled);
                    goPrev();
                  }}
                  aria-label="Previous banner"
                  className="w-7 h-7 rounded-[8px] flex items-center justify-center text-[#111111]/75 hover:bg-black/10 hover:text-[#111111] transition-colors"
                >
                  <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M10 3H8v2H6v2H4v2h2v2h2v2h2v-2H8V9H6V7h2V5h2V3z" />
                  </svg>
                </button>

                <div
                  className="flex items-center gap-1.5 px-1.5"
                  role="tablist"
                  aria-label="Hero slides"
                >
                  {slides.map((s, idx) => {
                    const isActive = idx === current;
                    const isPast = idx < current;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Slide ${idx + 1}: ${s.title}`}
                        onClick={() => {
                          playSoftTick(sfxEnabled);
                          setCurrent(idx);
                        }}
                        className={`relative h-[4px] rounded-full bg-black/15 overflow-hidden transition-all duration-300 ${
                          isActive ? "w-8" : "w-2.5 hover:bg-black/30"
                        }`}
                      >
                        {isPast && <span className="absolute inset-0 bg-[#111111]/45" />}
                        {isActive && (
                          <motion.span
                            key={`timer-${current}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: AUTOPLAY_MS / 1000,
                              ease: "linear",
                            }}
                            className="absolute inset-0 origin-left bg-[#111111]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playSoftTick(sfxEnabled);
                    goNext();
                  }}
                  aria-label="Next banner"
                  className="w-7 h-7 rounded-[8px] flex items-center justify-center text-[#111111]/75 hover:bg-black/10 hover:text-[#111111] transition-colors"
                >
                  <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M6 3h2v2h2v2h2v2h-2v2H8v2H6v-2h2V9h2V7H8V5H6V3z" />
                  </svg>
                </button>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none w-10 h-10 rounded-full bg-[#F1F0EC] text-[#111111] flex items-center justify-center shadow-[0_6px_20px_rgba(0,0,0,0.28)]"
            >
              <motion.svg
                viewBox="0 0 16 16"
                fill="currentColor"
                shapeRendering="crispEdges"
                animate={{
                  y: [0, 5, -2.5, 2.5, -1, 0, 0],
                  scaleY: [1, 0.86, 1.08, 0.94, 1.03, 1, 1],
                }}
                transition={{
                  duration: 1.15,
                  times: [0, 0.22, 0.42, 0.58, 0.72, 0.85, 1],
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 0.65,
                }}
                className="w-4 h-4 origin-bottom"
              >
                <path d="M7 2h2v8h2v2H9v2H7v-2H5v-2h2V2z" />
              </motion.svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
