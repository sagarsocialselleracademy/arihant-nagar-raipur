"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import {
  Dumbbell,
  Sparkles,
  Flower2,
  Theater,
  Heart,
  Landmark,
  Trees,
  Smile,
  Sun,
  Building2,
  PartyPopper,
  Trophy,
  Zap,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { AmenityPanel, buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";

gsap.registerPlugin(ScrollTrigger);

const AMENITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  dumbbell: Dumbbell,
  sparkles: Sparkles,
  flower: Flower2,
  theater: Theater,
  heart: Heart,
  landmark: Landmark,
  trees: Trees,
  smile: Smile,
  sun: Sun,
  building: Building2,
  party: PartyPopper,
  trophy: Trophy,
  zap: Zap,
};

function PanelCard({ panel, index }: { panel: AmenityPanel; index: number }) {
  const reduced = useReducedMotion();

  return (
    <div
      className="amenity-panel w-[88vw] sm:w-[82vw] lg:w-screen lg:h-screen shrink-0 snap-center flex items-stretch p-3 sm:p-6 lg:p-10"
    >
      <div
        className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:grid lg:grid-cols-12"
        style={{
          backgroundColor: panel.bgDark ? panel.accent : "#FFFFFF",
          color: panel.bgDark ? "#FFFFFF" : "#1E1E24",
        }}
      >
        {/* Left/Top Visual Side */}
        {panel.primaryImage ? (
          <div className="relative h-60 sm:h-72 lg:h-full lg:col-span-7 overflow-hidden">
            <Image
              src={panel.primaryImage}
              alt={`${panel.eyebrow} at Arihant Nagar`}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 90vw, 58vw"
              className="object-cover"
            />
            {panel.isDrone && (
              <div className="absolute top-4 left-4">
                <DroneTag />
              </div>
            )}
            {panel.secondaryImage && (
              <div className="hidden sm:block absolute bottom-4 right-4 w-44 md:w-52 aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                <Image
                  src={panel.secondaryImage}
                  alt={`${panel.eyebrow} detail`}
                  fill
                  loading="eager"
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="relative h-48 sm:h-60 lg:h-full lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 overflow-hidden bg-black/15">
            <div
              className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/10"
              aria-hidden="true"
            />
            <div
              className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-black/15"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.22em] uppercase bg-white/15 px-3 py-1 rounded-full">
                0{index + 1} / 04
              </span>
              <span className="text-xs uppercase tracking-widest text-white/75">
                Community &amp; Sports
              </span>
            </div>
            <div className="relative z-10 my-auto py-4">
              <p className="text-3xl sm:text-5xl font-bold tracking-tight text-white/25 select-none leading-none">
                {panel.eyebrow}
              </p>
            </div>
            <p className="relative z-10 text-xs sm:text-sm text-white/80">
              Designed for active mornings, evening walks, and joyful family gatherings.
            </p>
          </div>
        )}

        {/* Right/Bottom Content Side */}
        <div
          className={`flex-1 flex flex-col justify-between p-6 sm:p-8 lg:p-12 ${
            panel.primaryImage ? "lg:col-span-5" : "lg:col-span-6"
          }`}
        >
          <div>
            <span
              className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-sm mb-4"
              style={{
                backgroundColor: panel.bgDark ? "rgba(255,255,255,0.18)" : panel.accent,
                color: "#FFFFFF",
              }}
            >
              {panel.eyebrow}
            </span>

            <h3 className="text-2xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight mb-4">
              <span
                className={`block font-light ${
                  panel.bgDark ? "text-white/90" : "text-[#1E1E24]"
                }`}
              >
                {panel.lightTitle}
              </span>
              <span
                className="block font-bold"
                style={{ color: panel.bgDark ? "#FFFFFF" : panel.accent }}
              >
                {panel.boldTitle}
              </span>
            </h3>

            <p
              className={`text-sm sm:text-base lg:text-lg leading-relaxed mb-6 ${
                panel.bgDark ? "text-white/85" : "text-[#1E1E24]/75"
              }`}
            >
              {panel.description}
            </p>

            {/* Animated Amenity Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {panel.items.map((item, i) => {
                const Icon = AMENITY_ICONS[item.icon] || Sparkles;
                return (
                  <motion.div
                    key={item.label}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium ${
                      panel.bgDark
                        ? "bg-white/10 border-white/20 text-white"
                        : "bg-[#FAF7F2] border-black/10 text-[#1E1E24]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-current/10 flex items-center justify-between gap-4">
            <a
              href={buildWhatsAppUrl(
                `Hi, I'd like to visit Arihant Nagar and see ${panel.eyebrow.toLowerCase()} & available plots.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("whatsapp", `amenity-${panel.id}`)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-colors ${
                panel.bgDark
                  ? "bg-white text-[#1E1E24] hover:bg-white/90"
                  : "bg-[#6B2A5E] text-white hover:bg-[#57204C]"
              }`}
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              Visit &amp; Experience in Person
            </a>
            <span className="hidden sm:inline text-xs opacity-60 font-medium">
              {index + 1} / {PROJECT.amenities.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Amenities() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const panels = gsap.utils.toArray<HTMLElement>(".amenity-panel", track);
      if (panels.length <= 1) return;

      const tween = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => `+=${window.innerWidth * (panels.length - 1) * 0.85}`,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const scrollMobileTo = (idx: number) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PROJECT.amenities.length - 1, idx));
    setMobileIdx(clamped);
    const child = el.children[clamped] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section
      id="amenities"
      ref={sectionRef}
      className="relative bg-[#1E1E24] overflow-hidden"
    >
      {/* Desktop Horizontal Pinned Track */}
      <div className="hidden lg:block">
        <div
          ref={trackRef}
          className="flex flex-nowrap h-screen items-stretch"
          style={{ width: `${PROJECT.amenities.length * 100}vw` }}
        >
          {PROJECT.amenities.map((panel, idx) => (
            <PanelCard key={panel.id} panel={panel} index={idx} />
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Swipeable Carousel */}
      <div className="lg:hidden py-12">
        <div className="px-4 sm:px-6 mb-4 flex items-center justify-between text-white">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/60">
              AMENITIES &amp; LIFESTYLE
            </p>
            <p className="text-lg font-bold">Swipe through 4 lifestyle zones</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobileTo(mobileIdx - 1)}
              aria-label="Previous amenity"
              className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileTo(mobileIdx + 1)}
              aria-label="Next amenity"
              className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={mobileCarouselRef}
          onScroll={(e) => {
            const container = e.currentTarget;
            const approxIdx = Math.round(container.scrollLeft / (container.clientWidth * 0.85));
            setMobileIdx(Math.max(0, Math.min(PROJECT.amenities.length - 1, approxIdx)));
          }}
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar px-2"
        >
          {PROJECT.amenities.map((panel, idx) => (
            <PanelCard key={panel.id} panel={panel} index={idx} />
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-4">
          {PROJECT.amenities.map((panel, idx) => (
            <button
              key={panel.id}
              type="button"
              onClick={() => scrollMobileTo(idx)}
              aria-label={`Go to ${panel.eyebrow}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                mobileIdx === idx ? "w-7 bg-white" : "w-2 bg-white/35"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
