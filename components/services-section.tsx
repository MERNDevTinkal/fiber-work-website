"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Columns3,
  Compass,
  Crown,
  DoorOpen,
  Flower2,
  Grid3X3,
  Landmark,
  Layers,
  Sparkles,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import { SERVICES, type ServiceItem } from "@/lib/site-content";
import { useLanguage } from "./providers";
import { MediaLightbox } from "./media-lightbox";

function ServiceIcon({ iconKey }: { iconKey: ServiceItem["iconKey"] }) {
  const cls = "h-5 w-5";
  switch (iconKey) {
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "building":
      return <Building2 className={cls} aria-hidden="true" />;
    case "crown":
      return <Crown className={cls} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={cls} aria-hidden="true" />;
    case "arch":
      return <DoorOpen className={cls} aria-hidden="true" />;
    case "columns":
      return <Columns3 className={cls} aria-hidden="true" />;
    case "grid":
      return <Grid3X3 className={cls} aria-hidden="true" />;
    case "flower":
      return <Flower2 className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const { language, t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const serviceMediaItems = SERVICES.filter((s) => Boolean(s.image)).map((s) => ({
    src: s.image!,
    alt: language === "hinglish" ? s.titleHinglish : s.titleEn,
    caption: language === "hinglish" ? s.titleHinglish : s.titleEn,
    type: "image" as const,
  }));

  const handleServiceEnquire = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("abhi:select-service", { detail: { serviceTitle } })
    );
  };

  return (
    <section
      id="services"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
            {t.services.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.services.subheading}
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const title =
              language === "hinglish" ? service.titleHinglish : service.titleEn;
            const description =
              language === "hinglish"
                ? service.descriptionHinglish
                : service.descriptionEn;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.2) }}
                className="group flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <div>
                  {service.image && (
                    <button
                      type="button"
                      onClick={() => {
                        const idx = serviceMediaItems.findIndex(
                          (m) => m.src === service.image
                        );
                        setLightboxIndex(idx >= 0 ? idx : 0);
                      }}
                      aria-label={`View ${title} full size`}
                      className="relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-sandstone)] text-left"
                    >
                      <Image
                        src={service.image}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  )}

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                        <ServiceIcon iconKey={service.iconKey} />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-[22px]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)]/70 px-5 py-3.5 sm:px-6">
                  <a
                    href="#contact"
                    onClick={() => handleServiceEnquire(title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold)] transition-colors hover:text-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
                  >
                    <span>{t.services.enquireCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Editable Material & Scope Accuracy Note */}
        <div className="mt-8 border border-[var(--border-subtle)] bg-[var(--bg-sandstone)]/60 p-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:p-5 sm:text-sm">
          <p>{t.services.scopeNote}</p>
          <p className="mt-1.5 font-medium text-[var(--text-primary)]">
            {language === "hinglish"
              ? BUSINESS_CONFIG.materials.noteHinglish
              : BUSINESS_CONFIG.materials.noteEn}
          </p>
        </div>
      </div>

      <MediaLightbox
        items={serviceMediaItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
