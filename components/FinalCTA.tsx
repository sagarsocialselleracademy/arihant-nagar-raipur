"use client";

import Image from "next/image";
import { MessageCircle, PhoneCall } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { LeadForm } from "./LeadForm";
import { MagneticButton } from "./MagneticButton";

export function FinalCTA() {
  return (
    <section className="relative py-16 sm:py-24 bg-[#1E1E24] text-white overflow-hidden">
      {/* Background Actual Drone Image of Open Plots */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/09-open-plots-site.jpg"
          alt="Drone view of open residential plots ready for construction at Arihant Nagar"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(20,20,26,0.92) 0%, rgba(20,20,26,0.78) 55%, rgba(20,20,26,0.92) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <DroneTag />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-2xl sm:text-3xl font-light text-white/90 leading-tight">
                Book your plot at
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                {PROJECT.name}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              278 plots of 1,500 sq ft (30 × 50 ft) on Ring Road No. 1 (NH-53), Sarona, Raipur.
              Visit the site and choose your plot.
            </p>

            {/* Big Phone Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 max-w-md">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/65 mb-1">
                CALL / WHATSAPP
              </p>
              <a
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "final-cta-number")}
                className="text-2xl sm:text-4xl font-bold tracking-tight text-white hover:text-amber-300 transition-colors block"
              >
                {PROJECT.phoneDisplay}
              </a>
              <p className="text-xs text-white/65 mt-2">
                A Project by <strong className="text-white">{PROJECT.developer}</strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <MagneticButton
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "final-cta-btn")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white text-[#1E1E24] hover:bg-amber-300 font-bold text-base transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#6B2A5E]" />
                Call Now
              </MagneticButton>

              <MagneticButton
                href={buildWhatsAppUrl("Hi, I want to visit Arihant Nagar and choose a plot. Please share details.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "final-cta-btn")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-bold text-base transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Get Price on WhatsApp
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LeadForm
              id="book-visit-form"
              source="final-cta-form"
              variant="glass-light"
              title="Schedule Your Free Site Visit"
              subtitle="Price on Request · Direct developer booking desk"
              ctaLabel="Confirm Site Visit on WhatsApp"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
