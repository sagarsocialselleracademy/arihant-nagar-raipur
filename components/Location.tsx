"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MapPin, Navigation, MessageCircle } from "lucide-react";
import {
  buildDirectionsUrl,
  buildGoogleMapEmbedUrl,
  buildWhatsAppUrl,
  LandmarkItem,
  PROJECT,
} from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";

function CountUpDistance({ item }: { item: LandmarkItem }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(item.distanceKm ?? 0);

  useEffect(() => {
    if (item.distanceKm === null) return;
    if (reduced || !inView) {
      if (reduced) setVal(item.distanceKm);
      return;
    }
    const target = item.distanceKm;
    const start = performance.now();
    const duration = 850;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Number((eased * target).toFixed(1)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, item.distanceKm, reduced]);

  if (item.distanceKm === null) {
    return <span ref={ref}>{item.distanceText}</span>;
  }
  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(1)} km
    </span>
  );
}

export function Location() {
  const reduced = useReducedMotion();
  const { location } = PROJECT;
  const [activeNum, setActiveNum] = useState<number>(3); // Default highlight AIIMS Raipur
  const [activeTab, setActiveTab] = useState<string>(location.categories[0].id);

  const svgRef = useRef<SVGSVGElement>(null);
  const mapInView = useInView(svgRef, { once: true, amount: 0.25 });

  // Center of SVG viewBox 0 0 560 440
  const cx = 270;
  const cy = 225;

  const currentCategory =
    location.categories.find((c) => c.id === activeTab) || location.categories[0];

  return (
    <section id="location" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow={location.eyebrow}
            eyebrowColor={PROJECT.colors.crimson}
            lightLine={location.headingLight}
            boldLine={location.headingBold}
            boldColor={PROJECT.colors.crimson}
          />
          <p className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-[#B3302A]/20 text-xs sm:text-sm font-semibold text-[#1E1E24] shadow-sm">
            <MapPin className="w-4 h-4 text-[#B3302A] shrink-0" />
            {location.highlight}
          </p>
        </div>

        {/* Radial Map + Landmark List */}
        <div className="rounded-3xl bg-[#142136] text-white p-5 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive SVG Radial Map */}
          <div className="lg:col-span-7 relative">
            <svg
              ref={svgRef}
              viewBox="0 0 560 440"
              className="w-full h-auto overflow-visible select-none"
              role="img"
              aria-label="Radial location map of Arihant Nagar on NH-53 showing distances to landmarks"
            >
              {/* Concentric Dashed Distance Rings */}
              {[
                { r: 72, label: "1 km", lx: cx + 64, ly: cy + 38 },
                { r: 132, label: "2.5 km", lx: cx + 92, ly: cy + 98 },
                { r: 192, label: "4 km", lx: cx + 136, ly: cy + 144 },
              ].map((ring, idx) => (
                <g key={ring.label}>
                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r={ring.r}
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                    initial={reduced ? false : { scale: 0.7, opacity: 0 }}
                    animate={
                      mapInView || reduced
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0.7, opacity: 0 }
                    }
                    transition={{ duration: 0.6, delay: idx * 0.12 }}
                    style={{ transformOrigin: `${cx}px ${cy}px` }}
                  />
                  <text
                    x={ring.lx}
                    y={ring.ly}
                    fill="rgba(255,255,255,0.65)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {ring.label}
                  </text>
                </g>
              ))}

              {/* NH-53 Highway Road Line Drawing on Scroll */}
              <motion.line
                x1="12"
                y1={cy - 44}
                x2="548"
                y2={cy - 44}
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="14"
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0 }}
                animate={mapInView || reduced ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.line
                x1="12"
                y1={cy - 44}
                x2="548"
                y2={cy - 44}
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeDasharray="8 8"
                initial={reduced ? false : { pathLength: 0 }}
                animate={mapInView || reduced ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <text
                x="24"
                y={cy - 58}
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
                letterSpacing="1.6"
              >
                RING ROAD NO. 1 · NH-53
              </text>

              {/* Center Pin: Arihant Nagar */}
              <g>
                {!reduced && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="28"
                    fill="rgba(217,119,6,0.22)"
                    className="animate-ping"
                    style={{ transformOrigin: `${cx}px ${cy}px` }}
                  />
                )}
                <rect
                  x={cx - 18}
                  y={cy - 18}
                  width="36"
                  height="36"
                  rx="8"
                  fill="#F59E0B"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <path
                  d={`M${cx - 8} ${cy + 2} L${cx} ${cy - 7} L${cx + 8} ${cy + 2} V${cy + 10} H${cx - 8} Z`}
                  fill="#142136"
                />
                <rect
                  x={cx - 58}
                  y={cy + 24}
                  width="116"
                  height="22"
                  rx="4"
                  fill="#FFFFFF"
                />
                <text
                  x={cx}
                  y={cy + 39}
                  textAnchor="middle"
                  fill="#142136"
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="0.8"
                >
                  ARIHANT NAGAR
                </text>
              </g>

              {/* 8 Sequential Landmark Pins */}
              {location.landmarks.map((lm, idx) => {
                const rad = (lm.angleDeg * Math.PI) / 180;
                const x = cx + lm.ringRadius * Math.cos(rad);
                const y = cy + lm.ringRadius * Math.sin(rad);
                const isActive = activeNum === lm.num;

                return (
                  <motion.g
                    key={lm.num}
                    initial={reduced ? false : { scale: 0, opacity: 0 }}
                    animate={
                      mapInView || reduced
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0, opacity: 0 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 20,
                      delay: 0.35 + idx * 0.08,
                    }}
                    style={{ transformOrigin: `${x}px ${y}px` }}
                    onClick={() => setActiveNum(lm.num)}
                    onMouseEnter={() => setActiveNum(lm.num)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={cx}
                      y1={cy}
                      x2={x}
                      y2={y}
                      stroke={isActive ? "rgba(245,158,11,0.55)" : "transparent"}
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 16 : 13}
                      fill={isActive ? "#F59E0B" : "#C85A32"}
                      stroke="#FFFFFF"
                      strokeWidth={isActive ? "2.5" : "1.5"}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {lm.num}
                    </text>
                  </motion.g>
                );
              })}
            </svg>

            {/* Active Pin Info Banner + Indicative Note */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
              <span>
                Selected:{" "}
                <strong className="text-amber-300">
                  {location.landmarks.find((l) => l.num === activeNum)?.name} (
                  {location.landmarks.find((l) => l.num === activeNum)?.distanceText})
                </strong>
              </span>
              <span className="italic text-white/55">{location.note}</span>
            </div>
          </div>

          {/* 8 Landmarks List with Count-Up */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {location.landmarks.map((lm) => {
              const isActive = activeNum === lm.num;
              return (
                <button
                  key={lm.num}
                  type="button"
                  onMouseEnter={() => setActiveNum(lm.num)}
                  onClick={() => setActiveNum(lm.num)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-white/15 border-amber-400/60"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isActive ? "bg-amber-400 text-[#142136]" : "bg-[#C85A32] text-white"
                      }`}
                    >
                      {lm.num}
                    </span>
                    <span className="text-sm font-semibold truncate">{lm.name}</span>
                  </div>
                  <span className="text-xs font-bold text-amber-300 shrink-0">
                    <CountUpDistance item={lm} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nearby Category Tabs */}
        <div className="mt-10 bg-white rounded-3xl p-5 sm:p-8 shadow-lg border border-black/8">
          <div className="flex flex-wrap gap-2 pb-5 border-b border-black/8">
            {location.categories.map((cat) => {
              const active = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  style={
                    active
                      ? { backgroundColor: cat.color, borderColor: cat.color }
                      : undefined
                  }
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? "text-white shadow-md"
                      : "bg-[#FAF7F2] text-[#1E1E24]/80 border-black/10 hover:border-black/30"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: currentCategory.color }}
              >
                {currentCategory.label} Nearby
              </p>
              <ul className="space-y-2.5">
                {currentCategory.places.map((place) => (
                  <li
                    key={place}
                    className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#1E1E24]"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: currentCategory.color }}
                    />
                    {place}
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={buildDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E1E24] hover:bg-black text-white text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4 text-amber-300" />
                  Get Directions
                </a>
                <a
                  href={buildWhatsAppUrl("Hi, please share the exact Google Maps pin for Arihant Nagar, Sarona.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("whatsapp", "location-pin-cta")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Get Live Pin on WhatsApp
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7">
              <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-black/10 bg-[#FAF7F2]">
                <iframe
                  title="Map of Sarona, Raipur near Arihant Nagar"
                  src={buildGoogleMapEmbedUrl()}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
