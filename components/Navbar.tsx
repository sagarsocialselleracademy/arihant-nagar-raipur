"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { PROJECT } from "@/lib/project";
import { trackContactClick } from "@/lib/tracking";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToForm = () => {
    setMenuOpen(false);
    const el =
      document.getElementById("hero-form") ||
      document.getElementById("book-visit-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Thin Translucent Top Bar */}
      <div
        className={`transition-colors duration-300 border-b border-[#F5F1EA]/10 ${
          scrolled ? "bg-[#0E0E0E]/95" : "bg-[#0E0E0E]/45 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3 text-[11px] sm:text-xs text-[#F5F1EA]/85">
          <p className="truncate tracking-wide">{PROJECT.topStrip.text}</p>
          <a
            href={PROJECT.telHref}
            onClick={() => trackContactClick("call", "top-strip")}
            className="inline-flex items-center gap-1.5 shrink-0 font-medium text-[#C8A96A] hover:text-[#F5F1EA] transition-colors"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>{PROJECT.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Luxury Navbar */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[#0E0E0E]/90 backdrop-blur-md border-b border-[#F5F1EA]/10 py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo Left */}
          <a href="#" className="inline-flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-[#F5F1EA] p-1 flex items-center justify-center shadow-sm">
              <Image
                src="/images/logo.png"
                alt="Arihant Nagar logo"
                width={26}
                height={26}
                priority
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-serif-luxury text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F1EA]">
              {PROJECT.name}
            </span>
          </a>

          {/* Centred Links (Desktop) */}
          <ul className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F1EA]/80">
            {PROJECT.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-[#C8A96A] transition-colors py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Gold CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={scrollToForm}
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-xl bg-[#C8A96A] hover:bg-[#D5B97E] text-[#0E0E0E] text-xs font-semibold uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5 btn-gold-shine cursor-pointer"
            >
              Book Site Visit
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-xl border border-[#F5F1EA]/15 bg-[#0E0E0E]/60 backdrop-blur-md text-[#F5F1EA] flex items-center justify-center cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden mt-2 mx-4 rounded-2xl bg-[#161616]/95 backdrop-blur-xl border border-[#F5F1EA]/12 p-4 space-y-1 shadow-2xl">
            {PROJECT.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 rounded-xl text-sm font-medium text-[#F5F1EA]/85 hover:text-[#C8A96A] hover:bg-[#F5F1EA]/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full min-h-[44px] rounded-xl bg-[#C8A96A] text-[#0E0E0E] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Book Site Visit
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
