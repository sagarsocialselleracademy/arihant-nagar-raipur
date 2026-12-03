"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center flex flex-col items-center">
          <SectionHeading
            eyebrow="QUESTIONS & ANSWERS"
            eyebrowColor={PROJECT.colors.indigo}
            lightLine="Everything you want to know"
            boldLine="Before You Visit"
            boldColor={PROJECT.colors.indigo}
            align="center"
          />
        </div>

        <div className="space-y-3">
          {PROJECT.faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-black/8 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-[#1E1E24]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#6B2A5E] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#1E1E24]/75 leading-relaxed border-t border-black/5 pt-3">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppUrl("Hi, I have a question about plots at Arihant Nagar, Sarona.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactClick("whatsapp", "faq-cta")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm sm:text-base shadow-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Still have questions? Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
