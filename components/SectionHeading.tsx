"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowColor?: string;
  lightLine: string;
  boldLine: string;
  boldColor?: string;
  darkBg?: boolean;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowColor = "#6B2A5E",
  lightLine,
  boldLine,
  boldColor = "#6B2A5E",
  darkBg = false,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const reduced = useReducedMotion();
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <span
          className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-sm mb-3 text-white"
          style={{ backgroundColor: eyebrowColor }}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight">
        <motion.span
          className={`block font-light ${darkBg ? "text-white/90" : "text-[#1E1E24]"}`}
          initial={reduced ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {lightLine}
        </motion.span>
        <span className="block overflow-hidden">
          <motion.span
            className="block font-bold"
            style={{ color: darkBg ? "#FFFFFF" : boldColor }}
            initial={reduced ? false : { y: "100%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {boldLine}
          </motion.span>
        </span>
      </h2>
    </div>
  );
}
