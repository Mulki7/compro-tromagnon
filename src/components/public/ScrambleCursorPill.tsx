"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTapeAudio } from "./TapeAudioContext";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Scramble-text cursor pill unified strictly with Tromagnon's neutral/pine palette
 * (#111111 Matte Ink + #F1F0EC Warm Bone — no clashing neon yellow).
 */
export function ScrambleCursorPill() {
  const { cursorPill } = useTapeAudio();
  const pillRef = useRef<HTMLDivElement>(null);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const el = pillRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 18);
      yTo(e.clientY + 18);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const target = cursorPill?.label || "";
    if (!target) {
      setDisplayText("");
      return;
    }

    let frame = 0;
    const totalFrames = 8;
    const id = window.setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor((frame / totalFrames) * target.length);
      const next = target
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < resolvedCount) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setDisplayText(next);
      if (frame >= totalFrames) {
        setDisplayText(target);
        window.clearInterval(id);
      }
    }, 22);

    return () => window.clearInterval(id);
  }, [cursorPill?.label]);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[70] pointer-events-none hidden md:flex items-center rounded-[4px] bg-[#111111] text-[#F1F0EC] px-3 py-1.5 text-[11px] font-sans font-medium uppercase tracking-[0.08em] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-opacity duration-150 ${
        cursorPill ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="whitespace-nowrap">{displayText || cursorPill?.label}</span>
    </div>
  );
}
