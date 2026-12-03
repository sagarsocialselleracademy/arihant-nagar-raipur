"use client";

import Image from "next/image";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";

export function Footer() {
  return (
    <footer className="bg-[#0E0E0E] text-[#F5F1EA] border-t border-[#F5F1EA]/12 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-[#F5F1EA]/10">
          {/* Logo & Developer */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F5F1EA] p-1.5 flex items-center justify-center shrink-0">
              <Image
                src="/images/logo.png"
                alt="Arihant Nagar logo"
                width={38}
                height={38}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="font-serif-luxury text-2xl font-medium tracking-tight">
                {PROJECT.name}
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8A96A]">
                A Project by {PROJECT.developer}
              </p>
            </div>
          </div>

          {/* Address, Phone, WhatsApp, RERA placeholder */}
          <div className="space-y-2 text-sm text-[#F5F1EA]/75">
            <p className="flex items-start gap-2">
              <MapPin
                className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{PROJECT.subLocation}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "footer-phone")}
                className="inline-flex items-center gap-1.5 font-medium text-[#F5F1EA] hover:text-[#C8A96A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8A96A]" />
                {PROJECT.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl("Hi, please share plot details for Arihant Nagar, Sarona.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "footer-whatsapp")}
                className="inline-flex items-center gap-1.5 font-medium text-[#F5F1EA] hover:text-[#C8A96A] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C8A96A]" />
                WhatsApp Enquiry
              </a>
              <span className="text-xs text-[#F5F1EA]/55">
                RERA: {PROJECT.reraNumber}
              </span>
            </div>
          </div>
        </div>

        <p className="pt-6 text-xs text-[#F5F1EA]/50 leading-relaxed max-w-4xl">
          {PROJECT.disclaimer}
        </p>
      </div>
    </footer>
  );
}
