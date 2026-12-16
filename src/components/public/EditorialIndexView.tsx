"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Artist, HeroBanner, LiveEvent, Release } from "@/types/models";
import { useTapeAudio } from "./TapeAudioContext";
import { PixelRevealImage } from "./PixelRevealImage";
import {
  PixelArrowUpRightIcon,
  PixelCrateIcon,
  PixelPlayIcon,
  PixelSatelitIcon,
} from "./PixelIcons";
import { formatDotDate, formatFormatTags, formatGenre, getCatalogCode, getMediaUrl } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface EditorialIndexViewProps {
  heroBanners: HeroBanner[];
  releases: Release[];
  artists: Artist[];
  liveEvents: LiveEvent[];
}

export function EditorialIndexView({
  heroBanners,
  releases,
  artists,
  liveEvents,
}: EditorialIndexViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectRelease, setHomeViewMode, setCursorPill } = useTapeAudio();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".js-editorial-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  const primaryHero = heroBanners[0];
  const marqueeItems = [
    "TROMAGNON RECORDS · BOGOR, INDONESIA",
    "SATELIT · 12 HOMETOWN BANDS PRESSED TO VINYL",
    ...releases.slice(0, 4).map((r) => `${(r.artist?.name || "ROSTER").toUpperCase()} — ${r.title.toUpperCase()}`),
  ];

  return (
    <div ref={containerRef} className="w-full">
      {/* Top Announcement Marquee Ticker (falaci / USS Feed kinetic energy) */}
      <div className="border-b border-tromagnon-ink bg-tromagnon-stage text-tromagnon-bg overflow-hidden py-2">
        <div className="flex w-max animate-tromagnon-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 text-[11px] uppercase tracking-[0.14em]">
              {marqueeItems.map((item, i) => (
                <span key={`${dup}-${i}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 bg-tromagnon-terracotta inline-block" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Asymmetric Editorial Hero */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-14 border-b border-tromagnon-border-strong">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5 js-editorial-reveal">
            <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em]">
              <span className="border border-tromagnon-ink bg-tromagnon-accent text-tromagnon-on-accent px-2.5 py-1 font-semibold">
                INDEX ARCHIVE · EST. BOGOR
              </span>
              <button
                type="button"
                onClick={() => setHomeViewMode("spatial")}
                className="hidden md:inline-flex items-center gap-1.5 border border-tromagnon-border-strong px-2.5 py-1 text-tromagnon-ink hover:bg-tromagnon-elevated transition-colors"
              >
                <PixelCrateIcon className="w-3 h-3" />
                <span>Open 2D Spatial Crate</span>
              </button>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.94] tracking-[-0.025em] text-tromagnon-ink">
              Curating familiar sounds from Rain City.
            </h1>

            <p className="text-base sm:text-lg text-tromagnon-muted max-w-[54ch] leading-relaxed font-light">
              Independent net-record-label and physical audio archive out of Bogor, Indonesia —
              preserving shoegaze, indie rock, midwest emo, slowcore, and noise-pop on cassette,
              vinyl, and the open web.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/releases"
                className="inline-flex items-center gap-2 border border-tromagnon-ink bg-tromagnon-accent text-tromagnon-on-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-tromagnon-accent-hover transition-colors tromagnon-pixel-shadow"
              >
                <span>Explore Catalog ({releases.length})</span>
                <PixelArrowUpRightIcon />
              </Link>
              <Link
                href="/artists"
                className="inline-flex items-center gap-2 border border-tromagnon-border-strong px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-tromagnon-ink hover:bg-tromagnon-elevated transition-colors"
              >
                <span>Meet The Roster</span>
              </Link>
            </div>
          </div>

          {/* Right Featured Artwork Spread */}
          <div className="lg:col-span-5 js-editorial-reveal">
            <div className="border border-tromagnon-ink bg-tromagnon-surface p-2.5 tromagnon-pixel-shadow-teal">
              <PixelRevealImage
                src={getMediaUrl(primaryHero?.image_url || releases[0]?.artwork_url)}
                alt={primaryHero?.title || "Tromagnon Featured Release"}
                eager
                className="w-full aspect-[4/3] border border-tromagnon-border"
              />
              <div className="pt-3 px-1 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-tromagnon-accent font-semibold">
                    FEATURED DISPATCH
                  </p>
                  <p className="text-sm font-semibold truncate">
                    {primaryHero?.title || releases[0]?.title || "Tromagnon Archive"}
                  </p>
                </div>
                <span className="font-stamp text-sm text-tromagnon-muted shrink-0">
                  TR-26
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Horizontal Tactile Swipe Deck (Releases) + Desktop Modular Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 border-b border-tromagnon-border-strong">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="font-display text-3xl sm:text-4xl leading-none tracking-[-0.02em] shrink-0">
              Latest Releases
            </h2>
            <div className="h-px bg-tromagnon-border-strong flex-1 hidden sm:block" />
          </div>
          <Link
            href="/releases"
            className="text-xs uppercase tracking-[0.1em] font-semibold text-tromagnon-accent underline underline-offset-4 hover:text-tromagnon-accent-hover shrink-0"
          >
            Full Catalog →
          </Link>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory">
          {releases.slice(0, 6).map((release, idx) => {
            const code = getCatalogCode(release.release_year, idx);
            const formats = formatFormatTags(release.format);
            return (
              <article
                key={release.id}
                onMouseEnter={() =>
                  setCursorPill({
                    code,
                    label: release.title,
                    sublabel: release.artist?.name || String(release.release_year),
                  })
                }
                onMouseLeave={() => setCursorPill(null)}
                className="group min-w-[260px] sm:min-w-[290px] md:min-w-0 snap-start border border-tromagnon-border-strong bg-tromagnon-bg hover:border-tromagnon-ink transition-colors"
              >
                <div className="flex items-center justify-between border-b border-tromagnon-border px-3 py-1.5 bg-tromagnon-surface text-[10px] uppercase tracking-[0.1em]">
                  <span className="font-stamp text-xs text-tromagnon-accent leading-none">
                    {code}
                  </span>
                  <span className="text-tromagnon-muted">
                    {formats[0]} · {release.release_year}
                  </span>
                </div>

                <Link href={`/releases/${release.slug}`} className="block relative overflow-hidden">
                  <PixelRevealImage
                    src={getMediaUrl(release.artwork_url)}
                    alt={release.title}
                    className="w-full aspect-square border-b border-tromagnon-border"
                  />
                </Link>

                <div className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.08em] text-tromagnon-muted truncate">
                      {release.artist?.name || "Tromagnon Roster"}
                    </p>
                    <Link
                      href={`/releases/${release.slug}`}
                      className="block text-base font-semibold text-tromagnon-ink truncate hover:text-tromagnon-accent"
                    >
                      {release.title}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectRelease(release, true)}
                    aria-label={`Spin ${release.title} in tape deck`}
                    className="shrink-0 w-9 h-9 flex items-center justify-center border border-tromagnon-ink bg-tromagnon-surface hover:bg-tromagnon-accent hover:text-tromagnon-on-accent transition-colors"
                  >
                    <PixelPlayIcon />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Roster List Strip */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="font-display text-3xl sm:text-4xl leading-none tracking-[-0.02em] shrink-0">
              Roster
            </h2>
            <div className="h-px bg-tromagnon-border-strong flex-1 hidden sm:block" />
          </div>
          <Link
            href="/artists"
            className="text-xs uppercase tracking-[0.1em] font-semibold text-tromagnon-accent underline underline-offset-4 hover:text-tromagnon-accent-hover shrink-0"
          >
            All Artists ({artists.length}) →
          </Link>
        </div>

        <ul className="border-t border-tromagnon-border-strong divide-y divide-tromagnon-border-strong">
          {artists.slice(0, 6).map((artist, idx) => (
            <li key={artist.id}>
              <Link
                href={`/artists/${artist.slug}`}
                onMouseEnter={() =>
                  setCursorPill({
                    code: String(idx + 1).padStart(2, "0"),
                    label: artist.name,
                    sublabel: formatGenre(artist.genre),
                  })
                }
                onMouseLeave={() => setCursorPill(null)}
                className="group flex items-center justify-between gap-4 py-4 px-2 hover:bg-tromagnon-surface transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-stamp text-sm text-tromagnon-accent w-7 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl sm:text-4xl text-tromagnon-ink group-hover:translate-x-1.5 transition-transform duration-200 truncate">
                    {artist.name}
                  </span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:inline text-xs uppercase tracking-[0.08em] text-tromagnon-muted">
                    {formatGenre(artist.genre)}
                  </span>
                  <PixelArrowUpRightIcon className="w-4 h-4 text-tromagnon-ink group-hover:text-tromagnon-accent" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* NIGHT STAGE BLOCK: SATELIT & Live Schedule (Dark Contrast Block) */}
      <section className="bg-tromagnon-stage text-tromagnon-bg tromagnon-dotgrid-dark border-t border-b border-tromagnon-stage-border">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 border border-tromagnon-sage/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-tromagnon-sage">
                <PixelSatelitIcon className="w-3.5 h-3.5 text-tromagnon-terracotta" />
                <span>NIGHT STAGE · SATELIT &amp; SHOWCASES</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.98] text-tromagnon-bg">
                Live Dispatches from Bogor &amp; Beyond.
              </h2>
              <p className="text-sm text-tromagnon-bg/70 leading-relaxed max-w-[44ch]">
                From intimate Rain City gigs like Swoon Plaza to collaborative stages like SATELIT
                at Synchronize Festival — arrive early, because every band deserves to be witnessed.
              </p>
              <Link
                href="/live"
                className="inline-flex items-center gap-2 bg-tromagnon-terracotta text-tromagnon-bg px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-tromagnon-terracotta-soft transition-colors"
              >
                <span>Open Live Schedule</span>
                <PixelArrowUpRightIcon />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-tromagnon-stage-border divide-y divide-tromagnon-stage-border">
                {liveEvents.slice(0, 4).map((ev) => (
                  <div
                    key={ev.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-stamp text-sm text-tromagnon-sage shrink-0">
                        {formatDotDate(ev.event_date)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-tromagnon-bg truncate">{ev.venue}</p>
                        <p className="text-xs text-tromagnon-bg/65">
                          {ev.artist?.name || "Tromagnon Showcase"} · {ev.city}, {ev.country}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`self-start sm:self-center px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] border ${
                        ev.status === "upcoming"
                          ? "border-tromagnon-terracotta text-tromagnon-terracotta"
                          : "border-tromagnon-stage-border text-tromagnon-bg/55"
                      }`}
                    >
                      {ev.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
