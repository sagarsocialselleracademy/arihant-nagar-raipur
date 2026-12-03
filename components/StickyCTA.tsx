"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, MessageCircle, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";

export function StickyCTA() {
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(360, window.innerHeight * 0.65);
      setShowMobileBar(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!tooltipDismissed) setShowTooltip(true);
    }, 8000);
    return () => clearTimeout(t);
  }, [tooltipDismissed]);

  const scrollToForm = () => {
    const el = document.getElementById("book-visit-form") || document.getElementById("hero-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={{ y: 88, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 88, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed bottom-3 left-3 right-3 z-40 lg:hidden"
          >
            <div className="bg-[#1E1E24]/90 backdrop-blur-xl border border-white/15 rounded-2xl p-2 shadow-2xl grid grid-cols-3 gap-1.5">
              <a
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "mobile-sticky-bar")}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                Call
              </a>
              <a
                href={buildWhatsAppUrl("Hi, I want price & plot availability for Arihant Nagar, Sarona.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "mobile-sticky-bar")}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={scrollToForm}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#6B2A5E] hover:bg-[#57204C] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                Book Visit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Floating WhatsApp Button + 8s Tooltip */}
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="hidden lg:flex fixed bottom-6 right-6 z-40 items-end gap-3"
          >
            <AnimatePresence>
              {showTooltip && !tooltipDismissed && (
                <motion.div
                  initial={{ opacity: 0, x: 12, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 12, scale: 0.95 }}
                  className="relative bg-white text-[#1E1E24] rounded-2xl px-4 py-3 shadow-xl border border-black/10 max-w-[210px]"
                >
                  <button
                    type="button"
                    aria-label="Close WhatsApp prompt"
                    onClick={() => {
                      setTooltipDismissed(true);
                      setShowTooltip(false);
                    }}
                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#1E1E24] text-white flex items-center justify-center text-[10px] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <p className="text-xs font-bold text-[#6B2A5E]">Get price now</p>
                  <p className="text-[11px] text-[#1E1E24]/70 mt-0.5">
                    Instant plot availability &amp; current pricing on WhatsApp
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <a
              href={buildWhatsAppUrl("Hi, please share the current plot price & availability for Arihant Nagar, Sarona.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("whatsapp", "desktop-floating-btn")}
              aria-label="Chat on WhatsApp"
              className="group relative flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold shadow-2xl transition-transform hover:scale-105"
            >
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-white animate-ping opacity-75" />
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-200" />
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">WhatsApp</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
