"use client";

import Image from "next/image";
import { Phone, MapPin } from "lucide-react";
import { PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { BrandStripe } from "./BrandStripe";

export function Footer() {
  const showRera = !PROJECT.reraNumber.includes("{{");

  return (
    <footer className="bg-[#FAF7F2] text-[#1E1E24] pb-24 lg:pb-10">
      <BrandStripe heightClass="h-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-black/10">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Arihant Nagar emblem"
              width={44}
              height={44}
              className="w-11 h-11 object-contain"
            />
            <div>
              <p className="text-lg font-bold tracking-tight">{PROJECT.name}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B2A5E]">
                A Project by {PROJECT.developer}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 text-sm text-[#1E1E24]/80">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#B3302A] shrink-0 mt-0.5" />
              <span>{PROJECT.subLocation}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#6B2A5E] shrink-0" />
              <a
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "footer-phone")}
                className="font-semibold hover:text-[#6B2A5E] transition-colors"
              >
                {PROJECT.phoneDisplay}
              </a>
              {showRera && (
                <span className="ml-3 text-xs text-[#1E1E24]/60">
                  · RERA: {PROJECT.reraNumber}
                </span>
              )}
            </p>
          </div>
        </div>

        <p className="pt-6 text-xs text-[#1E1E24]/55 leading-relaxed max-w-4xl">
          {PROJECT.disclaimer}
        </p>
      </div>
    </footer>
  );
}
