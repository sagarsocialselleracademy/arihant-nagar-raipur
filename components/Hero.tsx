"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, MessageCircle, Calendar } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { LeadForm } from "./LeadForm";

export function Hero() {
  const reduced = useReducedMotion();

  const scrollToForm = () => {
    const el =
      document.getElementById("hero-form") ||
      document.getElementById("book-visit-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative min-h-[100svh] bg-[#0E0E0E] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
      {/* Full-screen Drone Image with 20s Ken Burns Zoom */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full animate-ken-burns">
          <Image
            src="/images/10-highway-avenue-golden.jpg"
            alt="Golden-hour aerial view of Arihant Nagar tree-lined main avenue leading to Ring Road No. 1 NH-53 with built residences and green plots"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
        </div>
        {/* Darker left-side gradient for editorial contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,14,14,0.88) 0%, rgba(14,14,14,0.68) 48%, rgba(14,14,14,0.48) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,14,14,0.65) 0%, rgba(14,14,14,0.18) 45%, rgba(14,14,14,0.88) 100%)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#C8A96A]">
              {PROJECT.presentedBy}
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-[76px] font-medium tracking-tight text-[#F5F1EA] leading-[0.98]">
              {PROJECT.name}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#6B2D5C]/65 border border-[#C8A96A]/35 font-serif-luxury italic text-xl sm:text-2xl text-[#F5F1EA] tracking-normal">
                {PROJECT.tagline}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-1 border-t border-[#F5F1EA]/15 max-w-xl">
            <p className="flex items-start gap-2.5 pt-4 text-sm sm:text-base text-[#F5F1EA]/90">
              <MapPin
                className="w-4 h-4 text-[#C8A96A] shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>{PROJECT.shortLocation}</span>
            </p>
            <p className="font-serif-luxury italic text-base sm:text-lg text-[#F5F1EA]/75 pl-6">
              &ldquo;{PROJECT.hindiLines.hero}&rdquo;
            </p>
          </div>

          {/* Primary Gold & Secondary Ivory-Outline CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={scrollToForm}
              className="min-h-[48px] px-7 py-3.5 rounded-xl bg-[#C8A96A] hover:bg-[#D5B97E] text-[#0E0E0E] font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 shadow-xl btn-gold-shine cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Book a Free Site Visit
            </button>

            <a
              href={buildWhatsAppUrl(
                "Hi, I want the current plot price & availability for Arihant Nagar, Sarona."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("whatsapp", "hero-cta")}
              className="min-h-[48px] px-7 py-3.5 rounded-xl border border-[#F5F1EA]/45 bg-[#0E0E0E]/35 hover:border-[#C8A96A] hover:bg-[#6B2D5C]/30 text-[#F5F1EA] font-medium text-sm tracking-wide inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 backdrop-blur-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
              Get Price on WhatsApp
            </a>
          </div>

          <div className="pt-1">
            <DroneTag label="Aerial colony visual" />
          </div>
        </motion.div>

        {/* Right Frosted-Glass Lead Form (Desktop right, Mobile stacks below) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <LeadForm
            id="hero-form"
            source="hero-glass-form"
            title="Book Your Plot at Arihant Nagar"
            subtitle="278 plots · 1,500 sq ft (30 × 50 ft) · Price on Request"
            ctaLabel="Get Best Price on WhatsApp"
          />
        </motion.div>
      </div>
    </section>
  );
}
