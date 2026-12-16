"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { Release } from "@/types/models";
import { useTapeAudio } from "./TapeAudioContext";
import { PixelRevealImage } from "./PixelRevealImage";
import { PixelPlayIcon } from "./PixelIcons";
import { formatFormatTags, getCatalogCode, getMediaUrl } from "@/lib/utils";
import { playSoftTick } from "@/lib/sfx";

interface ReleasesCatalogClientProps {
  releases: Release[];
}

export function ReleasesCatalogClient({ releases }: ReleasesCatalogClientProps) {
  const [selectedFormat, setSelectedFormat] = useState<string>("ALL");
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const { selectRelease, setCursorPill, sfxEnabled } = useTapeAudio();

  // Only list formats that actually exist in the current catalog
  const availableFormats = useMemo(() => {
    const counts = new Map<string, number>();
    releases.forEach((r) => {
      formatFormatTags(r.format).forEach((f) => {
        counts.set(f, (counts.get(f) || 0) + 1);
      });
    });
    const active = Array.from(counts.keys());
    return active.length > 1 ? ["ALL", ...active] : [];
  }, [releases]);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(releases.map((r) => String(r.release_year)))).sort(
      (a, b) => Number(b) - Number(a)
    );
    return years.length > 1 ? ["ALL", ...years] : [];
  }, [releases]);

  const filtered = useMemo(() => {
    return releases.filter((r) => {
      const formats = formatFormatTags(r.format);
      const matchFormat = selectedFormat === "ALL" || formats.includes(selectedFormat);
      const matchYear = selectedYear === "ALL" || String(r.release_year) === selectedYear;
      return matchFormat && matchYear;
    });
  }, [releases, selectedFormat, selectedYear]);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
      <div className="border-b border-black/15 pb-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.025em]">
            Releases
          </h1>
          <p className="text-sm text-[#565B58] max-w-[38ch]">
            Catalog of releases from Tromagnon Records.
          </p>
        </div>

        {(availableFormats.length > 0 || availableYears.length > 0) && (
          <div className="mt-7 flex flex-wrap items-center gap-6">
            {availableFormats.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by format">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#565B58] mr-1">
                  Format
                </span>
                {availableFormats.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => {
                      playSoftTick(sfxEnabled);
                      setSelectedFormat(fmt);
                    }}
                    className={`rounded-full px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.06em] border transition-colors ${
                      selectedFormat === fmt
                        ? "border-[#111111] bg-[#111111] text-[#F1F0EC]"
                        : "border-black/15 text-[#565B58] hover:border-black/40 hover:text-[#111111]"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            )}

            {availableYears.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by year">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#565B58] mr-1">
                  Year
                </span>
                {availableYears.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      playSoftTick(sfxEnabled);
                      setSelectedYear(yr);
                    }}
                    className={`rounded-full px-3 py-1 font-sans tabular-nums text-[11px] font-medium uppercase tracking-[0.06em] border transition-colors ${
                      selectedYear === yr
                        ? "border-[#111111] bg-[#111111] text-[#F1F0EC]"
                        : "border-black/15 text-[#565B58] hover:border-black/40 hover:text-[#111111]"
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Uniform 1:1 Square Cover Grid — zero cropping, balanced rows */}
      {filtered.length === 0 ? (
        <div className="border-y border-black/15 py-16 text-center space-y-4">
          <p className="font-display text-3xl">No releases match this filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedFormat("ALL");
              setSelectedYear("ALL");
            }}
            className="rounded-full bg-[#111111] text-[#F1F0EC] px-5 py-2 text-xs uppercase tracking-[0.1em]"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((release, idx) => {
            const code = getCatalogCode(release.release_year, idx);
            const formats = formatFormatTags(release.format);

            return (
              <article
                key={release.id}
                onMouseEnter={() => setCursorPill({ label: "View release" })}
                onMouseLeave={() => setCursorPill(null)}
                className="group"
              >
                <Link href={`/releases/${release.slug}`} className="block overflow-hidden bg-[#E7E5DF]">
                  <PixelRevealImage
                    src={getMediaUrl(release.artwork_url)}
                    alt={release.title}
                    eager={idx < 3}
                    className="w-full aspect-square"
                    imgClassName="transition-transform duration-700 ease-tromagnon group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="pt-4 border-b border-black/15 pb-4 flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 font-sans tabular-nums text-[11px] font-medium tracking-[0.04em] text-[#565B58]">
                      <span className="text-[#31605A] font-medium">{code}</span>
                      <span>·</span>
                      <span>{formats[0]}</span>
                      <span>·</span>
                      <span>{release.release_year}</span>
                    </div>
                    <Link
                      href={`/releases/${release.slug}`}
                      className="block font-display text-2xl sm:text-3xl leading-none text-[#111111] group-hover:text-[#31605A] transition-colors truncate"
                    >
                      {release.title}
                    </Link>
                    <p className="text-xs uppercase tracking-[0.08em] text-[#565B58] truncate">
                      {release.artist?.name || "Tromagnon"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectRelease(release, true)}
                    aria-label={`Play ${release.title} in Tape Deck`}
                    className="shrink-0 w-9 h-9 rounded-full border border-black/20 flex items-center justify-center text-[#111111] hover:bg-[#31605A] hover:border-[#31605A] hover:text-[#F1F0EC] transition-colors mt-1"
                  >
                    <PixelPlayIcon className="w-3 h-3" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
