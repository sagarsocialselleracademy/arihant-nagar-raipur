"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X, PhoneCall } from "lucide-react";
import { PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { SectionHeading } from "./SectionHeading";
import { BrandStripe } from "./BrandStripe";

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
    <section id="gallery" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="SITE GALLERY"
            eyebrowColor={PROJECT.colors.blue}
            lightLine="See the colony"
            boldLine="With Your Own Eyes"
            boldColor={PROJECT.colors.blue}
          />
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1E1E24]/75 bg-[#FAF7F2] px-4 py-2 rounded-full border border-black/8 self-start sm:self-auto">
            Actual drone images of the site
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] sm:auto-rows-[240px] gap-4">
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
                data-cursor="image"
                onClick={() => setActiveIdx(idx)}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`group relative rounded-2xl overflow-hidden bg-[#1E1E24] text-left shadow-md hover:shadow-xl transition-shadow cursor-pointer ${spanCls}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  aria-hidden="true"
                />
                {photo.isDrone && (
                  <div className="absolute top-3 left-3">
                    <DroneTag />
                  </div>
                )}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </div>
                <p className="absolute bottom-3 left-3.5 right-3.5 text-white text-xs sm:text-sm font-medium leading-snug">
                  {photo.caption}
                </p>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF7F2] rounded-2xl p-5 sm:p-6 border border-black/8">
          <p className="text-sm sm:text-base font-medium text-[#1E1E24]">
            Photos look good — walking the site in person feels even better. Site visits open daily.
          </p>
          <a
            href={PROJECT.telHref}
            onClick={() => trackContactClick("call", "gallery-cta")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6B2A5E] hover:bg-[#57204C] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <PhoneCall className="w-4 h-4 text-amber-300" />
            Call {PROJECT.phoneDisplay}
          </a>
        </div>
      </div>

      <BrandStripe className="mt-16 sm:mt-20" />

      {/* Fullscreen Swipeable Lightbox */}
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
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Site photo gallery viewer"
          >
            <div className="flex items-center justify-between text-white">
              <span className="text-xs sm:text-sm font-medium text-white/75">
                {activeIdx + 1} / {photos.length} ·{" "}
                {photos[activeIdx].isDrone ? "Actual drone image" : "Actual site photograph"}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close gallery"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 my-4 flex items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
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
                className="hidden sm:flex absolute right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center space-y-2">
              <p className="text-white text-sm sm:text-base font-medium">
                {photos[activeIdx].caption}
              </p>
              <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={goPrev}
                  className="px-4 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="px-4 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold"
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
