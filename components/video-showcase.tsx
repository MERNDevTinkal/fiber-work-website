"use client";

import React, { useState } from "react";
import { Film, Maximize2 } from "lucide-react";
import { VIDEOS } from "@/lib/site-content";
import { useLanguage } from "./providers";
import { MediaLightbox } from "./media-lightbox";

export function VideoShowcase({
  videos: showcaseVideos = VIDEOS,
}: {
  videos?: typeof VIDEOS;
}) {
  const { language, t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="videos"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
            {t.videos.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
            {t.videos.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.videos.subheading}
          </p>
        </div>

        {/* Responsive Video Grid — portrait & landscape aspect ratios preserved without mobile overflow */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {showcaseVideos.map((video, index) => {
            const title =
              language === "hinglish" ? video.titleHinglish : video.titleEn;
            const caption =
              language === "hinglish" ? video.captionHinglish : video.captionEn;
            const isPortrait = video.orientation === "portrait";

            return (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-sm sm:p-4"
              >
                <div className="flex flex-1 items-center justify-center overflow-hidden bg-black/95">
                  <div
                    className={
                      isPortrait
                        ? "aspect-[9/16] max-h-[520px] w-full max-w-[295px]"
                        : "aspect-video w-full"
                    }
                  >
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      poster={video.poster}
                      className="h-full w-full bg-black object-contain"
                      aria-label={title}
                    >
                      <source src={video.src} type="video/mp4" />
                    </video>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 px-1">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                      {title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {caption}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-sandstone)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                      <Film className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden="true" />
                      <span>
                        {isPortrait ? t.videos.portraitTag : t.videos.landscapeTag}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Open ${title} in full view`}
                      title="Full View"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-sandstone)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <MediaLightbox
        items={showcaseVideos.map((v) => ({
          src: v.src,
          alt: language === "hinglish" ? v.titleHinglish : v.titleEn,
          caption: language === "hinglish" ? v.captionHinglish : v.captionEn,
          poster: v.poster,
          type: "video" as const,
        }))}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
