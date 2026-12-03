"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { SectionHeading } from "./SectionHeading";

export function Overview() {
  const reduced = useReducedMotion();
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgContainerRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  const { overview } = PROJECT;

  return (
    <section id="overview" className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F1EA] text-[#0E0E0E] py-16 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Large Editorial Image with Soft Parallax */}
        <motion.div
          ref={imgContainerRef}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0E0E0E]/10 shadow-xl bg-[#0E0E0E]">
            <motion.div
              style={reduced ? undefined : { y: imgY }}
              className="relative w-full h-[110%] -top-[5%]"
            >
              <Image
                src={overview.image}
                alt="Row of finished residences where families are already living at Arihant Nagar"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute top-4 right-4">
              <DroneTag />
            </div>
            <div className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-[#0E0E0E]/80 backdrop-blur-md border border-[#C8A96A]/40 text-[#F5F1EA] text-xs font-medium uppercase tracking-[0.18em]">
              {overview.badge}
            </div>
          </div>
        </motion.div>

        {/* Premium Write-up */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-5 space-y-6"
        >
          <SectionHeading
            eyebrow={overview.eyebrow}
            title={overview.headline}
            dark={false}
          />

          <div className="space-y-4 text-sm sm:text-base text-[#0E0E0E]/75 leading-relaxed">
            {overview.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="space-y-2.5 pt-2 border-t border-[#0E0E0E]/12">
            {overview.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 pt-1 text-sm font-medium text-[#0E0E0E]/90"
              >
                <span className="w-5 h-5 rounded-full border border-[#8C6D32]/40 bg-[#C8A96A]/15 flex items-center justify-center text-[#8C6D32] shrink-0">
                  <Check className="w-3 h-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <a
              href={buildWhatsAppUrl(
                "Hi, I would like to visit Arihant Nagar and see the developed colony and available plots."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("whatsapp", "overview-cta")}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-[#0E0E0E]/20 hover:border-[#6B2D5C] hover:text-[#6B2D5C] text-sm font-semibold text-[#0E0E0E] transition-colors group"
            >
              <span>Request a Private Site Walk-through</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
