"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Release } from "@/types/models";
import { FALLBACK_RELEASES } from "@/lib/fallbackArchive";
import { playSoftTick, playTapeClick } from "@/lib/sfx";

export type HomeViewMode = "spatial" | "index";
export type NavChromeTone = "light" | "dark";

export interface CursorPillData {
  label: string;
  sublabel?: string;
  code?: string;
}

interface TapeAudioContextValue {
  playlist: Release[];
  activeIndex: number;
  activeRelease: Release | null;
  isPlaying: boolean;
  isDeckExpanded: boolean;
  sfxEnabled: boolean;
  homeViewMode: HomeViewMode;
  cursorPill: CursorPillData | null;
  heroNavTone: NavChromeTone | null;
  setPlaylist: (releases: Release[]) => void;
  selectRelease: (release: Release, autoPlay?: boolean) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setDeckExpanded: (expanded: boolean) => void;
  toggleSfx: () => void;
  setHomeViewMode: (mode: HomeViewMode) => void;
  setCursorPill: (data: CursorPillData | null) => void;
  setHeroNavTone: (tone: NavChromeTone | null) => void;
}

const TapeAudioContext = createContext<TapeAudioContextValue | null>(null);

export function TapeAudioProvider({ children }: { children: React.ReactNode }) {
  const [playlist, setPlaylistState] = useState<Release[]>(FALLBACK_RELEASES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDeckExpanded, setDeckExpandedState] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [homeViewMode, setHomeViewModeState] = useState<HomeViewMode>("spatial");
  const [cursorPill, setCursorPill] = useState<CursorPillData | null>(null);
  const [heroNavTone, setHeroNavTone] = useState<NavChromeTone | null>(null);

  // Respect prefers-reduced-motion: default to clean Index mode for motion-sensitive users
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHomeViewModeState("index");
    }
  }, []);

  const setPlaylist = useCallback((releases: Release[]) => {
    if (releases && releases.length > 0) {
      setPlaylistState(releases);
    }
  }, []);

  const selectRelease = useCallback(
    (release: Release, autoPlay = true) => {
      playTapeClick(sfxEnabled);
      setPlaylistState((prev) => {
        const idx = prev.findIndex((r) => r.id === release.id || r.slug === release.slug);
        if (idx >= 0) {
          setActiveIndex(idx);
          return prev;
        }
        const next = [release, ...prev];
        setActiveIndex(0);
        return next;
      });
      if (autoPlay) setIsPlaying(true);
      setDeckExpandedState(true);
    },
    [sfxEnabled]
  );

  const togglePlay = useCallback(() => {
    playTapeClick(sfxEnabled);
    setIsPlaying((prev) => !prev);
  }, [sfxEnabled]);

  const nextTrack = useCallback(() => {
    playSoftTick(sfxEnabled);
    setActiveIndex((prev) => (playlist.length > 0 ? (prev + 1) % playlist.length : 0));
  }, [playlist.length, sfxEnabled]);

  const prevTrack = useCallback(() => {
    playSoftTick(sfxEnabled);
    setActiveIndex((prev) => (playlist.length > 0 ? (prev - 1 + playlist.length) % playlist.length : 0));
  }, [playlist.length, sfxEnabled]);

  const setDeckExpanded = useCallback(
    (expanded: boolean) => {
      playSoftTick(sfxEnabled);
      setDeckExpandedState(expanded);
    },
    [sfxEnabled]
  );

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) playSoftTick(true);
      return next;
    });
  }, []);

  const setHomeViewMode = useCallback(
    (mode: HomeViewMode) => {
      playTapeClick(sfxEnabled);
      setHomeViewModeState(mode);
    },
    [sfxEnabled]
  );

  const activeRelease = playlist[activeIndex] ?? playlist[0] ?? null;

  return (
    <TapeAudioContext.Provider
      value={{
        playlist,
        activeIndex,
        activeRelease,
        isPlaying,
        isDeckExpanded,
        sfxEnabled,
        homeViewMode,
        cursorPill,
        heroNavTone,
        setPlaylist,
        selectRelease,
        togglePlay,
        nextTrack,
        prevTrack,
        setDeckExpanded,
        toggleSfx,
        setHomeViewMode,
        setCursorPill,
        setHeroNavTone,
      }}
    >
      {children}
    </TapeAudioContext.Provider>
  );
}

export function useTapeAudio() {
  const ctx = useContext(TapeAudioContext);
  if (!ctx) {
    throw new Error("useTapeAudio must be used within TapeAudioProvider");
  }
  return ctx;
}
