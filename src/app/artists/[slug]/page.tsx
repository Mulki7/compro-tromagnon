import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArtistBySlug } from "@/lib/api/artists";
import { getReleases } from "@/lib/api/releases";
import { getLiveEvents } from "@/lib/api/live";
import { FALLBACK_ARTISTS, FALLBACK_LIVE, FALLBACK_RELEASES } from "@/lib/fallbackArchive";
import { PixelRevealImage } from "@/components/public/PixelRevealImage";
import { PixelArrowUpRightIcon } from "@/components/public/PixelIcons";
import { formatDotDate, formatGenre, getMediaUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function resolveArtist(slug: string) {
  const live = await getArtistBySlug(slug);
  if (live) return live;
  return FALLBACK_ARTISTS.find((a) => a.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const artist = await resolveArtist(params.slug);
  if (!artist) return { title: "Artist Not Found — Tromagnon Records" };
  return {
    title: `${artist.name} — Tromagnon Records`,
    description: artist.bio || `${artist.name} on Tromagnon Records.`,
  };
}

export default async function ArtistDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [artist, rawReleases, rawLive] = await Promise.all([
    resolveArtist(params.slug),
    getReleases(),
    getLiveEvents(),
  ]);

  if (!artist) notFound();

  const allReleases = rawReleases.length > 0 ? rawReleases : FALLBACK_RELEASES;
  const allLive = rawLive.length > 0 ? rawLive : FALLBACK_LIVE;

  const artistReleases = allReleases.filter(
    (r) => r.artist_id === artist.id || r.artist?.slug === artist.slug
  );
  const artistShows = allLive.filter(
    (e) => e.artist_id === artist.id || e.artist?.slug === artist.slug
  );
  const socials = Object.entries(artist.social_links || {}).filter(([, val]) => Boolean(val));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: artist.name,
    genre: formatGenre(artist.genre),
    description: artist.bio,
  };

  return (
    <article className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-10">
        <Link
          href="/artists"
          className="text-xs uppercase tracking-[0.12em] text-[#565B58] hover:text-[#111111] underline underline-offset-4"
        >
          ← Back to Roster
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-black/15 pb-14">
        <div className="lg:col-span-6 bg-[#E7E5DF] overflow-hidden">
          <PixelRevealImage
            src={getMediaUrl(artist.photo_url)}
            alt={artist.name}
            eager
            className="w-full aspect-[4/3]"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-block rounded-full border border-black/20 px-3 py-1 font-pixel text-[10px] uppercase tracking-[0.08em] text-[#31605A]">
              {formatGenre(artist.genre)}
            </span>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.025em]">
              {artist.name}
            </h1>
            <p className="text-base sm:text-lg text-[#111111]/85 leading-[1.75] max-w-[66ch] font-light whitespace-pre-line">
              {artist.bio || "Part of Tromagnon Records' Bogor independent music roster."}
            </p>
          </div>

          {socials.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-black/10">
              {socials.map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/20 px-4 py-1.5 text-xs uppercase tracking-[0.08em] hover:bg-[#111111] hover:text-[#F1F0EC] transition-colors"
                >
                  <span>{key}</span>
                  <PixelArrowUpRightIcon className="w-3 h-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Borderless Discography */}
      <section className="py-14 border-b border-black/15">
        <h2 className="font-display text-3xl sm:text-4xl mb-8">Discography</h2>
        {artistReleases.length === 0 ? (
          <p className="text-sm text-[#565B58]">
            No catalog entries linked yet — explore the full{" "}
            <Link href="/releases" className="underline text-[#31605A]">
              Tromagnon catalog
            </Link>
            .
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artistReleases.map((rel) => (
              <Link key={rel.id} href={`/releases/${rel.slug}`} className="group block">
                <div className="bg-[#E7E5DF] overflow-hidden">
                  <PixelRevealImage
                    src={getMediaUrl(rel.artwork_url)}
                    alt={rel.title}
                    className="w-full aspect-square"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-2 border-b border-black/10 pb-3">
                  <p className="font-display text-2xl group-hover:text-[#31605A] truncate">
                    {rel.title}
                  </p>
                  <span className="font-stamp text-sm text-[#565B58] shrink-0">
                    {rel.release_year}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {artistShows.length > 0 && (
        <section className="py-14">
          <h2 className="font-display text-3xl sm:text-4xl mb-6">Stage Archive</h2>
          <div className="border-t border-black/15 divide-y divide-black/15">
            {artistShows.map((ev) => (
              <div key={ev.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{ev.venue}</p>
                  <p className="text-xs text-[#565B58]">
                    {ev.city}, {ev.country}
                  </p>
                </div>
                <span className="font-stamp text-sm text-[#31605A]">
                  {formatDotDate(ev.event_date)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
