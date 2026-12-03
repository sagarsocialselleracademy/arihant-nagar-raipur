"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { BrandStripe } from "./BrandStripe";

export function ExitPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const key = "arihant_exit_popup_shown";
    if (sessionStorage.getItem(key)) return;

    const trigger = () => {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      setOpen(true);
    };

    const isDesktop = window.innerWidth >= 1024;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10) {
        trigger();
      }
    };

    if (isDesktop) {
      document.addEventListener("mouseleave", onMouseLeave);
    } else {
      timer = setTimeout(trigger, 40000);
    }

    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-popup-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-black/10"
          >
            <BrandStripe animateOnScroll={false} heightClass="h-1.5" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close popup"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-[#1E1E24] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 pb-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B2A5E] bg-[#6B2A5E]/10 px-3 py-1 rounded-full mb-3">
                <FileText className="w-3.5 h-3.5" />
                Instant WhatsApp Brochure
              </div>
              <h3 id="exit-popup-title" className="text-2xl font-bold text-[#1E1E24] leading-tight">
                Get the full brochure + current price on WhatsApp
              </h3>
              <p className="text-sm text-[#1E1E24]/70 mt-1.5">
                Receive the complete Arihant Nagar layout plan &amp; plot availability right on your phone.
              </p>
            </div>

            <div className="p-4 pt-2">
              <LeadForm
                variant="compact"
                source="exit-popup"
                title="Send it to my WhatsApp"
                subtitle=""
                ctaLabel="Get Brochure & Price"
                onSuccess={() => {
                  setTimeout(() => setOpen(false), 1800);
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
