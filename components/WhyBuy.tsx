"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, MessageCircle, PhoneCall } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";
import { SectionHeading } from "./SectionHeading";
import { BrandStripe } from "./BrandStripe";

export function WhyBuy() {
  const reduced = useReducedMotion();
  const { whyBuy } = PROJECT;

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            eyebrow="FOR HOMEBUYERS & INVESTORS"
            eyebrowColor={PROJECT.colors.green}
            lightLine={whyBuy.headingLight}
            boldLine={whyBuy.headingBold}
            boldColor={PROJECT.colors.green}
          />
          <p className="text-sm sm:text-base italic font-medium text-[#6B2A5E] bg-[#6B2A5E]/8 px-4 py-2 rounded-full self-start md:self-auto">
            &ldquo;{PROJECT.hindiLines.whyBuy}&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyBuy.reasons.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl p-6 bg-[#FAF7F2] border border-black/8 hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white mb-4 shadow-sm"
                  style={{ backgroundColor: item.accent }}
                >
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1E1E24] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#1E1E24]/75 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}

          {/* 6th Card: Direct Conversion Card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="rounded-2xl p-6 bg-[#1E1E24] text-white flex flex-col justify-between shadow-xl"
          >
            <div>
              <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase text-amber-300 mb-3">
                PRICE ON REQUEST
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-2">
                Come see the plots &amp; living homes today
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Speak directly with Arihant Associates for plot dimensions, facing options &amp; current pricing.
              </p>
            </div>
            <div className="pt-5 flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildWhatsAppUrl("Hi, please share current plot price & availability at Arihant Nagar.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "why-buy-card")}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={PROJECT.telHref}
                onClick={() => trackContactClick("call", "why-buy-card")}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-amber-300" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <BrandStripe className="mt-16 sm:mt-20" />
    </section>
  );
}
