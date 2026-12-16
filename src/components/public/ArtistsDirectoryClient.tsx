"use client";

import React from "react";
import Link from "next/link";
import type { Artist } from "@/types/models";
import { PixelArrowUpRightIcon } from "./PixelIcons";
import { formatGenre, getMediaUrl } from "@/lib/utils";

interface ArtistsDirectoryClientProps {
  artists: Artist[];
}

export function ArtistsDirectoryClient({ artists }: ArtistsDirectoryClientProps) {
  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
      <div className="border-b border-black/15 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.025em]">
          Artists
        </h1>
        <p className="text-sm text-[#565B58] max-w-[38ch]">
          The bands and projects behind Tromagnon Records.
        </p>
      </div>

      <ul className="divide-y divide-black/15">
        {artists.map((artist, idx) => (
          <li key={artist.id}>
            <Link
              href={`/artists/${artist.slug}`}
              className="group flex items-center justify-between gap-4 py-4 px-1 sm:px-2 hover:bg-black/[0.025] transition-colors"
            >
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                <span className="font-sans tabular-nums text-xs font-medium text-[#31605A] w-7 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="w-12 h-12 sm:w-14 sm:h-14 overflow-hidden shrink-0 bg-[#E7E5DF]">
                  <img
                    src={getMediaUrl(artist.photo_url)}
                    alt={artist.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-tromagnon group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-2xl sm:text-4xl text-[#111111] leading-none group-hover:text-[#31605A] group-hover:translate-x-1 transition-all duration-200 truncate">
                    {artist.name}
                  </h2>
                  <p className="md:hidden font-sans text-[10px] font-medium uppercase tracking-[0.06em] text-[#565B58] mt-1 truncate">
                    {formatGenre(artist.genre)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden md:inline font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-[#565B58]">
                  {formatGenre(artist.genre)}
                </span>
                <span className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#F1F0EC] transition-colors">
                  <PixelArrowUpRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
