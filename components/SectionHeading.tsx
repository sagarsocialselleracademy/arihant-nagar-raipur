"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = true,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const reduced = useReducedMotion();
  const alignCls =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col ${alignCls} ${className}`}
    >
      <span
        className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] mb-3 ${
          dark ? "text-[#C8A96A]" : "text-[#8C6D32]"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.08] ${
          dark ? "text-[#F5F1EA]" : "text-[#0E0E0E]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed max-w-2xl ${
            dark ? "text-[#F5F1EA]/70" : "text-[#0E0E0E]/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
