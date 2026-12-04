"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass, MapPin, Sparkles, Layers, Building2, Globe } from "lucide-react";
import { HERO_IMAGES } from "@/lib/site-content";
import { useLanguage } from "./providers";
import { MediaLightbox } from "./media-lightbox";

export function HeroSection({
  images: heroImages = HERO_IMAGES,
}: {
  images?: typeof HERO_IMAGES;
}) {
  const { language, t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroImages.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const highlightIcons = [
    <Sparkles key="spark" className="h-5 w-5" aria-hidden="true" />,
    <Building2 key="bldg" className="h-5 w-5" aria-hidden="true" />,
    <Layers key="lay" className="h-5 w-5" aria-hidden="true" />,
    <Globe key="glob" className="h-5 w-5" aria-hidden="true" />,
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-[var(--bg-page)]">
      {/* Subtle architectural corner radial tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[var(--accent-gold-soft)] blur-3xl"
      />

      <div className="mx-auto max-w-[1280px] px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 border-l-2 border-[var(--accent-gold)] pl-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {t.hero.supporting}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-colors hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-sandstone)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-7 flex items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" aria-hidden="true" />
              <span>{t.hero.locationLine}</span>
            </div>
          </motion.div>

          {/* Architectural Photography Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-xl sm:p-3">
              <div
                onClick={() => setLightboxIndex(activeSlide)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(activeSlide);
                  }
                }}
                aria-label="Open full size image"
                className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[var(--bg-sandstone)]"
              >
                {heroImages.map((img, idx) => (
                  <div
                    key={img.src}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      idx === activeSlide ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={language === "hinglish" ? img.altHinglish : img.altEn}
                      fill
                      preload={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                ))}

                {/* Bottom subtle caption strip */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-3 pt-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tracking-wide text-white/95">
                      {t.hero.imageCaption}
                    </span>
                    <div className="flex items-center gap-1.5" aria-label="Hero showcase slides">
                      {heroImages.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveSlide(idx);
                          }}
                          aria-label={`View facade image ${idx + 1}`}
                          aria-pressed={idx === activeSlide}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === activeSlide
                              ? "w-6 bg-[#d4b06a]"
                              : "w-2 bg-white/50 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Section 4 — Business Highlights Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 border-y border-[var(--border-subtle)] bg-[var(--bg-sandstone)]/60 p-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6 lg:p-6">
          {t.highlights.items.map((item, index) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 border-b border-[var(--border-subtle)]/70 pb-3 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-gold)]">
                {highlightIcons[index]}
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <MediaLightbox
        items={heroImages.map((img) => ({
          src: img.src,
          alt: language === "hinglish" ? img.altHinglish : img.altEn,
          caption: t.hero.imageCaption,
          type: "image",
        }))}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
