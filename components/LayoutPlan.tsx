"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, X, ArrowRight, Compass } from "lucide-react";
import { buildWhatsAppUrl, LayoutHotspot, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";

export function LayoutPlan() {
  const { layoutPlan } = PROJECT;
  const containerRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activeHotspot, setActiveHotspot] = useState<LayoutHotspot | null>(
    layoutPlan.hotspots[1] // Default highlight Central Park lightly or null? Let's keep null until clicked, or highlight on pill tap!
  );

  // Pointer/touch state for pan and pinch-zoom
  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStart = useRef<{ dist: number; scale: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const clampScale = (s: number) => Math.min(2.8, Math.max(1, Number(s.toFixed(2))));

  const clampPan = (nx: number, ny: number, currentScale: number) => {
    if (currentScale <= 1) return { x: 0, y: 0 };
    const maxOffset = ((currentScale - 1) * 260);
    return {
      x: Math.max(-maxOffset, Math.min(maxOffset, nx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, ny)),
    };
  };

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const zoomBy = (delta: number) => {
    setScale((prev) => {
      const next = clampScale(prev + delta);
      if (next === 1) setPan({ x: 0, y: 0 });
      else setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const getDistance = (a: { x: number; y: number }, b: { x: number; y: number }) =>
    Math.hypot(a.x - b.x, a.y - b.y);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      const pts = Array.from(pointers.current.values());
      pinchStart.current = { dist: getDistance(pts[0], pts[1]), scale };
      dragStart.current = null;
    } else if (pointers.current.size === 1 && scale > 1) {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2 && pinchStart.current) {
      const pts = Array.from(pointers.current.values());
      const dist = getDistance(pts[0], pts[1]);
      const nextScale = clampScale(pinchStart.current.scale * (dist / pinchStart.current.dist));
      setScale(nextScale);
      setPan((p) => clampPan(p.x, p.y, nextScale));
    } else if (pointers.current.size === 1 && dragStart.current && scale > 1) {
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      setPan(clampPan(dragStart.current.panX + dx, dragStart.current.panY + dy, scale));
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchStart.current = null;
    if (pointers.current.size === 0) dragStart.current = null;
  };

  return (
    <section id="layout-plan" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <SectionHeading
            eyebrow={layoutPlan.eyebrow}
            eyebrowColor={PROJECT.colors.plum}
            lightLine={layoutPlan.headingLight}
            boldLine={layoutPlan.headingBold}
            boldColor={PROJECT.colors.plum}
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#1E1E24]/65 mr-1 hidden sm:inline">
              Tap pulsing dots or pinch/zoom:
            </span>
            <button
              type="button"
              onClick={() => zoomBy(0.4)}
              aria-label="Zoom in layout"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[#1E1E24] hover:bg-black/5 shadow-sm cursor-pointer"
            >
              <ZoomIn className="w-4 h-4 text-[#6B2A5E]" />
              Zoom In
            </button>
            <button
              type="button"
              onClick={() => zoomBy(-0.4)}
              disabled={scale <= 1}
              aria-label="Zoom out layout"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-black/10 text-xs font-semibold text-[#1E1E24] hover:bg-black/5 shadow-sm disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4 text-[#6B2A5E]" />
              Out
            </button>
            {scale > 1 && (
              <button
                type="button"
                onClick={resetView}
                aria-label="Reset zoom"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#6B2A5E] text-white text-xs font-semibold shadow-sm cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Quick Hotspot Selector Pills */}
        <div className="flex flex-wrap gap-2 mb-5">
          {layoutPlan.hotspots.map((spot) => {
            const isSelected = activeHotspot?.id === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveHotspot(spot)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#6B2A5E] text-white border-[#6B2A5E] shadow-md"
                    : "bg-white text-[#1E1E24]/80 border-black/10 hover:border-[#6B2A5E]/40"
                }`}
              >
                {spot.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Zoomable Layout Map */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-3 sm:p-5 shadow-xl border border-black/8">
            <div
              ref={containerRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{ touchAction: scale > 1 ? "none" : "pan-y pinch-zoom" }}
              className={`relative w-full aspect-[2205/1820] overflow-hidden rounded-2xl bg-[#F4F2ED] select-none ${
                scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-default"
              }`}
            >
              <div
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
                  transition: dragStart.current ? "none" : "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
                  transformOrigin: "center center",
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={layoutPlan.image}
                  alt="Arihant Nagar colour-coded master layout plan showing plots, existing houses, central park, temple and sport arena"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain pointer-events-none"
                />

                {/* Clickable Pulsing Hotspots */}
                {layoutPlan.hotspots.map((spot) => {
                  const isSelected = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHotspot(spot);
                      }}
                      aria-label={`Inspect ${spot.label}`}
                      style={{
                        left: `${spot.xPercent}%`,
                        top: `${spot.yPercent}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group cursor-pointer focus:outline-none"
                    >
                      <span
                        className="absolute inset-0 rounded-full animate-ping opacity-75"
                        style={{ backgroundColor: spot.accent }}
                      />
                      <span
                        className={`relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-white shadow-lg transition-transform ${
                          isSelected ? "scale-125 ring-4 ring-white/70" : "group-hover:scale-110"
                        }`}
                        style={{ backgroundColor: spot.accent }}
                      >
                        <span className="w-2 h-2 rounded-full bg-white" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend & Indicative Note */}
            <div className="mt-4 pt-3 border-t border-black/8 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-[#1E1E24]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-sm bg-[#B3D89C] border border-[#5D9B45]" />
                  Plot
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-sm bg-[#F2B5D4] border border-[#C76598]" />
                  Existing house
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-sm bg-[#7BC15E] border border-[#2E6B30]" />
                  Green zone
                </span>
              </div>
              <span className="text-xs italic text-[#1E1E24]/55">{layoutPlan.note}</span>
            </div>
          </div>

          {/* Active Hotspot Popover Detail Card */}
          <div className="lg:col-span-4 space-y-4">
            <AnimatePresence mode="wait">
              {activeHotspot ? (
                <motion.div
                  key={activeHotspot.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-black/8"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={activeHotspot.image}
                      alt={activeHotspot.label}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveHotspot(null)}
                      aria-label="Close hotspot preview"
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/75 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <span
                      className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white shadow"
                      style={{ backgroundColor: activeHotspot.accent }}
                    >
                      {activeHotspot.label}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-4">
                    <p className="text-sm sm:text-base text-[#1E1E24]/80 leading-relaxed">
                      {activeHotspot.description}
                    </p>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi, please share plot availability near ${activeHotspot.label} at Arihant Nagar, Sarona.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContactClick("whatsapp", `layout-hotspot-${activeHotspot.id}`)}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#6B2A5E] hover:bg-[#57204C] text-white text-sm font-semibold transition-colors"
                    >
                      Check Plots Near This Zone
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white rounded-3xl p-6 shadow-md border border-black/8 text-center space-y-3">
                  <Compass className="w-8 h-8 mx-auto text-[#6B2A5E]" />
                  <p className="font-bold text-[#1E1E24]">Explore the Master Layout</p>
                  <p className="text-sm text-[#1E1E24]/65">
                    Tap any pulsing marker on the map to preview real site photos of that zone.
                  </p>
                </div>
              )}
            </AnimatePresence>

            <div className="bg-[#1E1E24] text-white rounded-3xl p-5 sm:p-6 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60 font-semibold">
                278 Total Plots · 30 × 50 ft
              </p>
              <p className="text-base font-medium leading-snug">
                {layoutPlan.ctaText.replace(" →", "")}
              </p>
              <a
                href={buildWhatsAppUrl("Hi, I want to choose a plot at Arihant Nagar. Please share current plot availability.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "layout-bottom-cta")}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm transition-colors"
              >
                Get Plot Availability on WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
