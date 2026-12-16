import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewsBySlug } from "@/lib/api/news";
import { FALLBACK_NEWS } from "@/lib/fallbackArchive";
import { PixelRevealImage } from "@/components/public/PixelRevealImage";
import { formatDotDate, getMediaUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function resolveNews(slug: string) {
  const live = await getNewsBySlug(slug);
  if (live) return live;
  return FALLBACK_NEWS.find((n) => n.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await resolveNews(params.slug);
  if (!article) return { title: "Article Not Found — Tromagnon Records" };
  return {
    title: `${article.title} — Tromagnon Journal`,
    description: article.content?.slice(0, 160),
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await resolveNews(params.slug);
  if (!article) notFound();

  return (
    <article className="max-w-[920px] mx-auto px-5 sm:px-8 pt-28 pb-20">
      <div className="mb-10">
        <Link
          href="/news"
          className="text-xs uppercase tracking-[0.12em] text-[#565B58] hover:text-[#111111] underline underline-offset-4"
        >
          ← Back to Journal
        </Link>
      </div>

      <header className="space-y-4 border-b border-black/15 pb-8 mb-10">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.12em] text-[#565B58]">
          <span className="font-stamp text-sm text-[#31605A]">
            {formatDotDate(article.published_at || article.created_at)}
          </span>
          <span>·</span>
          <span>{article.author || "Tromagnon Editorial"}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl leading-[0.96] tracking-[-0.02em]">
          {article.title}
        </h1>
      </header>

      <div className="bg-[#E7E5DF] overflow-hidden mb-10">
        <PixelRevealImage
          src={getMediaUrl(article.cover_image_url)}
          alt={article.title}
          eager
          className="w-full aspect-[16/9]"
        />
      </div>

      <div className="text-base sm:text-lg text-[#111111]/85 leading-[1.85] max-w-[66ch] whitespace-pre-line font-light">
        {article.content}
      </div>
    </article>
  );
}
