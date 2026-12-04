"use client";

import React from "react";
import { Film } from "lucide-react";
import { VIDEOS } from "@/lib/site-content";
import { useLanguage } from "./providers";

export function VideoShowcase({
  videos: showcaseVideos = SHOWCASE_VIDEOS,
}: {
  videos?: typeof SHOWCASE_VIDEOS;
}) {
  const { language, t } = useLanguage();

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
          {VIDEOS.map((video) => {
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
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-sandstone)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    <Film className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span>
                      {isPortrait ? t.videos.portraitTag : t.videos.landscapeTag}
                    </span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
