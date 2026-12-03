"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BRAND_STRIPE, PROJECT } from "@/lib/project";

export function IntroCurtain() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem("arihant_intro_seen");
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem("arihant_intro_seen", "1");

    const timer = setTimeout(() => setVisible(false), 1050);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] bg-[#1E1E24] flex flex-col items-center justify-center px-6 cursor-pointer select-none"
          aria-label="Opening animation — tap to skip"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-white/75 text-xs tracking-[0.28em] uppercase mb-3"
          >
            {PROJECT.presentedBy}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="text-white text-3xl sm:text-4xl font-bold tracking-tight mb-6"
          >
            {PROJECT.name}
          </motion.p>

          <div className="w-full max-w-md h-2 rounded-full overflow-hidden grid grid-cols-6 bg-white/10">
            {BRAND_STRIPE.map((color, idx) => (
              <motion.div
                key={color}
                style={{ backgroundColor: color, transformOrigin: "left center" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}
          </div>

          <span className="mt-6 text-[11px] text-white/45 tracking-wider uppercase">
            Tap anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
