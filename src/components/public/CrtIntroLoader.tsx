"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "tromagnon_intro_seen";

/**
 * Brief, pure CRT phosphor intro screen (once per browser session).
 * Strict-Mode safe: separates mount check from auto-dismiss timer so the
 * loader can never get stuck on React 18 double-invocation.
 */
export function CrtIntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="tromagnon-crt-intro"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-6%" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#050606] flex items-center justify-center overflow-hidden pointer-events-none"
        >
          <div className="absolute inset-0 crt-scanlines" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(125,180,169,0.16) 0%, rgba(5,6,6,0.5) 45%, rgba(5,6,6,0.96) 85%)",
            }}
          />
          <motion.img
            src="/assets/logo-tromagnon-white.png"
            alt=""
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-44 sm:w-56 md:w-64 h-auto object-contain crt-phosphor-glow select-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
