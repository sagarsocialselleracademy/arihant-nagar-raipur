"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, PhoneCall, MapPin } from "lucide-react";
import { buildWhatsAppUrl, PROJECT, StatItem } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { DroneTag } from "./DroneTag";
import { LeadForm } from "./LeadForm";
import { MagneticButton } from "./MagneticButton";
import { BrandStripe } from "./BrandStripe";

function AnimatedStat({ stat, delayIdx }: { stat: StatItem; delayIdx: number }) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? stat.value : 0);

  useEffect(() => {
    if (reduced) {
      setCount(stat.value);
      return;
    }
    const duration = 1100;
    const startDelay = 250 + delayIdx * 80;
    let rafId = 0;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setCount(Math.round(eased * stat.value));
        if (t < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(rafId);
    };
  }, [stat.value, delayIdx, reduced]);

  const formatted =
    stat.value >= 1000 ? count.toLocaleString("en-IN") : count.toString();

  return (
    <div className="px-3 py-2 sm:px-4">
      <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight tabular-nums">
        {formatted}
        {stat.suffix}
      </div>
      <div className="text-[11px] sm:text-xs uppercase tracking-wider text-white/65 font-medium mt-0.5">
        {stat.label}
      </div>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const titleChars = PROJECT.name.split("");

  const scrollToVisitForm = () => {
    const mobileForm = document.getElementById("mobile-visit-form");
    const desktopForm = document.getElementById("hero-form");
    const target =
      window.innerWidth < 1024 && mobileForm ? mobileForm : desktopForm || document.getElementById("book-visit-form");
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#1E1E24] overflow-hidden"
    >
      {/* Parallax + Ken Burns Drone Background */}
      <motion.div
        style={reduced ? undefined : { y: bgY }}
        className="absolute inset-0 z-0"
      >
        <div className="relative w-full h-[112%] -top-[6%] animate-ken-burns">
          <Image
            src="/images/01-hero-drone-colony-park.jpg"
            alt="Aerial drone view of Arihant Nagar residential plotted colony with built homes and central park"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
        </div>
        {/* Multi-stop gradient for crisp text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,18,24,0.68) 0%, rgba(18,18,24,0.45) 42%, rgba(18,18,24,0.86) 82%, rgba(18,18,24,0.96) 100%)",
          }}
        />
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(18,18,24,0.78) 0%, rgba(18,18,24,0.35) 55%, rgba(18,18,24,0.58) 100%)",
          }}
        />
      </motion.div>

      {/* Top row inside Hero: Brand emblem + Actual Drone tag */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-7 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg">
          <Image
            src="/images/logo.png"
            alt="Arihant Nagar logo"
            width={30}
            height={30}
            priority
            className="w-7 h-7 object-contain"
          />
          <span className="text-xs font-bold tracking-wide text-[#1E1E24] pr-1">
            {PROJECT.name}
          </span>
        </div>

        <DroneTag />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-white/85"
          >
            {PROJECT.presentedBy}
          </motion.p>

          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.02]"
            aria-label={PROJECT.name}
          >
            {titleChars.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                aria-hidden="true"
                className="inline-block"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.06 + idx * 0.028,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="inline-flex items-center gap-2 text-xl sm:text-3xl font-medium tracking-tight px-3.5 py-1 rounded-lg bg-gradient-to-r from-[#6B2A5E]/90 to-[#B3302A]/90 text-white shadow-md"
          >
            {PROJECT.tagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="space-y-1.5"
          >
            <p className="flex items-start gap-2 text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
              <span>
                Residential plots for your future home ·{" "}
                <strong className="font-semibold text-white">{PROJECT.shortLocation}</strong>
              </span>
            </p>
            <p className="text-xs sm:text-sm italic text-amber-200/90 pl-6">
              &ldquo;{PROJECT.hindiLines.hero}&rdquo;
            </p>
          </motion.div>

          {/* Hero Dual CTAs */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.56 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
          >
            <MagneticButton
              onClick={scrollToVisitForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#6B2A5E] hover:bg-[#57204C] text-white font-semibold text-base shadow-xl animate-cta-pulse transition-colors cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-amber-300" />
              Book a Free Site Visit
            </MagneticButton>

            <MagneticButton
              href={buildWhatsAppUrl("Hi, I want the current plot price & availability for Arihant Nagar, Sarona.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("whatsapp", "hero-cta")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-base shadow-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Get Price on WhatsApp
            </MagneticButton>
          </motion.div>
        </div>

        {/* Desktop Floating Glass Lead Card */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden lg:block lg:col-span-5"
        >
          <LeadForm
            id="hero-form"
            source="hero-desktop-glass"
            variant="glass-dark"
            title="Book Your Plot at Arihant Nagar"
            subtitle="278 plots · 1,500 sq ft (30 × 50 ft) · Price on Request"
            ctaLabel="Get Best Price on WhatsApp"
          />
        </motion.div>
      </div>

      {/* Bottom Stats Bar + 6-Colour Signature Stripe */}
      <div className="relative z-10 w-full bg-[#1E1E24]/92 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {PROJECT.stats.map((stat, idx) => (
            <AnimatedStat key={stat.label} stat={stat} delayIdx={idx} />
          ))}
        </div>
        <BrandStripe animateOnScroll={false} heightClass="h-1.5" />
      </div>
    </section>
  );
}
