"use client";

import React, { useSyncExternalStore } from "react";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { useLanguage } from "./providers";

const emptySubscribe = () => () => {};

export function SiteFooter() {
  const { language, t } = useLanguage();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#projects", label: t.nav.projects },
    { href: "#videos", label: t.nav.videos },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-sandstone)]/60 pb-24 pt-12 text-sm text-[var(--text-secondary)] md:pb-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="leading-none">
              <p className="font-display text-xl font-bold tracking-[0.08em] text-[var(--text-primary)]">
                {BUSINESS_CONFIG.brandTop}
              </p>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.26em] text-[var(--accent-gold)]">
                {BUSINESS_CONFIG.brandBottom}
              </p>
            </div>
            <p className="mt-4 max-w-md leading-relaxed text-[var(--text-secondary)]">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 md:grid-cols-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[var(--accent-gold)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
              {t.footer.contactTitle}
            </h2>
            <div className="mt-4 space-y-2.5">
              <p className="font-semibold text-[var(--text-primary)]">
                {BUSINESS_CONFIG.ownerName}
              </p>
              <p>
                <a
                  href={BUSINESS_CONFIG.telHref}
                  className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]"
                  aria-hidden="true"
                />
                <span>
                  {t.footer.locationLine} ·{" "}
                  {language === "hinglish"
                    ? BUSINESS_CONFIG.serviceCoverage.hinglish
                    : BUSINESS_CONFIG.serviceCoverage.en}
                </span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BUSINESS_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_CONFIG.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="arch-divider my-8" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {year} {t.footer.copyrightSuffix}
          </p>
          <p>{t.footer.coverageLine}</p>
        </div>
      </div>
    </footer>
  );
}
