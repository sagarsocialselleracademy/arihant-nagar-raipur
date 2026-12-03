"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { LeadForm } from "./LeadForm";
import { SectionHeading } from "./SectionHeading";

export function ProofStrip() {
  const reduced = useReducedMotion();

  return (
    <section className="relative py-14 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Mobile/Tablet Quick Lead Card right after Hero */}
        <div id="mobile-visit-form" className="lg:hidden mb-12">
          <LeadForm
            source="mobile-top-form"
            variant="glass-light"
            title="Book a Free Site Visit & Get Price"
            subtitle="Homes already built · 1,500 sq ft plots · Price on Request"
            ctaLabel="Get Best Price on WhatsApp"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Image with clip-path wipe + scale-down reveal */}
          <div className="lg:col-span-7">
            <motion.div
              data-cursor="image"
              initial={
                reduced
                  ? false
                  : { clipPath: "inset(0% 100% 0% 0%)", scale: 1.06, opacity: 0.7 }
              }
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-black/5"
            >
              <Image
                src={PROJECT.proof.image}
                alt="Row of finished homes already built and occupied at Arihant Nagar"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute top-3.5 right-3.5">
                <DroneTag />
              </div>
              <div className="absolute bottom-4 left-4 bg-[#6B2A5E] text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-bold tracking-[0.14em] uppercase shadow-lg">
                {PROJECT.proof.badge}
              </div>
            </motion.div>
          </div>

          {/* Copy + 3 Proof Chips + Contextual CTA */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="LIVING COMMUNITY"
              eyebrowColor={PROJECT.colors.plum}
              lightLine={PROJECT.proof.headingLight}
              boldLine={PROJECT.proof.headingBold}
              boldColor={PROJECT.colors.plum}
            />

            <p className="text-base sm:text-lg text-[#1E1E24]/80 leading-relaxed">
              {PROJECT.proof.copy}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {PROJECT.proof.chips.map((chip, idx) => (
                <motion.div
                  key={chip}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#1E1E24]/10 shadow-sm text-xs sm:text-sm font-medium text-[#1E1E24]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2E6B30] shrink-0" />
                  {chip}
                </motion.div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl("Hi, I want to visit Arihant Nagar and see the built homes and open plots.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "proof-strip-cta")}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6B2A5E] hover:text-[#B3302A] transition-colors group"
              >
                <span>Schedule a walk-through of the ready colony</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
