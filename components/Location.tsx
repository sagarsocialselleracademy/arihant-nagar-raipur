"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Navigation, MessageCircle } from "lucide-react";
import {
  buildDirectionsUrl,
  buildGoogleMapEmbedUrl,
  buildWhatsAppUrl,
  PROJECT,
} from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";

export function Location() {
  const reduced = useReducedMotion();
  const { location } = PROJECT;
  const [activeNum, setActiveNum] = useState<number>(3);
  const [showGoogleMap, setShowGoogleMap] = useState(false);
  const [activeCat, setActiveCat] = useState<string>(location.categories[0].id);

  const cx = 270;
  const cy = 225;

  const currentCat =
    location.categories.find((c) => c.id === activeCat) || location.categories[0];

  return (
    <section
      id="location"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#0E0E0E] text-[#F5F1EA] py-16 sm:py-24 lg:py-28 border-t border-[#F5F1EA]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow={location.eyebrow}
            title={location.headline}
            subtitle={location.subcopy}
            dark
          />
          <p className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161616] border border-[#C8A96A]/30 text-xs sm:text-sm font-medium text-[#F5F1EA]/90 self-start lg:self-auto">
            <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0" aria-hidden="true" />
            <span>{location.highlight}</span>
          </p>
        </div>

        {/* Two-column Map Illustration + Landmarks List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Radial SVG Connectivity Map or Embedded Google Map */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 bg-[#161616] rounded-2xl border border-[#F5F1EA]/10 p-5 sm:p-7"
          >
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#F5F1EA]/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleMap(false)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    !showGoogleMap
                      ? "bg-[#C8A96A] text-[#0E0E0E] font-semibold"
                      : "text-[#F5F1EA]/70 hover:text-[#F5F1EA]"
                  }`}
                >
                  Connectivity Map
                </button>
                <button
                  type="button"
                  onClick={() => setShowGoogleMap(true)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    showGoogleMap
                      ? "bg-[#C8A96A] text-[#0E0E0E] font-semibold"
                      : "text-[#F5F1EA]/70 hover:text-[#F5F1EA]"
                  }`}
                >
                  Google Map
                </button>
              </div>
              <a
                href={buildDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A96A] hover:underline"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                Get Directions
              </a>
            </div>

            {showGoogleMap ? (
              <div className="w-full aspect-[560/420] rounded-xl overflow-hidden border border-[#F5F1EA]/10 bg-[#0E0E0E]">
                <iframe
                  title="Map of Sarona, Raipur near Arihant Nagar"
                  src={buildGoogleMapEmbedUrl()}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <div>
                <svg
                  viewBox="0 0 560 440"
                  className="w-full h-auto overflow-visible select-none"
                  role="img"
                  aria-label="Radial location connectivity map for Arihant Nagar on Ring Road No. 1 NH-53"
                >
                  {[
                    { r: 72, label: "1 km", lx: cx + 64, ly: cy + 38 },
                    { r: 132, label: "2.5 km", lx: cx + 94, ly: cy + 98 },
                    { r: 192, label: "4 km", lx: cx + 138, ly: cy + 144 },
                  ].map((ring) => (
                    <g key={ring.label}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={ring.r}
                        fill="none"
                        stroke="rgba(245,241,234,0.16)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={ring.lx}
                        y={ring.ly}
                        fill="rgba(200,169,106,0.75)"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {ring.label}
                      </text>
                    </g>
                  ))}

                  {/* NH-53 Highway Line */}
                  <line
                    x1="12"
                    y1={cy - 44}
                    x2="548"
                    y2={cy - 44}
                    stroke="rgba(200,169,106,0.28)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <line
                    x1="12"
                    y1={cy - 44}
                    x2="548"
                    y2={cy - 44}
                    stroke="#C8A96A"
                    strokeWidth="1.2"
                    strokeDasharray="7 7"
                  />
                  <text
                    x="22"
                    y={cy - 58}
                    fill="#F5F1EA"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    RING ROAD NO. 1 · NH-53
                  </text>

                  {/* Center Pin */}
                  <g>
                    <rect
                      x={cx - 16}
                      y={cy - 16}
                      width="32"
                      height="32"
                      rx="8"
                      fill="#C8A96A"
                    />
                    <path
                      d={`M${cx - 7} ${cy + 2} L${cx} ${cy - 6} L${cx + 7} ${cy + 2} V${cy + 9} H${cx - 7} Z`}
                      fill="#0E0E0E"
                    />
                    <rect
                      x={cx - 56}
                      y={cy + 22}
                      width="112"
                      height="21"
                      rx="6"
                      fill="#F5F1EA"
                    />
                    <text
                      x={cx}
                      y={cy + 36}
                      textAnchor="middle"
                      fill="#0E0E0E"
                      fontSize="10"
                      fontWeight="700"
                      letterSpacing="1"
                    >
                      ARIHANT NAGAR
                    </text>
                  </g>

                  {/* Landmark Pins */}
                  {location.landmarks.map((lm) => {
                    const rad = (lm.angleDeg * Math.PI) / 180;
                    const x = cx + lm.ringRadius * Math.cos(rad);
                    const y = cy + lm.ringRadius * Math.sin(rad);
                    const isActive = activeNum === lm.num;

                    return (
                      <g
                        key={lm.num}
                        onClick={() => setActiveNum(lm.num)}
                        onMouseEnter={() => setActiveNum(lm.num)}
                        className="cursor-pointer"
                      >
                        <line
                          x1={cx}
                          y1={cy}
                          x2={x}
                          y2={y}
                          stroke={isActive ? "rgba(200,169,106,0.5)" : "transparent"}
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx={x}
                          cy={y}
                          r={isActive ? 15 : 12.5}
                          fill={isActive ? "#C8A96A" : "#161616"}
                          stroke="#C8A96A"
                          strokeWidth={isActive ? "2" : "1.25"}
                        />
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          fill={isActive ? "#0E0E0E" : "#F5F1EA"}
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          {lm.num}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-3 pt-3 border-t border-[#F5F1EA]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F1EA]/65">
                  <span>
                    Selected:{" "}
                    <strong className="text-[#C8A96A]">
                      {location.landmarks.find((l) => l.num === activeNum)?.name} (
                      {location.landmarks.find((l) => l.num === activeNum)?.distanceText})
                    </strong>
                  </span>
                  <span className="italic">{location.note}</span>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Landmark List with Distance Chips */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5 space-y-2.5"
          >
            {location.landmarks.map((lm) => {
              const isActive = activeNum === lm.num;
              return (
                <button
                  key={lm.num}
                  type="button"
                  onClick={() => setActiveNum(lm.num)}
                  onMouseEnter={() => setActiveNum(lm.num)}
                  className={`w-full min-h-[48px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#161616] border-[#C8A96A]/70"
                      : "bg-[#161616]/50 border-[#F5F1EA]/10 hover:border-[#C8A96A]/35"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 border ${
                        isActive
                          ? "bg-[#C8A96A] text-[#0E0E0E] border-[#C8A96A]"
                          : "bg-transparent text-[#C8A96A] border-[#C8A96A]/40"
                      }`}
                    >
                      {lm.num}
                    </span>
                    <span className="text-sm font-medium text-[#F5F1EA] truncate">
                      {lm.name}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 border ${
                      lm.isPlaceholder
                        ? "border-[#F5F1EA]/20 text-[#F5F1EA]/65 italic"
                        : "border-[#C8A96A]/35 bg-[#C8A96A]/10 text-[#C8A96A]"
                    }`}
                  >
                    {lm.distanceText}
                  </span>
                </button>
              );
            })}

            <div className="pt-3">
              <a
                href={buildWhatsAppUrl(
                  "Hi, please share the exact Google Maps location pin for Arihant Nagar, Sarona."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "location-pin-cta")}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#C8A96A] text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#0E0E0E] font-medium text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Get Site Location Pin on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Category Neighbourhood Directory */}
        <div className="mt-10 rounded-2xl bg-[#161616] border border-[#F5F1EA]/10 p-5 sm:p-7">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-[#F5F1EA]/10">
            {location.categories.map((cat) => {
              const active = cat.id === activeCat;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-medium tracking-wide transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#C8A96A] text-[#0E0E0E] border-[#C8A96A] font-semibold"
                      : "bg-[#0E0E0E]/60 text-[#F5F1EA]/75 border-[#F5F1EA]/12 hover:border-[#C8A96A]/45"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentCat.places.map((place) => (
              <div
                key={place}
                className="flex items-center gap-2.5 text-sm text-[#F5F1EA]/85"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A] shrink-0" />
                <span>{place}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
