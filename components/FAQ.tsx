"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F1EA] text-[#0E0E0E] py-16 sm:py-24 lg:py-28 border-t border-[#0E0E0E]/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Clarity Before You Visit"
            align="center"
            dark={false}
          />
        </div>

        <div className="divide-y divide-[#0E0E0E]/12 border-y border-[#0E0E0E]/12">
          {PROJECT.faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full min-h-[56px] flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                >
                  <span className="font-serif-luxury text-xl sm:text-2xl font-medium text-[#0E0E0E] group-hover:text-[#6B2D5C] transition-colors">
                    {faq.q}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#8C6D32]/35 flex items-center justify-center text-[#8C6D32] shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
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
                      <p className="pb-6 text-sm sm:text-base text-[#0E0E0E]/75 leading-relaxed max-w-3xl">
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
            href={buildWhatsAppUrl(
              "Hi, I have a question about plots at Arihant Nagar, Sarona."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactClick("whatsapp", "faq-cta")}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#8C6D32] text-[#0E0E0E] hover:bg-[#C8A96A]/20 font-semibold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#8C6D32]" />
            Ask Directly on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
