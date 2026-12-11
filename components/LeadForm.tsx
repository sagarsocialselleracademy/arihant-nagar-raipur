"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/project";
import { getUtmParams, trackLeadConversion } from "@/lib/tracking";

interface LeadFormProps {
  source?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  id?: string;
}

const INTEREST_OPTIONS = ["Self-use home", "Investment"] as const;
const VISIT_OPTIONS = ["Today", "Tomorrow", "This weekend", "Later"] as const;

export function LeadForm({
  source = "hero-form",
  title = "Book Your Plot at Arihant Nagar",
  subtitle = "278 plots · 1,500 sq ft (30 × 50 ft) · Price on Request",
  ctaLabel = "Get Best Price on WhatsApp",
  id,
}: LeadFormProps) {
  const reduced = useReducedMotion();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>("Self-use home");
  const [visit, setVisit] = useState<string>("This weekend");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    waUrl: string;
  } | null>(null);

  const handlePhoneChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 10);
    setPhone(cleaned);
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setError(null);
    setSubmitting(true);

    const utm = getUtmParams();
    const webhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL?.trim();

    if (webhookUrl) {
      const record = {
        project: "Arihant Nagar, Sarona, Raipur",
        name: trimmedName,
        phone: `+91${phone}`,
        interest,
        visit,
        source,
        utm,
        pageUrl: typeof window !== "undefined" ? window.location.href : "",
        submittedAt: new Date().toISOString(),
      };

      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
          keepalive: true,
        });
      } catch {
        // Fallback for webhook endpoints without CORS headers (e.g., Google Apps Script)
        try {
          await fetch(webhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify(record),
            keepalive: true,
          });
        } catch {
          // Still proceed to WhatsApp handoff
        }
      }
    }

    trackLeadConversion({
      interest,
      visit,
      source,
    });

    const waText = `Hi, I'm ${trimmedName}. I'm interested in a plot at Arihant Nagar, Sarona. Please share price & availability. Site visit: ${visit}`;
    const waUrl = buildWhatsAppUrl(waText);

    setSubmittedData({ name: trimmedName, waUrl });
    setSubmitting(false);

    setTimeout(() => {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 550);
  };

  const inputCls =
    "w-full min-h-[44px] rounded-xl border border-[#F5F1EA]/15 bg-[#0E0E0E]/65 px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder:text-[#F5F1EA]/40 outline-none transition-colors focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A]";

  return (
    <div
      id={id}
      className="relative rounded-2xl overflow-hidden bg-[#161616]/78 backdrop-blur-xl border border-[#F5F1EA]/10 text-[#F5F1EA] shadow-2xl"
    >
      {/* Champagne Gold Accent Line on Top */}
      <div className="h-[2px] w-full bg-[#C8A96A]" aria-hidden="true" />

      <div className="p-6 sm:p-7">
        <AnimatePresence mode="wait">
          {submittedData ? (
            <motion.div
              key="success"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="py-6 text-center space-y-4"
            >
              <div className="w-12 h-12 mx-auto rounded-full border border-[#C8A96A]/40 bg-[#C8A96A]/15 flex items-center justify-center text-[#C8A96A]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-2xl font-medium text-[#F5F1EA]">
                  Thank you, {submittedData.name}
                </h3>
                <p className="text-sm text-[#F5F1EA]/70 mt-1.5">
                  Our team at Arihant Associates is opening WhatsApp with your site visit details.
                </p>
              </div>
              <a
                href={submittedData.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full min-h-[46px] py-3 px-5 rounded-xl border border-[#C8A96A] bg-[#C8A96A] hover:bg-[#D5B97E] text-[#0E0E0E] font-semibold text-sm transition-colors btn-gold-shine"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  setName("");
                  setPhone("");
                }}
                className="text-xs text-[#F5F1EA]/55 hover:text-[#C8A96A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Submit another enquiry
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              <div className="pb-1 border-b border-[#F5F1EA]/10">
                <p className="font-serif-luxury text-2xl font-medium tracking-tight text-[#F5F1EA]">
                  {title}
                </p>
                {subtitle && (
                  <p className="text-xs text-[#F5F1EA]/65 mt-1">{subtitle}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] font-medium text-[#F5F1EA]/75 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your full name"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] font-medium text-[#F5F1EA]/75 mb-1.5">
                  Mobile Number (WhatsApp) *
                </label>
                <div className="flex items-stretch">
                  <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-[#F5F1EA]/15 bg-[#0E0E0E]/80 text-sm font-medium text-[#C8A96A]">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    name="phone"
                    required
                    autoComplete="tel-national"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className={`${inputCls} rounded-l-none`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] font-medium text-[#F5F1EA]/75 mb-1.5">
                    I&apos;m interested in
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className={inputCls}
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#161616] text-[#F5F1EA]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] font-medium text-[#F5F1EA]/75 mb-1.5">
                    Preferred site visit
                  </label>
                  <select
                    value={visit}
                    onChange={(e) => setVisit(e.target.value)}
                    className={inputCls}
                  >
                    {VISIT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#161616] text-[#F5F1EA]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-300 bg-red-950/50 border border-red-400/25 rounded-xl px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] py-3.5 px-5 rounded-xl bg-[#C8A96A] hover:bg-[#D5B97E] text-[#0E0E0E] font-semibold text-sm tracking-wide flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 shadow-lg btn-gold-shine cursor-pointer disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    {ctaLabel}
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#F5F1EA]/60 pt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A] shrink-0" aria-hidden="true" />
                Direct developer desk · Zero spam
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
