"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { PROJECT, StatItem } from "@/lib/project";

function StatCell({ stat, idx }: { stat: StatItem; idx: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(reduced ? stat.value : 0);

  useEffect(() => {
    if (reduced) {
      setCount(stat.value);
      return;
    }
    if (!inView) return;

    const duration = 1000;
    const startDelay = idx * 70;
    let raf = 0;
    const t = setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setCount(Math.round(eased * stat.value));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, startDelay);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [inView, reduced, stat.value, idx]);

  const formatted =
    stat.value >= 1000 ? count.toLocaleString("en-IN") : count.toString();

  return (
    <div
      ref={ref}
      className="px-4 py-6 sm:py-8 flex flex-col items-center text-center"
    >
      <div className="font-serif-luxury text-4xl sm:text-5xl font-medium tracking-tight text-[#0E0E0E] tabular-nums">
        {formatted}
        {stat.suffix}
      </div>
      <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8C6D32]">
        {stat.label}
      </div>
    </div>
  );
}

export function StatsStrip() {
  return (
    <section
      aria-label="Key project specifications"
      className="bg-[#F5F1EA] text-[#0E0E0E] border-b border-[#0E0E0E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#0E0E0E]/12">
          {PROJECT.stats.map((stat, idx) => (
            <StatCell key={stat.label} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
