"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<"default" | "interactive" | "image">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || window.innerWidth < 1024) return;
    setEnabled(true);

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setVisible(true);
        setPos({ x: e.clientX, y: e.clientY });
        const target = e.target as HTMLElement | null;
        if (!target) {
          setMode("default");
          return;
        }
        if (target.closest("[data-cursor='image']")) {
          setMode("image");
        } else if (target.closest("a, button, [data-cursor='button'], input, select")) {
          setMode("interactive");
        } else {
          setMode("default");
        }
      });
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  if (!enabled || !visible) return null;

  const size = mode === "image" ? 56 : mode === "interactive" ? 40 : 18;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out flex items-center justify-center"
      style={{
        width: size,
        height: size,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        border: mode === "default" ? "1.5px solid rgba(107, 42, 94, 0.7)" : "1.5px solid rgba(255, 255, 255, 0.9)",
        backgroundColor:
          mode === "image"
            ? "rgba(107, 42, 94, 0.28)"
            : mode === "interactive"
              ? "rgba(107, 42, 94, 0.14)"
              : "rgba(107, 42, 94, 0.06)",
        backdropFilter: mode === "image" ? "blur(2px)" : undefined,
      }}
    >
      {mode === "image" && (
        <span className="text-[9px] font-semibold uppercase tracking-widest text-white">
          View
        </span>
      )}
    </div>
  );
}
