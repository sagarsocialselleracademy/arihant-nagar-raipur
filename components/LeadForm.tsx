"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { getUtmParams, trackLeadConversion } from "@/lib/tracking";

interface LeadFormProps {
  source?: string;
  variant?: "glass-dark" | "glass-light" | "compact";
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  id?: string;
  onSuccess?: () => void;
}

const INTEREST_OPTIONS = ["Self-use home", "Investment"] as const;
const VISIT_OPTIONS = ["Today", "Tomorrow", "This weekend", "Later"] as const;

export function LeadForm({
  source = "hero-form",
  variant = "glass-dark",
  title = "Get Current Price & Plot Availability",
  subtitle = "Book a free guided site visit · Price on Request",
  ctaLabel = "Get Best Price on WhatsApp",
  id,
  onSuccess,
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

  const isCompact = variant === "compact";
  const isLight = variant === "glass-light" || isCompact;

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
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone,
          interest: isCompact ? "Brochure & Price" : interest,
          visit: isCompact ? "To be scheduled" : visit,
          source,
          utm,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not submit. Please try again.");
        setSubmitting(false);
        return;
      }
    } catch {
      // Still allow WhatsApp handoff even if network webhook fails
    }

    trackLeadConversion({
      interest: isCompact ? "Brochure & Price" : interest,
      visit: isCompact ? "To be scheduled" : visit,
      source,
    });

    if (!reduced) {
      try {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.65 },
          colors: ["#6B2A5E", "#2E6B30", "#2F55A4", "#B4491E", "#25D366"],
        });
      } catch {
        // Ignore confetti errors
      }
    }

    const waText = `Hi, I'm ${trimmedName}. I'm interested in a plot at Arihant Nagar, Sarona. Please share price & availability. Site visit: ${isCompact ? "Please suggest slot" : visit}`;
    const waUrl = buildWhatsAppUrl(waText);

    setSubmittedData({ name: trimmedName, waUrl });
    setSubmitting(false);
    onSuccess?.();

    setTimeout(() => {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 650);
  };

  const containerCls =
    variant === "glass-dark"
      ? "bg-[#1E1E24]/82 backdrop-blur-xl border border-white/15 text-white shadow-2xl"
      : "bg-white/90 backdrop-blur-xl border border-[#1E1E24]/10 text-[#1E1E24] shadow-2xl";

  const labelCls = isLight ? "text-[#1E1E24]/80" : "text-white/85";
  const inputCls = isLight
    ? "bg-[#FAF7F2] border-[#1E1E24]/15 text-[#1E1E24] placeholder:text-[#1E1E24]/40 focus:border-[#6B2A5E]"
    : "bg-white/10 border-white/20 text-white placeholder:text-white/45 focus:border-white/60";

  return (
    <div id={id} className={`rounded-2xl p-5 sm:p-6 ${containerCls}`}>
      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="success"
            initial={reduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-6 text-center space-y-4"
          >
            <motion.div
              initial={reduced ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-500"
            >
              <CheckCircle2 className="w-9 h-9" />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold">Thank you, {submittedData.name}!</h3>
              <p className={`text-sm mt-1 ${isLight ? "text-[#1E1E24]/70" : "text-white/75"}`}>
                Our team at Arihant Associates is opening WhatsApp with your visit details.
              </p>
            </div>
            <a
              href={submittedData.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm transition-colors"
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
              className={`text-xs underline underline-offset-4 ${
                isLight ? "text-[#1E1E24]/60" : "text-white/60"
              }`}
            >
              Submit another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-3.5"
          >
            <div>
              <p className="text-lg sm:text-xl font-bold leading-snug">{title}</p>
              {subtitle && (
                <p
                  className={`text-xs sm:text-sm mt-0.5 ${
                    isLight ? "text-[#1E1E24]/65" : "text-white/75"
                  }`}
                >
                  {subtitle}
                </p>
              )}
            </div>

            <div>
              <label className={`block text-xs font-medium mb-1 ${labelCls}`}>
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
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${inputCls}`}
              />
            </div>

            <div>
              <label className={`block text-xs font-medium mb-1 ${labelCls}`}>
                Mobile Number (WhatsApp) *
              </label>
              <div className="flex items-stretch">
                <span
                  className={`inline-flex items-center px-3 rounded-l-xl border border-r-0 text-sm font-semibold ${
                    isLight
                      ? "bg-[#FAF7F2] border-[#1E1E24]/15 text-[#1E1E24]/80"
                      : "bg-white/15 border-white/20 text-white"
                  }`}
                >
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
                  className={`w-full rounded-r-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${inputCls}`}
                />
              </div>
            </div>

            {!isCompact && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-medium mb-1 ${labelCls}`}>
                    I&apos;m interested in
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors ${
                      isLight
                        ? "bg-[#FAF7F2] border-[#1E1E24]/15 text-[#1E1E24]"
                        : "bg-[#282830] border-white/20 text-white"
                    }`}
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1 ${labelCls}`}>
                    Preferred site visit
                  </label>
                  <select
                    value={visit}
                    onChange={(e) => setVisit(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors ${
                      isLight
                        ? "bg-[#FAF7F2] border-[#1E1E24]/15 text-[#1E1E24]"
                        : "bg-[#282830] border-white/20 text-white"
                    }`}
                  >
                    {VISIT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-5 rounded-xl bg-[#6B2A5E] hover:bg-[#57204C] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  {ctaLabel}
                </>
              )}
            </button>

            <p
              className={`flex items-center justify-center gap-1.5 text-[11px] ${
                isLight ? "text-[#1E1E24]/55" : "text-white/60"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              Direct developer desk · {PROJECT.phoneDisplay} · Zero spam
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
