"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Trees, Home, Trophy, Users, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, PillarItem, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";
import { BrandStripe } from "./BrandStripe";

const ICON_MAP = {
  sparkles: Sparkles,
  trees: Trees,
  home: Home,
  trophy: Trophy,
  users: Users,
  mapPin: MapPin,
};

function PillarCard({ pillar, index }: { pillar: PillarItem; index: number }) {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = ICON_MAP[pillar.icon];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
  };

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          backgroundColor: pillar.color,
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
              : "transform 0.08s linear",
        }}
        className="group relative h-full rounded-2xl p-6 sm:p-7 text-white shadow-lg hover:shadow-2xl overflow-hidden"
      >
        <div
          className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125"
          aria-hidden="true"
        />
        <motion.div
          whileHover={reduced ? undefined : { rotate: [0, -8, 8, 0], scale: 1.08 }}
          transition={{ duration: 0.45 }}
          className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-5"
        >
          <Icon className="w-5 h-5 text-white" aria-hidden="true" />
        </motion.div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
          {pillar.title}
        </h3>
        <p className="text-sm sm:text-base text-white/85 leading-relaxed">
          {pillar.description}
        </p>
      </div>
    </motion.div>
  );
}

export function Pillars() {
  const { pillarsSection } = PROJECT;

  return (
    <section className="relative bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={pillarsSection.eyebrow}
              eyebrowColor={PROJECT.colors.plum}
              lightLine={pillarsSection.headingLight}
              boldLine={pillarsSection.headingBold}
              boldColor={PROJECT.colors.plum}
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-[#1E1E24]/75 leading-relaxed">
              {pillarsSection.intro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {pillarsSection.pillars.map((pillar, idx) => (
            <PillarCard key={pillar.id} pillar={pillar} index={idx} />
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF7F2] rounded-2xl p-5 sm:p-6 border border-[#1E1E24]/8">
          <div>
            <p className="font-bold text-base sm:text-lg text-[#1E1E24]">
              20 Acres · 278 Plots · 1,500 sq ft (30 × 50 ft)
            </p>
            <p className="text-xs sm:text-sm text-[#1E1E24]/65">
              Pricing varies by plot location &amp; facing — get current availability directly on WhatsApp.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl("Hi, please share the Arihant Nagar brochure and current plot availability.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactClick("whatsapp", "pillars-cta")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Get Best Price on WhatsApp
          </a>
        </div>
      </div>

      <BrandStripe className="mt-16 sm:mt-20" />
    </section>
  );
}
