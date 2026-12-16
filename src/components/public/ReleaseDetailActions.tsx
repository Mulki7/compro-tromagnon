"use client";

import React from "react";
import type { Release } from "@/types/models";
import { useTapeAudio } from "./TapeAudioContext";
import { PixelArrowUpRightIcon, PixelPlayIcon } from "./PixelIcons";

export function ReleaseDetailActions({ release }: { release: Release }) {
  const { selectRelease } = useTapeAudio();
  const links = release.streaming_links || {};

  const platforms = [
    links.bandcamp ? { label: "Bandcamp", url: links.bandcamp } : null,
    links.spotify ? { label: "Spotify", url: links.spotify } : null,
    links.apple_music ? { label: "Apple Music", url: links.apple_music } : null,
    links.youtube_music ? { label: "YouTube Music", url: links.youtube_music } : null,
    links.soundcloud ? { label: "SoundCloud", url: links.soundcloud } : null,
    links.deezer ? { label: "Deezer", url: links.deezer } : null,
  ].filter(Boolean) as { label: string; url: string }[];

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => selectRelease(release, true)}
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111111] text-[#F1F0EC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#D8432A] transition-colors"
      >
        <PixelPlayIcon />
        <span>Spin in Rain City Tape Deck</span>
      </button>

      {platforms.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {platforms.map((p) => (
            <a
              key={p.label}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/20 px-3.5 py-1.5 text-xs uppercase tracking-[0.08em] hover:bg-[#111111] hover:text-[#F1F0EC] transition-colors"
            >
              <span>{p.label}</span>
              <PixelArrowUpRightIcon className="w-3 h-3" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
