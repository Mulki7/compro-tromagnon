import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getNews } from "@/lib/api/news";
import { FALLBACK_NEWS } from "@/lib/fallbackArchive";
import { PixelRevealImage } from "@/components/public/PixelRevealImage";
import { PixelArrowUpRightIcon } from "@/components/public/PixelIcons";
import { formatDotDate, getMediaUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal — Tromagnon Records",
  description: "Notes, announcements, and dispatches from Tromagnon Records.",
};

export default async function NewsPage() {
  const rawNews = await getNews();
  const articles = rawNews.length > 0 ? rawNews : FALLBACK_NEWS;
  const [lead, ...rest] = articles;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20">
      <div className="border-b border-black/15 pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.025em]">
          Journal
        </h1>
        <p className="text-sm text-[#565B58] max-w-[38ch]">
          Notes, announcements, and dispatches.
        </p>
      </div>

      {/* Balanced 5/7 Lead Split — fits completely above the fold on 1440x900 */}
      {lead && (
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-black/15 items-center">
          <Link
            href={`/news/${lead.slug}`}
            className="lg:col-span-5 block bg-[#E7E5DF] overflow-hidden group"
          >
            <PixelRevealImage
              src={getMediaUrl(lead.cover_image_url)}
              alt={lead.title}
              eager
              className="w-full aspect-[4/3] max-h-[380px]"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </Link>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 font-sans tabular-nums text-xs text-[#565B58]">
              <span className="text-[#31605A] font-medium">
                {formatDotDate(lead.published_at || lead.created_at)}
              </span>
              <span>·</span>
              <span>{lead.author || "Tromagnon"}</span>
            </div>

            <Link href={`/news/${lead.slug}`} className="block group">
              <h2 className="font-display text-3xl sm:text-5xl leading-[1.0] tracking-[-0.02em] group-hover:text-[#31605A] transition-colors">
                {lead.title}
              </h2>
            </Link>

            <p className="text-sm sm:text-base text-[#565B58] leading-relaxed line-clamp-4 max-w-[60ch]">
              {lead.content}
            </p>

            <Link
              href={`/news/${lead.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111] underline underline-offset-4 hover:text-[#31605A]"
            >
              <span>Read</span>
              <PixelArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {rest.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <Link href={`/news/${item.slug}`} className="block bg-[#E7E5DF] overflow-hidden">
                <PixelRevealImage
                  src={getMediaUrl(item.cover_image_url)}
                  alt={item.title}
                  className="w-full aspect-[16/10]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </Link>
              <div className="pt-4 space-y-2 border-b border-black/10 pb-4 flex-1">
                <p className="font-sans tabular-nums text-xs font-medium text-[#31605A]">
                  {formatDotDate(item.published_at || item.created_at)}
                </p>
                <Link href={`/news/${item.slug}`} className="block">
                  <h3 className="font-display text-2xl leading-tight group-hover:text-[#31605A] transition-colors">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-xs text-[#565B58] line-clamp-3 leading-relaxed">
                  {item.content}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
