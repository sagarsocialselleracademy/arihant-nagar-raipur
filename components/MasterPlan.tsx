"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Expand, MessageCircle, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";

export function MasterPlan() {
  const reduced = useReducedMotion();
  const { masterPlan } = PROJECT;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <section
      id="master-plan"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F1EA] text-[#0E0E0E] py-16 sm:py-24 lg:py-28 border-t border-[#0E0E0E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow={masterPlan.eyebrow}
            title={masterPlan.headline}
            subtitle={masterPlan.subcopy}
            dark={false}
          />
          <a
            href={buildWhatsAppUrl(
              "Hi, please share current plot availability & sizes at Arihant Nagar, Sarona."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactClick("whatsapp", "master-plan-cta")}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#8C6D32] text-[#0E0E0E] hover:bg-[#C8A96A]/20 font-semibold text-sm transition-colors shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 text-[#8C6D32]" />
            {masterPlan.ctaText}
          </a>
        </div>

        {/* Framed Card with Zoom-on-Click Lightbox */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white rounded-2xl p-4 sm:p-6 border border-[#0E0E0E]/12 shadow-lg"
        >
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setLightboxOpen(true);
            }}
            aria-label="Enlarge Arihant Nagar master layout plan"
            className="group relative w-full aspect-[2205/1820] max-h-[680px] rounded-xl overflow-hidden bg-[#F4F2ED] block cursor-pointer"
          >
            <Image
              src={masterPlan.image}
              alt="Arihant Nagar master layout plan showing residential plots, existing houses, central park, temple and sport arena"
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E0E0E]/85 backdrop-blur-md text-[#F5F1EA] text-xs font-medium border border-[#C8A96A]/40 shadow-lg">
              <Expand className="w-3.5 h-3.5 text-[#C8A96A]" />
              Click to Zoom Plan
            </span>
          </button>

          <div className="mt-4 pt-4 border-t border-[#0E0E0E]/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#0E0E0E]/80">
            <div className="flex flex-wrap items-center gap-5 font-medium">
              <span className="inline-flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#B3D89C] border border-[#5D9B45]" />
                Plot
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#F2B5D4] border border-[#C76598]" />
                Existing house
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-sm bg-[#7BC15E] border border-[#2E6B30]" />
                Green zone
              </span>
            </div>
            <span className="text-xs italic text-[#0E0E0E]/60">{masterPlan.note}</span>
          </div>
        </motion.div>
      </div>

      {/* Lightbox with Zoom Controls */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0E0E0E]/95 backdrop-blur-md flex flex-col p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Master layout plan zoom viewer"
          >
            <div className="flex items-center justify-between gap-4 text-[#F5F1EA] pb-3 border-b border-[#F5F1EA]/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.4).toFixed(2))))}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#161616] border border-[#F5F1EA]/15 text-xs font-medium inline-flex items-center gap-1.5 hover:border-[#C8A96A] cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4 text-[#C8A96A]" />
                  Zoom In
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.4).toFixed(2))))}
                  disabled={zoom <= 1}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#161616] border border-[#F5F1EA]/15 text-xs font-medium inline-flex items-center gap-1.5 hover:border-[#C8A96A] disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4 text-[#C8A96A]" />
                  Out
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#C8A96A] text-[#0E0E0E] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close master plan viewer"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-[#161616] border border-[#F5F1EA]/15 flex items-center justify-center hover:border-[#C8A96A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto flex items-center justify-center py-4">
              <div
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: "center center",
                  transition: "transform 0.2s ease-out",
                }}
                className="relative w-full max-w-5xl aspect-[2205/1820]"
              >
                <Image
                  src={masterPlan.image}
                  alt="Arihant Nagar master layout plan enlarged"
                  fill
                  sizes="100vw"
                  className="object-contain rounded-xl bg-[#F4F2ED]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
