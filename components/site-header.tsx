"use client";

import React, { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { useLanguage } from "./providers";
import { LanguageToggle } from "./language-toggle";
import { ThemeControl } from "./theme-control";

function BrandArchMonogram() {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 shrink-0 text-[var(--accent-gold)]"
    >
      {/* Minimal architectural cusped arch */}
      <path
        d="M6 40V19C6 11.5 12.5 6.5 20 3C27.5 6.5 34 11.5 34 19V40"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10 40V20.5C10 15.2 14.2 11.5 20 8.5C25.8 11.5 30 15.2 30 20.5V40"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path d="M3 40H37" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="20"
        y="29"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11"
        fontWeight="600"
        letterSpacing="1"
        className="font-display"
      >
        AC
      </text>
    </svg>
  );
}

export function SiteHeader() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#projects", label: t.nav.projects },
    { href: "#videos", label: t.nav.videos },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <>
      {/* Section 1 — Top Announcement Strip */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-sandstone)] text-xs text-[var(--text-secondary)]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <p className="font-medium tracking-wide">{t.announcement.text}</p>
          <a
            href={BUSINESS_CONFIG.telHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-gold)] transition-colors hover:text-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t.announcement.callCta}: {BUSINESS_CONFIG.phoneDisplay}
            </span>
          </a>
        </div>
      </div>

      {/* Section 2 — Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled
            ? "border-[var(--border-subtle)] bg-[var(--bg-page)]/95 shadow-sm backdrop-blur-md"
            : "border-[var(--border-subtle)]/70 bg-[var(--bg-page)]/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Lockup */}
          <a
            href="#home"
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
          >
            <BrandArchMonogram />
            <div className="leading-none">
              <span className="font-display block text-lg font-bold tracking-[0.08em] text-[var(--text-primary)] sm:text-xl">
                {BUSINESS_CONFIG.brandTop}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.28em] text-[var(--accent-gold)]">
                {BUSINESS_CONFIG.brandBottom}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-gold)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <div className="hidden sm:flex">
              <ThemeControl />
            </div>

            <a
              href="#contact"
              className="hidden rounded-sm bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e] md:inline-flex"
            >
              {t.nav.getQuote}
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-5 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm px-3 py-2.5 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-sandstone)] hover:text-[var(--accent-gold)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <LanguageToggle />
              <ThemeControl compact />
            </div>

            <div className="mt-4 flex gap-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-sm bg-[var(--accent-gold)] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-gold-hover)] dark:text-[#12100e]"
              >
                {t.nav.getQuote}
              </a>
              <a
                href={BUSINESS_CONFIG.telHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                <span>{t.mobileBar.callNow}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
