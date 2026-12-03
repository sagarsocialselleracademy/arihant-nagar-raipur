"use client";

import { Phone } from "lucide-react";
import { PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";

export function TopStrip() {
  return (
    <div className="bg-[#1E1E24] text-white/90 text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
        <p className="truncate font-medium tracking-wide">
          <span aria-hidden="true" className="mr-1.5">
            🏡
          </span>
          {PROJECT.topStrip.text}
        </p>
        <a
          href={PROJECT.telHref}
          onClick={() => trackContactClick("call", "top-strip")}
          className="inline-flex items-center gap-1.5 shrink-0 font-semibold text-white hover:text-amber-300 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-amber-300" />
          <span>{PROJECT.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
