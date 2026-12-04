"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { ABOUT_IMAGE } from "@/lib/site-content";
import { useLanguage } from "./providers";
import { MediaLightbox } from "./media-lightbox";

export function AboutSection({
  image: aboutImage = ABOUT_IMAGE,
}: {
  image?: typeof ABOUT_IMAGE;
}) {
  const { language, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="about"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-sandstone)]/45 py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column — carefully focused on the young man in the light-grey suit (right side of supplied photo) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-md">
              <div
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxOpen(true);
                  }
                }}
                aria-label="Open full size image"
                className="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-[var(--bg-sandstone)]"
              >
                <Image
                  src={aboutImage.src}
                  alt={language === "hinglish" ? aboutImage.altHinglish : aboutImage.altEn}
                  width={aboutImage.width}
                  height={aboutImage.height}
                  sizes="(max-width: 768px) 90vw, 384px"
                  className="h-full w-full origin-[61%_27%] scale-[2.85] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-10">
                  <span className="inline-block border-l-2 border-[#d4b06a] pl-2.5 text-sm font-semibold tracking-wide text-white">
                    {t.about.photoBadge}
                  </span>
                </div>
              </div>
              <p className="mt-2.5 px-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {t.about.photoCaption}
              </p>
            </div>
          </motion.div>

          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
              {t.about.heading}
            </h2>

            <div className="mt-5 border-l-2 border-[var(--accent-gold)] pl-4">
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {BUSINESS_CONFIG.ownerName}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[var(--accent-gold)]">
                {t.about.roleTitle}
              </p>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {t.about.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {t.about.detailNote}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" aria-hidden="true" />
              <span>
                {BUSINESS_CONFIG.location.displayEn} ·{" "}
                {language === "hinglish"
                  ? BUSINESS_CONFIG.serviceCoverage.hinglish
                  : BUSINESS_CONFIG.serviceCoverage.en}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={BUSINESS_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.about.whatsappCta}</span>
              </a>

              <a
                href={BUSINESS_CONFIG.telHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-sandstone)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                <span>
                  {t.about.callCta}: {BUSINESS_CONFIG.phoneDisplay}
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <MediaLightbox
        items={[
          {
            src: aboutImage.src,
            alt: language === "hinglish" ? aboutImage.altHinglish : aboutImage.altEn,
            caption: t.about.photoBadge,
            type: "image",
          },
        ]}
        currentIndex={lightboxOpen ? 0 : null}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={() => {}}
      />
    </section>
  );
}
