"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { TapeAudioProvider } from "./TapeAudioContext";
import { PublicShell } from "./PublicShell";

/**
 * Isolates /admin/* completely from the public Rain City Archive shell,
 * while giving all public routes persistent Lenis + Tape Deck across navigations.
 */
export function PublicLayoutGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <TapeAudioProvider>
      <PublicShell>{children}</PublicShell>
    </TapeAudioProvider>
  );
}
