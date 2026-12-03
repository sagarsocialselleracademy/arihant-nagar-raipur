"use client";

import Image from "next/image";
import { Calendar, MessageCircle, PhoneCall } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { LeadForm } from "./LeadForm";

export function FinalCTA() {
  const scrollToForm = () => {
    document
      .getElementById("book-visit-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative bg-[#0E0E0E] text-[#F5F1EA] py-16 sm:py-24 lg:py-28 overflow-hidden">
      {/* Background Actual Drone Photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/11-central-park-plots-golden.jpg"
          alt="Golden-hour aerial view of ready residential plots beside Central Park and children's play area at Arihant Nagar"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,14,14,0.94) 0%, rgba(14,14,14,0.82) 55%, rgba(14,14,14,0.92) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <DroneTag label="Aerial colony visual" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#C8A96A] block">
              {PROJECT.name} · SARONA, RAIPUR
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.04] text-[#F5F1EA]">
              Your plot on the highway is waiting
            </h2>
            <p className="text-sm sm:text-base text-[#F5F1EA]/80 leading-relaxed max-w-xl">
              278 residential plots of 1,500 sq ft (30 × 50 ft) on Ring Road No. 1
              (NH-53), Sarona, Raipur. Walk the developed colony and choose your plot
              in person.
            </p>

            {/* Direct Phone Callout */}
            <div className="inline-block rounded-2xl bg-[#161616]/85 backdrop-blur-md border border-[#F5F1EA]/12 px-6 py-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A] mb-1">
                Direct Developer Desk
              </p>
              <a
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "final-cta-number")}
                className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#F5F1EA] hover:text-[#C8A96A] transition-colors inline-flex items-center gap-3"
              >
                <PhoneCall className="w-5 h-5 text-[#C8A96A]" />
                {PROJECT.phoneDisplay}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <button
                type="button"
                onClick={scrollToForm}
                className="min-h-[48px] px-7 py-3.5 rounded-xl bg-[#C8A96A] hover:bg-[#D5B97E] text-[#0E0E0E] font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 btn-gold-shine cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Book a Free Site Visit
              </button>

              <a
                href={buildWhatsAppUrl(
                  "Hi, I want to visit Arihant Nagar and choose a plot. Please share details."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "final-cta-btn")}
                className="min-h-[48px] px-7 py-3.5 rounded-xl border border-[#F5F1EA]/45 bg-[#0E0E0E]/40 hover:border-[#C8A96A] hover:bg-[#6B2D5C]/30 text-[#F5F1EA] font-medium text-sm tracking-wide inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
                Get Price on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LeadForm
              id="book-visit-form"
              source="final-cta-form"
              title="Book Your Plot at Arihant Nagar"
              subtitle="278 plots · 1,500 sq ft (30 × 50 ft) · Price on Request"
              ctaLabel="Get Best Price on WhatsApp"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
