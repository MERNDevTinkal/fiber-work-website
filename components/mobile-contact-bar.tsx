"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, FileText, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { useLanguage } from "./providers";

export function MobileContactBar() {
  const { t } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Immediate Scroll-to-Top Button (appears on slight scroll) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
          className="fixed bottom-[74px] left-3 z-[38] inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-gold)] shadow-lg transition-all hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:hover:text-[#12100e] md:bottom-6 md:left-6 md:h-11 md:w-11"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {/* Desktop Floating WhatsApp Action */}
      <a
        href={BUSINESS_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.whatsappBtn}
        className="fixed bottom-6 right-6 z-30 hidden items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--accent-gold)] px-4 py-3 text-xs font-semibold tracking-wide text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e] md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{t.contact.whatsappBtn}</span>
      </a>

      {/* Compact Sticky Mobile Contact Bar */}
      <nav
        aria-label="Quick Contact Actions"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-strong)] bg-[var(--bg-page)]/95 px-3 py-2 shadow-lg backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={BUSINESS_CONFIG.telHref}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>{t.mobileBar.callNow}</span>
          </a>
          <a
            href={BUSINESS_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--accent-gold)] px-2 py-2.5 text-xs font-semibold text-white dark:text-[#12100e]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.mobileBar.whatsapp}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-sandstone)] px-2 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>{t.mobileBar.quote}</span>
          </a>
        </div>
      </nav>
    </>
  );
}
