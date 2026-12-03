"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BRAND_STRIPE } from "@/lib/project";

interface BrandStripeProps {
  className?: string;
  heightClass?: string;
  animateOnScroll?: boolean;
}

export function BrandStripe({
  className = "",
  heightClass = "h-1.5",
  animateOnScroll = true,
}: BrandStripeProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`w-full grid grid-cols-6 overflow-hidden ${heightClass} ${className}`}
      aria-hidden="true"
    >
      {BRAND_STRIPE.map((color, i) => (
        <motion.div
          key={color}
          style={{ backgroundColor: color, transformOrigin: "left center" }}
          initial={reduced || !animateOnScroll ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}
