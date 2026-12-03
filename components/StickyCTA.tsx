"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";

export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0E0E0E]/95 backdrop-blur-lg border-t border-[#F5F1EA]/15 px-3 py-2.5">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={PROJECT.telHref}
          onClick={() => trackContactClick("call", "mobile-sticky-bar")}
          className="min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-[#C8A96A] text-[#0E0E0E] font-semibold text-sm"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <a
          href={buildWhatsAppUrl(
            "Hi, I want price & plot availability for Arihant Nagar, Sarona."
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackContactClick("whatsapp", "mobile-sticky-bar")}
          className="min-h-[44px] flex items-center justify-center gap-2 rounded-xl border border-[#F5F1EA]/45 text-[#F5F1EA] font-medium text-sm"
        >
          <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
