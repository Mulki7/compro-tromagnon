"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import type { Artist, HeroBanner, LiveEvent, Release } from "@/types/models";
import { useTapeAudio } from "./TapeAudioContext";
import { PixelRevealImage } from "./PixelRevealImage";
import {
  PixelArrowUpRightIcon,
  PixelCassetteIcon,
  PixelListIcon,
  PixelPlayIcon,
  PixelRainIcon,
  PixelSatelitIcon,
} from "./PixelIcons";
import { formatDotDate, formatFormatTags, formatGenre, getCatalogCode, getMediaUrl } from "@/lib/utils";

gsap.registerPlugin(Draggable);

interface SpatialArchiveCrateProps {
  heroBanners: HeroBanner[];
  releases: Release[];
  artists: Artist[];
  liveEvents: LiveEvent[];
}

// Curated 2D spatial layout positions on a 2200x1360 tactile crate table
const RELEASE_POSITIONS = [
  { x: 180, y: 150, rot: -1.2 },
  { x: 1290, y: 130, rot: 1.4 },
  { x: 140, y: 740, rot: 0.8 },
  { x: 1360, y: 730, rot: -1.1 },
  { x: 1690, y: 380, rot: 1.6 },
  { x: 540, y: 890, rot: -0.7 },
];

const ARTIST_POSITIONS = [
  { x: 520, y: 120, rot: 0.9 },
  { x: 960, y: 840, rot: -1.3 },
  { x: 1690, y: 800, rot: 0.7 },
];

export function SpatialArchiveCrate({
  heroBanners,
  releases,
  artists,
  liveEvents,
}: SpatialArchiveCrateProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hasDragged, setHasDragged] = useState(false);

  const { selectRelease, setHomeViewMode, setCursorPill } = useTapeAudio();

  const primaryHero = heroBanners[0];
  const primaryLive = liveEvents[0];

  useEffect(() => {
    const viewport = viewportRef.current;
    const board = boardRef.current;
    if (!viewport || !board || typeof window === "undefined") return;
    if (window.innerWidth < 768) return;

    // Center the 2200x1360 crate table inside the current viewport
    const startX = Math.round((viewport.clientWidth - 2200) / 2);
    const startY = Math.round((viewport.clientHeight - 1360) / 2);
    gsap.set(board, { x: startX, y: startY });
    setCoords({ x: 0, y: 0 });

    const [draggable] = Draggable.create(board, {
      type: "x,y",
      bounds: viewport,
      edgeResistance: 0.65,
      zIndexBoost: false,
      dragClickables: false,
      allowNativeTouchScrolling: false,
      onDragStart: () => {
        isDraggingRef.current = true;
        setHasDragged(true);
      },
      onDrag: function () {
        setCoords({
          x: Math.round((this.x - startX) / 4),
          y: Math.round((this.y - startY) / 4),
        });
      },
      onDragEnd: () => {
        window.setTimeout(() => {
          isDraggingRef.current = false;
        }, 80);
      },
    });

    // Allow trackpad / mouse-wheel 2D panning smoothly
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const curX = Number(gsap.getProperty(board, "x")) || 0;
      const curY = Number(gsap.getProperty(board, "y")) || 0;
      const minX = Math.min(0, viewport.clientWidth - 2200);
      const minY = Math.min(0, viewport.clientHeight - 1360);
      const nextX = Math.max(minX, Math.min(0, curX - e.deltaX));
      const nextY = Math.max(minY, Math.min(0, curY - e.deltaY));

      gsap.to(board, {
        x: nextX,
        y: nextY,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: () => {
          draggable?.update();
          const gx = Number(gsap.getProperty(board, "x")) || 0;
          const gy = Number(gsap.getProperty(board, "y")) || 0;
          setCoords({
            x: Math.round((gx - startX) / 4),
            y: Math.round((gy - startY) / 4),
          });
        },
      });
      setHasDragged(true);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      viewport.removeEventListener("wheel", onWheel);
      draggable?.kill();
    };
  }, []);

  const recenterBoard = () => {
    const viewport = viewportRef.current;
    const board = boardRef.current;
    if (!viewport || !board) return;
    const startX = Math.round((viewport.clientWidth - 2200) / 2);
    const startY = Math.round((viewport.clientHeight - 1360) / 2);
    gsap.to(board, {
      x: startX,
      y: startY,
      duration: 0.65,
      ease: "power3.out",
      onComplete: () => setCoords({ x: 0, y: 0 }),
    });
  };

  const guardClick = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      ref={viewportRef}
      aria-label="Interactive Tromagnon 2D Spatial Archive Crate"
      className="relative isolate z-0 w-full h-[calc(100dvh-3.5rem)] overflow-hidden bg-tromagnon-bg tromagnon-dotgrid select-none cursor-grab active:cursor-grabbing hidden md:block"
    >
      {/* Top-Left Live Coordinate HUD */}
      <div className="pointer-events-none absolute top-4 left-6 z-30 flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.12em] text-tromagnon-muted">
        <span className="inline-flex items-center gap-1.5 border border-tromagnon-border-strong bg-tromagnon-bg/95 px-2.5 py-1 text-tromagnon-ink">
          <PixelRainIcon className="w-3 h-3 text-tromagnon-accent" />
          <span>
            X:{coords.x >= 0 ? `+${coords.x}` : coords.x} · Y:{coords.y >= 0 ? `+${coords.y}` : coords.y}
          </span>
        </span>
        {!hasDragged && (
          <span className="border border-tromagnon-accent bg-tromagnon-accent text-tromagnon-on-accent px-2.5 py-1 animate-pulse">
            [ DRAG OR PAN TO EXPLORE CRATE ]
          </span>
        )}
      </div>

      {/* Top-Right Recenter + Index Escape Hatch */}
      <div className="absolute top-4 right-6 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={recenterBoard}
          className="border border-tromagnon-border-strong bg-tromagnon-bg/95 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-tromagnon-ink hover:bg-tromagnon-elevated transition-colors"
        >
          Recenter [0,0]
        </button>
        <button
          type="button"
          onClick={() => setHomeViewMode("index")}
          className="inline-flex items-center gap-1.5 border border-tromagnon-ink bg-tromagnon-ink text-tromagnon-bg px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] hover:bg-tromagnon-accent transition-colors"
        >
          <PixelListIcon className="w-3.5 h-3.5" />
          <span>Index View</span>
        </button>
      </div>

      {/* 2200x1360 Draggable Spatial Board */}
      <div
        ref={boardRef}
        className="relative w-[2200px] h-[1360px] will-change-transform"
      >
        {/* CENTER ANCHOR: Tromagnon Label Stamp & Hero Dispatch */}
        <div
          style={{ left: 790, top: 420 }}
          className="absolute w-[480px] border border-tromagnon-ink bg-tromagnon-bg p-6 tromagnon-pixel-shadow z-10"
        >
          <div className="flex items-center justify-between border-b border-tromagnon-border-strong pb-3 mb-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-tromagnon-accent">
              ARCHIVE 00 · RAIN CITY, BOGOR
            </span>
            <span className="font-stamp text-sm text-tromagnon-ink">EST. 2015</span>
          </div>

          <h1 className="font-display text-5xl leading-[0.95] tracking-[-0.02em] text-tromagnon-ink">
            Tromagnon Records
          </h1>
          <p className="mt-3 text-sm text-tromagnon-muted leading-relaxed">
            An independent net-record-label curating familiar sounds from the hometown —
            shoegaze, midwest emo, slowcore, indie rock, and noise-pop archived to tape, wax,
            and the open web.
          </p>

          {primaryHero && (
            <div className="mt-5 border border-tromagnon-border-strong bg-tromagnon-stage text-tromagnon-bg p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-tromagnon-sage">
                  <PixelSatelitIcon className="w-3 h-3 text-tromagnon-terracotta" />
                  <span>FEATURED DISPATCH</span>
                </div>
                <p className="text-sm font-semibold truncate mt-0.5">{primaryHero.title}</p>
              </div>
              <Link
                href={primaryHero.cta_link || "/releases"}
                onClick={guardClick}
                className="shrink-0 inline-flex items-center gap-1 bg-tromagnon-terracotta text-tromagnon-bg px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:bg-tromagnon-terracotta-soft transition-colors"
              >
                <span>{primaryHero.cta_text || "Open"}</span>
                <PixelArrowUpRightIcon className="w-3 h-3" />
              </Link>
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-tromagnon-border flex items-center justify-between text-[11px] uppercase tracking-[0.08em]">
            <span className="text-tromagnon-muted">
              {releases.length} Releases · {artists.length} Roster
            </span>
            <Link
              href="/releases"
              onClick={guardClick}
              className="font-semibold text-tromagnon-accent underline underline-offset-4 hover:text-tromagnon-accent-hover"
            >
              Browse Full Catalog →
            </Link>
          </div>
        </div>

        {/* RELEASE ARTIFACT CARDS (with Vinyl-Peek Hover + Instant Play in Tape Deck) */}
        {releases.slice(0, RELEASE_POSITIONS.length).map((release, idx) => {
          const pos = RELEASE_POSITIONS[idx];
          const code = getCatalogCode(release.release_year, idx);
          const formats = formatFormatTags(release.format);
          return (
            <div
              key={release.id}
              style={{
                left: pos.x,
                top: pos.y,
                transform: `rotate(${pos.rot}deg)`,
              }}
              onMouseEnter={() =>
                setCursorPill({
                  code,
                  label: release.title,
                  sublabel: release.artist?.name || String(release.release_year),
                })
              }
              onMouseLeave={() => setCursorPill(null)}
              className="group absolute w-[268px] border border-tromagnon-ink bg-tromagnon-bg transition-transform duration-300 ease-tromagnon hover:scale-[1.03] hover:z-20 tromagnon-pixel-shadow"
            >
              {/* Vinyl / Cassette Peek Disc behind sleeve */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 top-10 w-24 h-24 rounded-full bg-tromagnon-stage border-2 border-tromagnon-ink transition-transform duration-300 ease-tromagnon group-hover:translate-x-5 -z-10 flex items-center justify-center"
              >
                <div className="w-7 h-7 rounded-full bg-tromagnon-terracotta border border-tromagnon-bg/40" />
              </div>

              <div className="flex items-center justify-between border-b border-tromagnon-border px-3 py-1.5 bg-tromagnon-surface text-[10px] uppercase tracking-[0.1em]">
                <span className="font-stamp text-xs text-tromagnon-accent leading-none">
                  {code}
                </span>
                <span className="text-tromagnon-muted">{formats[0]}</span>
              </div>

              <Link href={`/releases/${release.slug}`} onClick={guardClick} className="block">
                <PixelRevealImage
                  src={getMediaUrl(release.artwork_url)}
                  alt={`${release.title} cover`}
                  eager
                  className="w-full aspect-square border-b border-tromagnon-border"
                />
              </Link>

              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-tromagnon-muted truncate">
                    {release.artist?.name || "Tromagnon Roster"}
                  </p>
                  <Link
                    href={`/releases/${release.slug}`}
                    onClick={guardClick}
                    className="block text-sm font-semibold text-tromagnon-ink truncate hover:text-tromagnon-accent"
                  >
                    {release.title}
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    selectRelease(release, true);
                  }}
                  aria-label={`Load ${release.title} in tape deck`}
                  className="shrink-0 w-8 h-8 flex items-center justify-center border border-tromagnon-ink bg-tromagnon-surface hover:bg-tromagnon-accent hover:text-tromagnon-on-accent transition-colors"
                >
                  <PixelPlayIcon className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}

        {/* ROSTER POLAROID / DOSSIER CARDS */}
        {artists.slice(0, ARTIST_POSITIONS.length).map((artist, idx) => {
          const pos = ARTIST_POSITIONS[idx];
          return (
            <Link
              key={artist.id}
              href={`/artists/${artist.slug}`}
              onClick={guardClick}
              style={{
                left: pos.x,
                top: pos.y,
                transform: `rotate(${pos.rot}deg)`,
              }}
              onMouseEnter={() =>
                setCursorPill({
                  code: "ROSTER",
                  label: artist.name,
                  sublabel: formatGenre(artist.genre),
                })
              }
              onMouseLeave={() => setCursorPill(null)}
              className="group absolute w-[240px] border border-tromagnon-border-strong bg-tromagnon-surface p-2.5 hover:border-tromagnon-ink hover:z-20 transition-all duration-200 tromagnon-pixel-shadow-teal"
            >
              <PixelRevealImage
                src={getMediaUrl(artist.photo_url)}
                alt={artist.name}
                eager
                className="w-full aspect-[4/3] border border-tromagnon-border"
              />
              <div className="pt-2.5 flex items-baseline justify-between gap-2">
                <h2 className="font-display text-xl leading-none text-tromagnon-ink group-hover:text-tromagnon-accent">
                  {artist.name}
                </h2>
                <PixelArrowUpRightIcon className="w-3.5 h-3.5 text-tromagnon-muted shrink-0" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.1em] text-tromagnon-muted mt-1 truncate">
                {formatGenre(artist.genre)}
              </p>
            </Link>
          );
        })}

        {/* DARK STAGE / SATELIT TICKET STUB */}
        {primaryLive && (
          <Link
            href="/live"
            onClick={guardClick}
            style={{ left: 950, top: 150, transform: "rotate(-1deg)" }}
            className="absolute w-[290px] border border-tromagnon-sage/60 bg-tromagnon-stage text-tromagnon-bg p-4 tromagnon-pixel-shadow-dark hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-tromagnon-sage border-b border-tromagnon-stage-border pb-2">
              <span className="inline-flex items-center gap-1.5">
                <PixelCassetteIcon className="w-3.5 h-3.5 text-tromagnon-terracotta" />
                LIVE DISPATCH
              </span>
              <span>{formatDotDate(primaryLive.event_date)}</span>
            </div>
            <p className="font-display text-2xl mt-2.5 leading-tight text-tromagnon-bg">
              {primaryLive.venue}
            </p>
            <p className="text-xs text-tromagnon-sage mt-1">
              {primaryLive.artist?.name || "Tromagnon Showcase"} · {primaryLive.city}
            </p>
            <div className="mt-3 pt-2 border-t border-tromagnon-stage-border flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-tromagnon-terracotta">
              <span>View Stage Schedule</span>
              <PixelArrowUpRightIcon className="w-3 h-3" />
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
