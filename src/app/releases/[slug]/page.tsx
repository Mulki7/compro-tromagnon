import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getReleaseBySlug, getReleases } from "@/lib/api/releases";
import { FALLBACK_RELEASES } from "@/lib/fallbackArchive";
import { PixelRevealImage } from "@/components/public/PixelRevealImage";
import { ReleaseDetailActions } from "@/components/public/ReleaseDetailActions";
import { formatFormatTags, getCatalogCode, getMediaUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function resolveRelease(slug: string) {
  const live = await getReleaseBySlug(slug);
  if (live) return live;
  return FALLBACK_RELEASES.find((r) => r.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const release = await resolveRelease(params.slug);
  if (!release) return { title: "Release Not Found — Tromagnon Records" };
  return {
    title: `${release.title} — ${release.artist?.name || "Tromagnon Records"}`,
    description: release.description || `Archived release on Tromagnon Records (${release.release_year}).`,
  };
}

export default async function ReleaseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [release, allReleases] = await Promise.all([
    resolveRelease(params.slug),
    getReleases(),
  ]);

  if (!release) notFound();

  const pool = allReleases.length > 0 ? allReleases : FALLBACK_RELEASES;
  const idx = Math.max(0, pool.findIndex((r) => r.slug === release.slug));
  const code = getCatalogCode(release.release_year, idx);
  const formats = formatFormatTags(release.format);
  const related = pool.filter((r) => r.slug !== release.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: release.title,
    datePublished: String(release.release_year),
    byArtist: release.artist ? { "@type": "MusicGroup", name: release.artist.name } : undefined,
    recordLabel: { "@type": "Organization", name: "Tromagnon Records" },
  };

  return (
    <article className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mb-10 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#565B58]">
        <Link href="/releases" className="underline underline-offset-4 hover:text-[#111111]">
          ← Back to Catalog
        </Link>
        <span className="font-sans tabular-nums font-medium">{code}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Borderless Sticky Cover */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="bg-[#E7E5DF] overflow-hidden">
            <PixelRevealImage
              src={getMediaUrl(release.artwork_url)}
              alt={release.title}
              eager
              className="w-full aspect-square"
            />
          </div>
          <ReleaseDetailActions release={release} />
        </div>

        {/* A24 Cinema Billing-Block Credits & Liner Notes */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.025em]">
              {release.title}
            </h1>

            {/* A24 Hairline Billing-Block Table */}
            <dl className="border-t border-b border-black/20 divide-y divide-black/15 text-xs uppercase tracking-[0.1em]">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#565B58]">Artist</dt>
                <dd className="font-semibold text-[#111111]">
                  {release.artist ? (
                    <Link
                      href={`/artists/${release.artist.slug}`}
                      className="underline underline-offset-4 hover:text-[#31605A]"
                    >
                      {release.artist.name}
                    </Link>
                  ) : (
                    "Tromagnon Roster"
                  )}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#565B58]">Catalog No.</dt>
                <dd className="font-stamp text-sm text-[#31605A]">{code}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#565B58]">Format</dt>
                <dd className="flex gap-1.5">
                  {formats.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-black/20 px-2.5 py-0.5 font-pixel text-[9px]"
                    >
                      {f}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#565B58]">Release Year</dt>
                <dd className="font-semibold">{release.release_year}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3">
            <h2 className="font-pixel text-[10px] uppercase tracking-[0.1em] text-[#565B58]">
              [ LINER NOTES ]
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/85 leading-[1.75] max-w-[66ch] whitespace-pre-line font-light">
              {release.description ||
                "Archived in Tromagnon Records' Bogor catalog — curated from the hometown."}
            </p>
          </div>

          {related.length > 0 && (
            <div className="pt-8 border-t border-black/15 space-y-5">
              <h2 className="font-pixel text-[10px] uppercase tracking-[0.1em] text-[#565B58]">
                [ MORE FROM THE ARCHIVE ]
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((item) => (
                  <Link key={item.id} href={`/releases/${item.slug}`} className="group block">
                    <div className="bg-[#E7E5DF] overflow-hidden">
                      <PixelRevealImage
                        src={getMediaUrl(item.artwork_url)}
                        alt={item.title}
                        className="w-full aspect-square"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#565B58] mt-2.5 truncate">
                      {item.artist?.name || "Roster"}
                    </p>
                    <p className="text-sm font-semibold truncate group-hover:text-[#31605A]">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
