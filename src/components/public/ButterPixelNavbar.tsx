"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTapeAudio } from "./TapeAudioContext";
import {
  PixelCrateIcon,
  PixelMuteIcon,
  PixelRosterIcon,
  PixelSpeakerIcon,
  PixelStageIcon,
  PixelVinylIcon,
  PixelZineIcon,
} from "./PixelIcons";
import { playSoftTick } from "@/lib/sfx";

const NAV_ITEMS = [
  { code: "01", label: "Home", href: "/", Icon: PixelCrateIcon },
  { code: "02", label: "Releases", href: "/releases", Icon: PixelVinylIcon },
  { code: "03", label: "Artists", href: "/artists", Icon: PixelRosterIcon },
  { code: "04", label: "Live", href: "/live", Icon: PixelStageIcon },
  { code: "05", label: "Journal", href: "/news", Icon: PixelZineIcon },
];

/**
 * Pixel-adapted Butter.video Dual-Island Navbar.
 * Automatically adapts between high-contrast Dark Chrome (over dark Hero & /live)
 * and crisp Light Chrome (over matte bone archive canvas).
 */
export function ButterPixelNavbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [inHeroRegion, setInHeroRegion] = useState(pathname === "/");

  const { sfxEnabled, toggleSfx, heroNavTone } = useTapeAudio();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setInHeroRegion(false);
      return;
    }

    const handleScroll = () => {
      const heroThreshold = Math.max(480, window.innerHeight - 72);
      setInHeroRegion(window.scrollY < heroThreshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  // Floating transparent over Hero on `/`; clean full-width docked bar once scrolled or on subpages
  const isFloatingHero = pathname === "/" && inHeroRegion;
  const isDarkDocked = pathname === "/live";

  // Auto-contrast navbar polarity:
  // - Floating over Hero: follows detected photo top-strip luminance (dark photo -> light nav, bright photo -> dark nav)
  // - Docked on /live: dark bar + dark island
  // - Docked on light bone pages: light bar + subtle clean pill
  const overDarkHero = isFloatingHero ? heroNavTone === "dark" : isDarkDocked;

  // Naked logo polarity:
  // - Dark hero photo or /live -> WHITE original logo
  // - Bright hero photo or light bone docked bar -> BLACK original logo
  const useWhiteNakedLogo =
    isDarkDocked || (isFloatingHero && heroNavTone !== "dark");

  const islandClass = overDarkHero
    ? "border-white/15 bg-[#121615] text-[#F1F0EC] shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
    : isFloatingHero
    ? "border-black/12 bg-[#F1F0EC] text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.12)]"
    : "border-black/12 bg-white text-[#111111] shadow-[0_4px_18px_rgba(0,0,0,0.06)]";

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ease-out px-5 sm:px-8 lg:px-12 ${
        isFloatingHero
          ? "top-6 sm:top-7 pointer-events-none bg-transparent border-b border-transparent"
          : isDarkDocked
          ? "top-0 py-3 bg-[#050606]/95 backdrop-blur-xl border-b border-white/10"
          : "top-0 py-3 bg-[#F1F0EC]/95 backdrop-blur-xl border-b border-black/10"
      }`}
    >
      <div className="max-w-[1440px] mx-auto relative flex items-center justify-between gap-3">
        {/* LEFT: Naked Original Tromagnon Logo */}
        <Link
          href="/"
          aria-label="Tromagnon Records Home"
          onClick={() => playSoftTick(sfxEnabled)}
          className="pointer-events-auto shrink-0 group block"
        >
          <img
            src={useWhiteNakedLogo ? "/assets/logo-tromagnon-white.png" : "/assets/logo-tromagnon-nobg.png"}
            alt="Tromagnon Records"
            className={`h-14 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105 ${
              useWhiteNakedLogo && isFloatingHero ? "drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]" : ""
            }`}
          />
        </Link>

        {/* CENTER: Floating Butter-Pixel Navbar Pill + Width-Matched Compact Dropdown */}
        <div className="pointer-events-auto relative md:absolute md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 flex flex-col items-center">
          <div
            className={`h-[46px] flex items-center justify-between gap-4 rounded-[14px] border backdrop-blur-xl px-4 overflow-hidden transition-[width,background-color,border-color] duration-200 ease-out ${
              menuOpen ? "w-[244px]" : "w-auto md:w-[348px]"
            } ${islandClass}`}
          >
            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 text-[13px] font-medium">
              {menuOpen ? (
                <button
                  type="button"
                  onClick={() => {
                    playSoftTick(sfxEnabled);
                    setMenuOpen(false);
                  }}
                  className={`font-pixel text-[10px] uppercase tracking-[0.1em] whitespace-nowrap ${
                    overDarkHero ? "text-[#7DB4A9]" : "text-[#31605A]"
                  }`}
                >
                  Close
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  {NAV_ITEMS.map((item) => {
                    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => playSoftTick(sfxEnabled)}
                        className={`transition-colors whitespace-nowrap ${
                          active
                            ? overDarkHero
                              ? "text-[#F1F0EC] font-semibold"
                              : "text-[#111111] font-semibold"
                            : overDarkHero
                            ? "text-white/65 hover:text-[#F1F0EC]"
                            : "text-[#565B58] hover:text-[#111111]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </nav>

            {/* Mobile label */}
            <span
              className={`md:hidden font-pixel text-[10px] uppercase tracking-[0.1em] ${
                menuOpen
                  ? overDarkHero
                    ? "text-[#7DB4A9]"
                    : "text-[#31605A]"
                  : ""
              }`}
            >
              {menuOpen ? "Close" : "Menu"}
            </span>

            {/* Vertical 2-Pixel-Dot Toggle */}
            <button
              type="button"
              onClick={() => {
                playSoftTick(sfxEnabled);
                setMenuOpen((prev) => !prev);
              }}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation drawer" : "Open navigation drawer"}
              className={`ml-auto shrink-0 flex flex-col items-center justify-center gap-[4px] w-[26px] h-[30px] rounded-[8px] border transition-colors ${
                menuOpen
                  ? "border-[#31605A] bg-[#31605A] text-[#F1F0EC]"
                  : overDarkHero
                  ? "border-white/15 bg-white/[0.06] text-[#F1F0EC] hover:bg-white/[0.12]"
                  : "border-black/12 bg-black/[0.04] text-[#111111] hover:bg-black/[0.08]"
              }`}
            >
              <span
                className={`flex flex-col items-center justify-center gap-[4px] transition-transform duration-200 ease-out ${
                  menuOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                <span className="w-[4px] h-[4px] bg-current block" />
                <span className="w-[4px] h-[4px] bg-current block" />
              </span>
            </button>
          </div>

          {/* Width-Matched Compact Dropdown Drawer */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute top-full mt-2 w-[244px] rounded-[14px] border overflow-hidden ${
                  overDarkHero
                    ? "border-white/15 bg-[#121615] text-[#F1F0EC] shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
                    : isFloatingHero
                    ? "border-black/12 bg-[#F1F0EC] text-[#111111] shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
                    : "border-black/12 bg-white text-[#111111] shadow-[0_16px_40px_rgba(0,0,0,0.14)]"
                }`}
              >
                <ul className={`divide-y ${overDarkHero ? "divide-white/10" : "divide-black/10"}`}>
                  {NAV_ITEMS.map(({ code, label, href, Icon }) => {
                    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => {
                            playSoftTick(sfxEnabled);
                            setMenuOpen(false);
                          }}
                          className={`flex items-center justify-between px-4 py-2.5 transition-colors ${
                            active
                              ? overDarkHero
                                ? "bg-white/[0.07] text-[#7DB4A9]"
                                : "bg-black/[0.05] text-[#31605A]"
                              : overDarkHero
                              ? "hover:bg-white/[0.05]"
                              : "hover:bg-black/[0.04]"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4 shrink-0 opacity-75" />
                            <span className="text-[13.5px] font-medium">{label}</span>
                          </div>
                          <span className="font-sans tabular-nums text-[11px] font-medium opacity-50">
                            {code}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div
                  className={`border-t px-4 py-3 flex items-center justify-end gap-3 font-sans text-[11px] font-medium ${
                    overDarkHero
                      ? "border-white/10 bg-white/[0.03] text-white/60"
                      : "border-black/10 bg-black/[0.03] text-[#565B58]"
                  }`}
                >
                  <a
                    href="https://www.instagram.com/tromagnonrecords/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:opacity-100"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://tromagnonrecords.bandcamp.com/music"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:opacity-100"
                  >
                    Bandcamp
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: Compact Square SFX Button */}
        <div className="pointer-events-auto relative flex flex-col items-end">
          <button
            type="button"
            onClick={toggleSfx}
            aria-label={sfxEnabled ? "Mute tactile SFX" : "Enable tactile SFX"}
            title={sfxEnabled ? "SFX ON" : "SFX OFF"}
            className={`w-[46px] h-[46px] rounded-[14px] border backdrop-blur-xl flex items-center justify-center transition-colors duration-200 ${islandClass}`}
          >
            {sfxEnabled ? (
              <PixelSpeakerIcon className="w-4 h-4" />
            ) : (
              <PixelMuteIcon className="w-4 h-4 opacity-50" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
