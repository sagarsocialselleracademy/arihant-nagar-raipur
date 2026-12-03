"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PROJECT } from "@/lib/project";
import { SectionHeading } from "./SectionHeading";

export function WhyInvest() {
  const reduced = useReducedMotion();
  const { whyInvest } = PROJECT;

  return (
    <section className="bg-[#0E0E0E] text-[#F5F1EA] py-16 sm:py-24 lg:py-28 border-t border-[#F5F1EA]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow={whyInvest.eyebrow}
            title={whyInvest.headline}
            dark
          />
          <p className="font-serif-luxury italic text-lg sm:text-xl text-[#F5F1EA]/75">
            &ldquo;{PROJECT.hindiLines.whyBuy}&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {whyInvest.points.map((point, idx) => (
            <motion.div
              key={point.numeral}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: "easeOut" }}
              className="pt-6 border-t border-[#C8A96A]/35 flex flex-col justify-between"
            >
              <div>
                <span className="font-serif-luxury text-5xl sm:text-6xl font-medium text-[#C8A96A] leading-none block mb-4">
                  {point.numeral}
                </span>
                <h3 className="font-serif-luxury text-2xl font-medium text-[#F5F1EA] mb-2.5">
                  {point.title}
                </h3>
                <p className="text-sm text-[#F5F1EA]/70 leading-relaxed">
                  {point.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
