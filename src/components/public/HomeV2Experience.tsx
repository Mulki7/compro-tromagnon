"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Artist, HeroBanner, LiveEvent, Release } from "@/types/models";
import { useTapeAudio } from "./TapeAudioContext";
import { HeroBannerV2 } from "./HeroBannerV2";
import { PixelRevealImage } from "./PixelRevealImage";
import { PixelArrowUpRightIcon, PixelPlayIcon } from "./PixelIcons";
import { formatFormatTags, formatGenre, getCatalogCode, getMediaUrl } from "@/lib/utils";

gsap.registerPlugin(Draggable, ScrollTrigger);

interface HomeV2ExperienceProps {
  heroBanners: HeroBanner[];
  releases: Release[];
  artists: Artist[];
  liveEvents: LiveEvent[];
}

const STRIP_HEIGHTS = [
  "h-[280px] sm:h-[320px] lg:h-[350px]",
  "h-[310px] sm:h-[360px] lg:h-[400px]",
  "h-[290px] sm:h-[335px] lg:h-[370px]",
  "h-[325px] sm:h-[380px] lg:h-[420px]",
  "h-[295px] sm:h-[345px] lg:h-[385px]",
  "h-[315px] sm:h-[370px] lg:h-[410px]",
];

const MONKS_OFFSETS = ["md:mt-0", "md:mt-14", "md:mt-4", "md:mt-20"];

export function HomeV2Experience({
  heroBanners,
  releases,
  artists,
}: HomeV2ExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stripTrackRef = useRef<HTMLDivElement>(null);
  const stripViewportRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const { setPlaylist, selectRelease, setCursorPill } = useTapeAudio();

  useEffect(() => {
    if (releases.length > 0) setPlaylist(releases);
  }, [releases, setPlaylist]);

  const filmstripItems = useMemo(() => {
    const items: Array<{
      id: string;
      title: string;
      subtitle: string;
      image: string;
      href: string;
      cursorLabel: string;
      isSquareCover: boolean;
    }> = [];

    releases.slice(0, 6).forEach((r) => {
      items.push({
        id: `rel-${r.id}`,
        title: r.title,
        subtitle: `${r.artist?.name || "Tromagnon"} · ${r.release_year}`,
        image: getMediaUrl(r.artwork_url),
        href: `/releases/${r.slug}`,
        cursorLabel: "View release",
        isSquareCover: true,
      });
    });

    artists.slice(0, 4).forEach((a) => {
      items.push({
        id: `art-${a.id}`,
        title: a.name,
        subtitle: formatGenre(a.genre),
        image: getMediaUrl(a.photo_url),
        href: `/artists/${a.slug}`,
        cursorLabel: "View artist",
        isSquareCover: false,
      });
    });

    return items.slice(0, 8);
  }, [releases, artists]);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced) {
        gsap.from(".js-v2-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".js-auge-section",
            start: "top 75%",
            once: true,
          },
        });
      }

      const track = stripTrackRef.current;
      const viewport = stripViewportRef.current;
      if (!track || !viewport) return;

      const getBounds = () => {
        const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
        return { minX: -overflow, maxX: 0 };
      };

      const [drag] = Draggable.create(track, {
        type: "x",
        bounds: getBounds(),
        edgeResistance: 0.7,
        zIndexBoost: false,
        dragClickables: false,
        onDragStart: () => {
          isDraggingRef.current = true;
        },
        onDragEnd: () => {
          window.setTimeout(() => {
            isDraggingRef.current = false;
          }, 80);
        },
      });

      const onResize = () => drag?.applyBounds(getBounds());
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        drag?.kill();
      };
    },
    { scope: rootRef, dependencies: [filmstripItems.length] }
  );

  const guardClick = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div ref={rootRef} className="w-full">
      {/* =========================================================
          HERO — Full-Bleed Admin-Managed Banner Slider
         ========================================================= */}
      <HeroBannerV2 banners={heroBanners} />

      {/* =========================================================
          ACT 1 — BORDERLESS HORIZONTAL FILMSTRIP (Auge-XP DNA)
         ========================================================= */}
      <section
        id="filmstrip"
        aria-label="Featured Archive"
        className="js-auge-section relative w-full bg-[#F1F0EC] text-[#111111] pt-16 sm:pt-20 pb-12 overflow-hidden"
      >
        <div
          ref={stripViewportRef}
          className="w-full overflow-x-auto md:overflow-hidden cursor-grab active:cursor-grabbing select-none"
        >
          <div
            ref={stripTrackRef}
            className="flex items-start gap-4 px-5 sm:px-8 lg:px-12 w-max pb-4"
          >
            {filmstripItems.map((item, idx) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={guardClick}
                onMouseEnter={() => setCursorPill({ label: item.cursorLabel })}
                onMouseLeave={() => setCursorPill(null)}
                className="group block w-[270px] sm:w-[320px] lg:w-[360px] shrink-0"
              >
                <div
                  className={`w-full overflow-hidden bg-[#E7E5DF] ${
                    item.isSquareCover
                      ? "aspect-square"
                      : STRIP_HEIGHTS[idx % STRIP_HEIGHTS.length]
                  }`}
                >
                  <PixelRevealImage
                    src={item.image}
                    alt={item.title}
                    eager={idx < 3}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-tromagnon group-hover:scale-[1.04]"
                  />
                </div>

                <div className="pt-3 space-y-0.5">
                  <p className="text-[13px] font-bold uppercase tracking-[-0.01em] text-[#111111] leading-tight truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#565B58] truncate">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Editorial Lockup: Monumental Wordmark + Crisp 2-Line Manifesto */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7 js-v2-reveal min-w-0">
              <h2 className="font-sans font-extrabold uppercase text-[clamp(2.75rem,6.2vw,6.25rem)] leading-[0.88] tracking-[-0.04em] text-[#111111] select-none">
                TROMAGNON
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 js-v2-reveal pb-1">
              <p className="text-[16px] sm:text-[18px] leading-[1.45] text-[#111111] max-w-[38ch]">
                Independent record label curating familiar sounds from the hometown.
              </p>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#565B58]">
                Est. 2015 · Physical &amp; Digital Archive
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ACT 3A — STAGGERED 4-COL ARTISTS (Monks Cadence)
         ========================================================= */}
      <section
        aria-label="Artists"
        className="w-full bg-[#F1F0EC] text-[#111111] pt-16 sm:pt-24 pb-20 border-t border-black/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-12">
            <h2 className="font-display text-4xl sm:text-6xl leading-[0.95] tracking-[-0.02em]">
              Artists
            </h2>
            <Link
              href="/artists"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-semibold text-[#111111] underline underline-offset-4 hover:text-[#31605A]"
            >
              <span>All Artists ({artists.length})</span>
              <PixelArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {artists.slice(0, 4).map((artist, idx) => {
              const primaryGenre = formatGenre(artist.genre).split(" · ")[0];

              return (
                <Link
                  key={artist.id}
                  href={`/artists/${artist.slug}`}
                  onMouseEnter={() => setCursorPill({ label: "View artist" })}
                  onMouseLeave={() => setCursorPill(null)}
                  className={`group block ${MONKS_OFFSETS[idx % MONKS_OFFSETS.length]}`}
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#E7E5DF]">
                    <PixelRevealImage
                      src={getMediaUrl(artist.photo_url)}
                      alt={artist.name}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 ease-tromagnon group-hover:scale-[1.04]"
                    />
                    {/* Scrim-backed numeral so contrast never fails over bright photos */}
                    <span className="pointer-events-none absolute top-3 right-3 bg-[#050606]/70 backdrop-blur-sm text-[#F1F0EC] px-2 py-0.5 font-sans tabular-nums text-[11px] font-medium tracking-[0.04em]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="pt-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl leading-none text-[#111111] group-hover:text-[#31605A] transition-colors truncate">
                        {artist.name}
                      </h3>
                      <span className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#F1F0EC] transition-colors shrink-0">
                        <PixelArrowUpRightIcon className="w-3 h-3" />
                      </span>
                    </div>
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-[#565B58]">
                      {primaryGenre}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          ACT 3B — RELEASES CATALOG INDEX (A24 Hairline Rules)
         ========================================================= */}
      <section
        aria-label="Latest Releases"
        className="w-full bg-[#F1F0EC] text-[#111111] py-20 border-t border-black/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-4xl sm:text-5xl leading-none tracking-[-0.02em]">
              Releases
            </h2>
            <Link
              href="/releases"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-semibold underline underline-offset-4 hover:text-[#31605A]"
            >
              <span>All Releases</span>
              <PixelArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border-t border-b border-black/20 divide-y divide-black/15">
            {releases.slice(0, 6).map((release, idx) => {
              const code = getCatalogCode(release.release_year, idx);
              const formats = formatFormatTags(release.format);
              return (
                <div
                  key={release.id}
                  onMouseEnter={() => setCursorPill({ label: "View release" })}
                  onMouseLeave={() => setCursorPill(null)}
                  className="group grid grid-cols-12 gap-3 items-center py-4 hover:bg-black/[0.025] transition-colors px-1"
                >
                  <div className="col-span-3 sm:col-span-2 font-sans tabular-nums text-xs text-[#31605A] font-semibold tracking-[0.04em]">
                    {code}
                  </div>
                  <div className="col-span-9 sm:col-span-4 min-w-0">
                    <Link
                      href={`/releases/${release.slug}`}
                      className="font-display text-2xl sm:text-3xl leading-none text-[#111111] group-hover:text-[#31605A] transition-colors block truncate"
                    >
                      {release.title}
                    </Link>
                  </div>
                  <div className="col-span-6 sm:col-span-3 text-xs uppercase tracking-[0.08em] text-[#565B58] truncate">
                    {release.artist?.name || "Tromagnon"}
                  </div>
                  <div className="hidden sm:flex sm:col-span-2 items-center gap-2 font-sans text-[11px] font-medium text-[#565B58]">
                    <span>{formats[0]}</span>
                    <span>·</span>
                    <span className="tabular-nums">{release.release_year}</span>
                  </div>
                  <div className="col-span-6 sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => selectRelease(release, true)}
                      aria-label={`Play ${release.title} in Tape Deck`}
                      className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center text-[#111111] hover:bg-[#31605A] hover:border-[#31605A] hover:text-[#F1F0EC] transition-colors"
                    >
                      <PixelPlayIcon className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
