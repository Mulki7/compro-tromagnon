"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useTapeAudio } from "./TapeAudioContext";

/**
 * Codrops Au-rel.io-inspired cursor-following monospace metadata pill.
 * Uses gsap.quickTo for zero-jank 60fps pointer tracking; hidden on touch devices.
 */
export function CursorMetadataPill() {
  const { cursorPill } = useTapeAudio();
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pillRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.24, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.24, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 16);
      yTo(e.clientY + 16);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[70] pointer-events-none hidden md:flex items-center gap-2 border border-tromagnon-ink bg-tromagnon-bg/95 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-tromagnon-ink tromagnon-pixel-shadow transition-opacity duration-150 ${
        cursorPill ? "opacity-100" : "opacity-0"
      }`}
    >
      {cursorPill?.code && (
        <span className="font-stamp text-xs text-tromagnon-accent leading-none">
          {cursorPill.code}
        </span>
      )}
      <span className="font-semibold max-w-[200px] truncate">{cursorPill?.label}</span>
      {cursorPill?.sublabel && (
        <span className="text-tromagnon-muted border-l border-tromagnon-border-strong pl-2">
          {cursorPill.sublabel}
        </span>
      )}
    </div>
  );
}
