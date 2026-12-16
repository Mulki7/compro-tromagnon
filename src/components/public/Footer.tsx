"use client";

import React from "react";
import Link from "next/link";
import { PixelArrowUpRightIcon } from "./PixelIcons";

const FOOTER_LINKS = [
  { label: "Releases", href: "/releases" },
  { label: "Artists", href: "/artists" },
  { label: "Live", href: "/live" },
  { label: "Journal", href: "/news" },
];

/**
 * Clean Monks-inspired charcoal footer unified strictly to Tromagnon's
 * neutral + Sage (#7DB4A9) palette (no clashing yellow, no redundant tags).
 */
export function Footer() {
  return (
    <footer className="bg-[#0A0D0C] text-[#F1F0EC] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div className="space-y-2.5">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#7DB4A9]">
              Tromagnon Records
            </p>
            <p className="font-display text-3xl sm:text-5xl leading-[1.0] tracking-[-0.02em] max-w-[18ch]">
              Curating familiar sounds from the hometown.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: "Instagram", href: "https://www.instagram.com/tromagnonrecords/" },
              { label: "Bandcamp", href: "https://tromagnonrecords.bandcamp.com/music" },
            ].map((ext) => (
              <a
                key={ext.label}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.1em] text-[#F1F0EC] hover:bg-[#F1F0EC] hover:text-[#0A0D0C] transition-colors"
              >
                <span>{ext.label}</span>
                <PixelArrowUpRightIcon className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-white/10">
          {FOOTER_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-center justify-between py-5 sm:py-7 transition-colors"
              >
                <span className="font-display text-4xl sm:text-6xl lg:text-7xl leading-none tracking-[-0.025em] text-[#F1F0EC] group-hover:text-[#7DB4A9] transition-colors">
                  {item.label}
                </span>

                <span className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-white/20 flex items-center justify-center text-[#F1F0EC] group-hover:bg-[#F1F0EC] group-hover:border-[#F1F0EC] group-hover:text-[#0A0D0C] transition-all duration-200 shrink-0">
                  <PixelArrowUpRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-sans tabular-nums text-[11px] text-white/55">
          <span>© {new Date().getFullYear()} Tromagnon Records</span>
          <span>Independent Record Label</span>
        </div>
      </div>
    </footer>
  );
}
