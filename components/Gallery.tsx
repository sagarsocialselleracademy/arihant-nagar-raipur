"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { PROJECT } from "@/lib/project";
import { DroneTag } from "./DroneTag";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const photos = PROJECT.gallery;

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, goNext, goPrev]);

  return (
    <section
      id="gallery"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F1EA] text-[#0E0E0E] py-16 sm:py-24 lg:py-28 border-t border-[#0E0E0E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="GALLERY"
            title="Real Site Photographs"
            subtitle="Every photograph below is captured directly at Arihant Nagar — existing homes, Central Park, temple, and open plots."
            dark={false}
          />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#8C6D32] shrink-0">
            Actual Site Imagery
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] sm:auto-rows-[250px] gap-4">
          {photos.map((photo, idx) => {
            const spanCls =
              photo.span === "wide"
                ? "sm:col-span-2"
                : photo.span === "tall"
                  ? "sm:row-span-2"
                  : "";
            return (
              <motion.button
                key={photo.src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.04, ease: "easeOut" }}
                className={`group relative rounded-2xl overflow-hidden bg-[#0E0E0E] border border-[#0E0E0E]/10 text-left shadow-md hover:shadow-xl transition-shadow cursor-pointer ${spanCls}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/85 via-[#0E0E0E]/15 to-transparent"
                  aria-hidden="true"
                />
                {photo.isDrone && (
                  <div className="absolute top-3 left-3">
                    <DroneTag />
                  </div>
                )}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0E0E0E]/60 border border-[#F5F1EA]/15 text-[#F5F1EA] flex items-center justify-center opacity-85 group-hover:border-[#C8A96A] transition-colors">
                  <Expand className="w-3.5 h-3.5" />
                </div>
                <p className="absolute bottom-3.5 left-4 right-4 text-[#F5F1EA] text-xs sm:text-sm font-medium leading-snug">
                  {photo.caption}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              if (diff > 45) goPrev();
              else if (diff < -45) goNext();
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 bg-[#0E0E0E]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Site photo gallery lightbox"
          >
            <div className="flex items-center justify-between text-[#F5F1EA]">
              <span className="text-xs font-medium tracking-wider uppercase text-[#C8A96A]">
                {activeIdx + 1} / {photos.length} ·{" "}
                {photos[activeIdx].isDrone
                  ? "Actual drone image"
                  : "Actual site photograph"}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close gallery"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-[#161616] border border-[#F5F1EA]/15 flex items-center justify-center hover:border-[#C8A96A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 my-4 flex items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-2 z-10 min-w-[44px] min-h-[44px] rounded-xl bg-[#161616]/90 border border-[#F5F1EA]/20 hover:border-[#C8A96A] text-[#F5F1EA] items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="relative w-full max-w-5xl h-[65vh] sm:h-[74vh]">
                <Image
                  src={photos[activeIdx].src}
                  alt={photos[activeIdx].alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-2 z-10 min-w-[44px] min-h-[44px] rounded-xl bg-[#161616]/90 border border-[#F5F1EA]/20 hover:border-[#C8A96A] text-[#F5F1EA] items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center space-y-2">
              <p className="text-[#F5F1EA] text-sm font-medium">
                {photos[activeIdx].caption}
              </p>
              <div className="flex sm:hidden items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={goPrev}
                  className="min-h-[44px] px-5 rounded-xl bg-[#161616] border border-[#F5F1EA]/15 text-[#F5F1EA] text-xs font-medium"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[44px] px-5 rounded-xl bg-[#161616] border border-[#F5F1EA]/15 text-[#F5F1EA] text-xs font-medium"
                >
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
