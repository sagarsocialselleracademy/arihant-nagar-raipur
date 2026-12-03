"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Droplets,
  LampFloor,
  Landmark,
  Route,
  ShieldCheck,
  Trees,
  Trophy,
} from "lucide-react";
import { AmenityCardItem, PROJECT } from "@/lib/project";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP: Record<
  AmenityCardItem["icon"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  road: Route,
  shieldCheck: ShieldCheck,
  trees: Trees,
  landmark: Landmark,
  building: Building2,
  trophy: Trophy,
  lamp: LampFloor,
  droplets: Droplets,
};

export function Amenities() {
  const reduced = useReducedMotion();
  const { amenitiesSection } = PROJECT;

  return (
    <section
      id="amenities"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#161616] text-[#F5F1EA] py-16 sm:py-24 lg:py-28 border-t border-[#F5F1EA]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <SectionHeading
            eyebrow={amenitiesSection.eyebrow}
            title={amenitiesSection.headline}
            subtitle={amenitiesSection.subcopy}
            dark
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {amenitiesSection.cards.map((card, idx) => {
            const Icon = ICON_MAP[card.icon];
            return (
              <motion.div
                key={card.title}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: "easeOut",
                }}
                className="group rounded-2xl bg-[#0E0E0E] border border-[#F5F1EA]/10 hover:border-[#C8A96A]/70 p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl border border-[#C8A96A]/35 bg-[#C8A96A]/10 flex items-center justify-center text-[#C8A96A] mb-5 transition-colors group-hover:bg-[#C8A96A]/20">
                    <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-medium text-[#F5F1EA] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#F5F1EA]/68 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
