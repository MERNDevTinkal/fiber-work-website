"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/lib/site-content";
import { useLanguage } from "./providers";

interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const { language, t } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const activeItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !activeItem) return null;

  const caption =
    language === "hinglish" ? activeItem.captionHinglish : activeItem.captionEn;
  const alt = language === "hinglish" ? activeItem.altHinglish : activeItem.altEn;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) onPrev();
    else onNext();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="mb-3 flex w-full items-center justify-between text-white">
          <span className="text-xs font-medium tracking-wider text-white/75">
            {(currentIndex ?? 0) + 1} / {items.length}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.closeLightbox}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 bg-black/50 text-white transition-colors hover:border-[#d4b06a] hover:text-[#d4b06a] focus-visible:outline-2 focus-visible:outline-[#d4b06a]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image Container */}
        <div className="relative flex w-full items-center justify-center">
          {items.length > 1 && (
            <button
              type="button"
              onClick={onPrev}
              aria-label={t.gallery.prevImage}
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-black/60 text-white transition-colors hover:border-[#d4b06a] hover:text-[#d4b06a] focus-visible:outline-2 focus-visible:outline-[#d4b06a] sm:left-3"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div className="relative max-h-[74vh] w-full overflow-hidden border border-white/15 bg-black/40">
            <Image
              src={activeItem.src}
              alt={alt}
              width={activeItem.width}
              height={activeItem.height}
              sizes="(max-width: 1024px) 95vw, 1024px"
              className="mx-auto max-h-[74vh] w-auto object-contain"
            />
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={onNext}
              aria-label={t.gallery.nextImage}
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-black/60 text-white transition-colors hover:border-[#d4b06a] hover:text-[#d4b06a] focus-visible:outline-2 focus-visible:outline-[#d4b06a] sm:right-3"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Caption */}
        <p className="mt-3 text-center text-sm font-medium text-white sm:text-base">
          {caption}
        </p>
      </div>
    </div>
  );
}
