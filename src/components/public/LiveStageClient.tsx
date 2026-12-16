"use client";

import React, { useMemo, useState } from "react";
import type { LiveEvent } from "@/types/models";
import { PixelArrowUpRightIcon } from "./PixelIcons";
import { formatDotDate } from "@/lib/utils";
import { playSoftTick } from "@/lib/sfx";
import { useTapeAudio } from "./TapeAudioContext";

interface LiveStageClientProps {
  events: LiveEvent[];
}

export function LiveStageClient({ events }: LiveStageClientProps) {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");
  const { sfxEnabled } = useTapeAudio();

  const upcomingCount = events.filter((e) => e.status === "upcoming").length;
  const pastCount = events.filter((e) => e.status === "past").length;
  const showFilters = upcomingCount > 0 && pastCount > 0;

  const filtered = useMemo(() => {
    if (filter === "all" || !showFilters) return events;
    return events.filter((e) => e.status === filter);
  }, [events, filter, showFilters]);

  return (
    <div className="min-h-[calc(100svh-4rem)] bg-[#050606] text-[#F1F0EC]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-24">
        <div className="border-b border-white/15 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.025em]">
              Live
            </h1>
            <p className="text-sm text-white/65">
              Showcases, tours, and stages.
            </p>
          </div>

          {showFilters && (
            <div className="flex items-center gap-2" role="group" aria-label="Filter live events">
              {(["all", "upcoming", "past"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    playSoftTick(sfxEnabled);
                    setFilter(tab);
                  }}
                  className={`rounded-full px-4 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.08em] border transition-colors ${
                    filter === tab
                      ? "border-[#F1F0EC] bg-[#F1F0EC] text-[#050606]"
                      : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
                  }`}
                >
                  {tab === "upcoming" ? `Upcoming (${upcomingCount})` : tab}
                </button>
              ))}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="border-y border-white/15 py-16 text-center space-y-2">
            <p className="font-display text-3xl">No upcoming shows.</p>
            <p className="text-sm text-white/60">Check back soon for new dates.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/15">
            {filtered.map((ev) => (
              <div
                key={ev.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-white/[0.025] transition-colors px-1"
              >
                <div className="md:col-span-2 font-sans tabular-nums text-sm font-medium tracking-[0.04em] text-[#7DB4A9]">
                  {formatDotDate(ev.event_date)}
                </div>
                <div className="md:col-span-5 min-w-0">
                  <p className="font-display text-2xl sm:text-3xl leading-tight">{ev.venue}</p>
                  <p className="text-xs uppercase tracking-[0.08em] text-white/60 mt-1">
                    {ev.artist?.name || "Tromagnon Showcase"}
                  </p>
                </div>
                <div className="md:col-span-3 text-sm text-white/75">
                  {ev.city}, {ev.country}
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  {ev.status === "upcoming" && ev.ticket_url ? (
                    <a
                      href={ev.ticket_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D8432A] text-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] hover:bg-[#E85B42] transition-colors"
                    >
                      <span>Tickets</span>
                      <PixelArrowUpRightIcon className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-white/50">
                      {ev.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
