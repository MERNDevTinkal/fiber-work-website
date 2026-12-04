"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Maximize2, MessageCircle } from "lucide-react";
import { GALLERY_ITEMS, type GalleryCategory } from "@/lib/site-content";
import { useLanguage } from "./providers";
import { GalleryLightbox } from "./gallery-lightbox";

const CATEGORY_ORDER: GalleryCategory[] = [
  "all",
  "facades",
  "entrances",
  "domes",
  "panels",
  "workshop",
];

export function ProjectGallery({
  items: galleryItems = GALLERY_ITEMS,
}: {
  items?: typeof GALLERY_ITEMS;
}) {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  };

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-sandstone)]/40 py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Heading + Category Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t.gallery.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
              {t.gallery.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.gallery.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project gallery categories"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_ORDER.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] ${
                    isSelected
                      ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-white dark:text-[#12100e]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {t.gallery.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Responsive Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filteredItems.map((item, idx) => {
            const caption =
              language === "hinglish" ? item.captionHinglish : item.captionEn;
            const alt = language === "hinglish" ? item.altHinglish : item.altEn;
            const isAllMode = activeCategory === "all";

            return (
              <figure
                key={item.id}
                className={`group relative overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-sm transition-colors hover:border-[var(--accent-gold)] ${
                  isAllMode && item.spanClass ? item.spanClass : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${t.gallery.viewImageLabel}: ${caption}`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[var(--bg-sandstone)] ${
                      isAllMode ? item.aspectClass : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-black/55 text-white opacity-90 transition-opacity group-hover:bg-[var(--accent-gold)] group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <figcaption className="px-1 pb-1 pt-3 text-sm font-medium text-[var(--text-primary)]">
                    {caption}
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        {/* Post-Gallery Enquiry Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {t.gallery.postCtaTitle}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {t.gallery.postCtaSubtitle}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.gallery.postCtaButton}</span>
          </a>
        </div>
      </div>

      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
