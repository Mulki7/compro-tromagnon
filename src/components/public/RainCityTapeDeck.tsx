"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useTapeAudio } from "./TapeAudioContext";
import {
  PixelArrowUpRightIcon,
  PixelCassetteIcon,
  PixelNextIcon,
  PixelPauseIcon,
  PixelPlayIcon,
  PixelPrevIcon,
} from "./PixelIcons";
import { getCatalogCode, getMediaUrl } from "@/lib/utils";

const BAND_BASE = [0.35, 0.72, 0.55, 0.92, 0.64, 0.82, 0.42];

/**
 * Supple Retro-Pixel Persistent Tape Deck ("Rain City Tape Deck").
 * Lives in PublicShell so playback state & controls persist seamlessly across routes
 * with zero backend changes (reads directly from Release.streaming_links).
 */
export function RainCityTapeDeck() {
  const {
    activeRelease,
    activeIndex,
    isPlaying,
    isDeckExpanded,
    togglePlay,
    nextTrack,
    prevTrack,
    setDeckExpanded,
  } = useTapeAudio();

  const [bars, setBars] = useState<number[]>(BAND_BASE);

  // Lightweight 7-band DOM equalizer animation (DKTON-inspired, pure DOM + zero heavy audio nodes)
  useEffect(() => {
    if (!isPlaying) {
      setBars([0.2, 0.25, 0.2, 0.25, 0.2, 0.25, 0.2]);
      return;
    }
    const id = window.setInterval(() => {
      setBars(
        BAND_BASE.map((base) => {
          const jitter = Math.random() * 0.55;
          return Math.min(1, Math.max(0.18, base * 0.55 + jitter));
        })
      );
    }, 140);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  if (!activeRelease) return null;

  const catalogCode = getCatalogCode(activeRelease.release_year, activeIndex);
  const artistName = activeRelease.artist?.name || "Tromagnon Roster";
  const links = activeRelease.streaming_links || {};
  const externalEntries = [
    links.bandcamp ? { label: "Bandcamp", url: links.bandcamp } : null,
    links.spotify ? { label: "Spotify", url: links.spotify } : null,
    links.apple_music ? { label: "Apple", url: links.apple_music } : null,
    links.youtube_music ? { label: "YouTube", url: links.youtube_music } : null,
    links.soundcloud ? { label: "SoundCloud", url: links.soundcloud } : null,
  ].filter(Boolean) as { label: string; url: string }[];

  return (
    <div className="fixed bottom-[4.5rem] md:bottom-5 right-3 md:right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isDeckExpanded && (
          <motion.div
            key="expanded-tape-deck"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-2.5 w-[310px] sm:w-[340px] border border-tromagnon-sage/50 bg-tromagnon-stage text-tromagnon-bg tromagnon-pixel-shadow-dark overflow-hidden"
          >
            {/* Retro OS Window Chrome Header */}
            <div className="flex items-center justify-between border-b border-tromagnon-stage-border bg-[#121917] px-3 py-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`inline-block w-2 h-2 ${
                    isPlaying ? "bg-tromagnon-terracotta animate-pulse" : "bg-tromagnon-sage/60"
                  }`}
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-tromagnon-sage truncate">
                  RAIN CITY TAPE DECK · {catalogCode}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDeckExpanded(false)}
                aria-label="Minimize tape deck"
                className="text-[11px] font-mono text-tromagnon-sage hover:text-tromagnon-bg px-1.5 py-0.5 border border-tromagnon-stage-border hover:border-tromagnon-sage transition-colors"
              >
                —
              </button>
            </div>

            {/* Cassette Window Body */}
            <div className="p-3.5 space-y-3">
              <div className="flex items-center gap-3">
                <Link
                  href={`/releases/${activeRelease.slug}`}
                  className="relative w-14 h-14 shrink-0 border border-tromagnon-stage-border bg-tromagnon-stage-surface overflow-hidden group"
                >
                  <img
                    src={getMediaUrl(activeRelease.artwork_url)}
                    alt={activeRelease.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {/* Spinning micro-reel badge */}
                  <span
                    className={`absolute bottom-1 right-1 w-3.5 h-3.5 border border-tromagnon-bg/80 bg-tromagnon-stage/90 flex items-center justify-center ${
                      isPlaying ? "animate-spin-reel" : ""
                    }`}
                  >
                    <span className="w-1 h-1 bg-tromagnon-terracotta" />
                  </span>
                </Link>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-tromagnon-sage truncate">
                    {artistName}
                  </p>
                  <Link
                    href={`/releases/${activeRelease.slug}`}
                    className="block text-sm font-semibold text-tromagnon-bg hover:text-tromagnon-sage truncate leading-snug"
                  >
                    {activeRelease.title}
                  </Link>
                  <p className="text-[11px] text-tromagnon-bg/60 mt-0.5">
                    {activeRelease.release_year} · Bogor Archive
                  </p>
                </div>
              </div>

              {/* 7-Band Live Equalizer + Transport Controls */}
              <div className="flex items-center justify-between gap-3 border-t border-b border-tromagnon-stage-border py-2.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevTrack}
                    aria-label="Previous release"
                    className="w-8 h-8 flex items-center justify-center border border-tromagnon-stage-border text-tromagnon-bg hover:border-tromagnon-sage hover:text-tromagnon-sage transition-colors"
                  >
                    <PixelPrevIcon />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause tape" : "Play tape"}
                    className="w-9 h-8 flex items-center justify-center bg-tromagnon-terracotta text-tromagnon-bg hover:bg-tromagnon-terracotta-soft transition-colors"
                  >
                    {isPlaying ? <PixelPauseIcon /> : <PixelPlayIcon />}
                  </button>
                  <button
                    type="button"
                    onClick={nextTrack}
                    aria-label="Next release"
                    className="w-8 h-8 flex items-center justify-center border border-tromagnon-stage-border text-tromagnon-bg hover:border-tromagnon-sage hover:text-tromagnon-sage transition-colors"
                  >
                    <PixelNextIcon />
                  </button>
                </div>

                {/* 7-Band Spectrum Bars */}
                <div className="flex items-end gap-[3px] h-6 px-1" aria-hidden="true">
                  {bars.map((val, idx) => (
                    <span
                      key={idx}
                      style={{ transform: `scaleY(${val})` }}
                      className={`w-[3px] h-full origin-bottom transition-transform duration-150 ${
                        isPlaying ? "bg-tromagnon-sage" : "bg-tromagnon-stage-border"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Direct Listening Links (from Backend streaming_links) */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[10px] uppercase tracking-[0.1em] text-tromagnon-bg/55">
                  Listen full:
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {externalEntries.length > 0 ? (
                    externalEntries.slice(0, 3).map((item) => (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border border-tromagnon-stage-border px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-tromagnon-sage hover:bg-tromagnon-sage hover:text-tromagnon-stage transition-colors"
                      >
                        {item.label}
                        <PixelArrowUpRightIcon className="w-2.5 h-2.5" />
                      </a>
                    ))
                  ) : (
                    <a
                      href="https://tromagnonrecords.bandcamp.com/music"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-tromagnon-stage-border px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-tromagnon-sage hover:bg-tromagnon-sage hover:text-tromagnon-stage transition-colors"
                    >
                      Bandcamp
                      <PixelArrowUpRightIcon className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed Tactile Trigger Pill */}
      <button
        type="button"
        onClick={() => setDeckExpanded(!isDeckExpanded)}
        className="group flex items-center gap-2.5 border border-tromagnon-ink bg-tromagnon-stage text-tromagnon-bg px-3 py-2 text-xs tromagnon-pixel-shadow-teal hover:bg-[#141E1B] transition-colors"
        aria-expanded={isDeckExpanded}
        aria-label="Toggle Rain City Tape Deck"
      >
        <PixelCassetteIcon
          className={`w-4 h-4 shrink-0 ${
            isPlaying ? "text-tromagnon-terracotta" : "text-tromagnon-sage"
          }`}
        />
        <div className="hidden xl:flex items-center gap-2 max-w-[180px]">
          <span className="font-stamp text-[12px] text-tromagnon-sage leading-none shrink-0">
            {catalogCode}
          </span>
          <span className="truncate font-medium text-[11px] uppercase tracking-[0.06em]">
            {artistName} — {activeRelease.title}
          </span>
        </div>
        <div className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
          {bars.slice(0, 5).map((val, idx) => (
            <span
              key={idx}
              style={{ transform: `scaleY(${val})` }}
              className={`w-[2px] h-full origin-bottom transition-transform duration-150 ${
                isPlaying ? "bg-tromagnon-terracotta" : "bg-tromagnon-sage/60"
              }`}
            />
          ))}
        </div>
      </button>
    </div>
  );
}
