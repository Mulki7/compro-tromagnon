"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface PixelRevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Crisp, snappy editorial image reveal.
 * Runs a rapid subtle pixel-sharpen (0.24s) triggered early before viewport entry
 * so photography is ALWAYS sharp when scrolled to — never stuck mid-pixelation.
 */
export function PixelRevealImage({
  src,
  alt,
  className,
  imgClassName,
  eager = false,
}: PixelRevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [imgSrc, setImgSrc] = useState(src || "/assets/placeholder-cover.jpg");

  useEffect(() => {
    setImgSrc(src || "/assets/placeholder-cover.jpg");
  }, [src]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!container || !canvas || !img) return;

    const runQuickReveal = () => {
      const ctx = canvas.getContext("2d");
      const rect = container.getBoundingClientRect();
      if (!ctx || rect.width === 0 || rect.height === 0) {
        setRevealed(true);
        return;
      }

      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      canvas.width = w;
      canvas.height = h;

      const drawAtFactor = (blockSize: number) => {
        try {
          const sw = Math.max(8, Math.round(w / blockSize));
          const sh = Math.max(8, Math.round(h / blockSize));
          const off = document.createElement("canvas");
          off.width = sw;
          off.height = sh;
          const offCtx = off.getContext("2d");
          if (!offCtx) return false;

          const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
          const boxRatio = w / h;
          let sx = 0,
            sy = 0,
            sWidth = img.naturalWidth,
            sHeight = img.naturalHeight;
          if (imgRatio > boxRatio) {
            sWidth = img.naturalHeight * boxRatio;
            sx = (img.naturalWidth - sWidth) / 2;
          } else {
            sHeight = img.naturalWidth / boxRatio;
            sy = (img.naturalHeight - sHeight) / 2;
          }

          offCtx.imageSmoothingEnabled = false;
          offCtx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, sw, sh);
          ctx.clearRect(0, 0, w, h);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(off, 0, 0, sw, sh, 0, 0, w, h);
          return true;
        } catch {
          return false;
        }
      };

      const steps = [10, 5];
      if (!drawAtFactor(steps[0])) {
        setRevealed(true);
        return;
      }

      const tl = gsap.timeline({ onComplete: () => setRevealed(true) });
      steps.forEach((size, idx) => {
        tl.call(() => {
          drawAtFactor(size);
        }, [], idx * 0.065);
      });
      tl.to(canvas, { opacity: 0, duration: 0.16, ease: "power2.out" }, steps.length * 0.065);
    };

    const triggerReveal = () => {
      if (img.complete && img.naturalWidth > 0) {
        runQuickReveal();
      } else {
        img.addEventListener("load", runQuickReveal, { once: true });
      }
    };

    // Safety timeout so an image can NEVER remain obscured by canvas
    const safety = window.setTimeout(() => setRevealed(true), 900);

    if (eager) {
      triggerReveal();
      return () => window.clearTimeout(safety);
    }

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top 115%",
      once: true,
      onEnter: triggerReveal,
    });

    return () => {
      window.clearTimeout(safety);
      st.kill();
    };
  }, [imgSrc, eager]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden bg-[#E7E5DF]", className)}>
      <img
        ref={imgRef}
        src={imgSrc}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        onError={() => {
          setImgSrc("/assets/placeholder-cover.jpg");
          setRevealed(true);
        }}
        className={cn("w-full h-full object-cover block will-change-transform", imgClassName)}
      />
      {!revealed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}
    </div>
  );
}
