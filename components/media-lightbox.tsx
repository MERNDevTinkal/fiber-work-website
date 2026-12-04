"use client";

import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxMediaItem {
  src: string;
  alt: string;
  caption?: string;
  type?: "image" | "video";
  poster?: string;
}

interface MediaLightboxProps {
  items: LightboxMediaItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function MediaLightbox({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}: MediaLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const activeItem = isOpen ? items[currentIndex] : null;

  const handlePrev = () => {
    if (currentIndex === null || items.length <= 1) return;
    onChangeIndex((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (currentIndex === null || items.length <= 1) return;
    onChangeIndex((currentIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && items.length > 1 && currentIndex !== null) {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight" && items.length > 1 && currentIndex !== null) {
        onChangeIndex((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, currentIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !activeItem) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) handlePrev();
    else handleNext();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.caption || activeItem.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-6xl flex-col items-center"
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
            aria-label="Close"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 bg-black/50 text-white transition-colors hover:border-[#d4b06a] hover:text-[#d4b06a] focus-visible:outline-2 focus-visible:outline-[#d4b06a]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Container (Original aspect ratio, full size) */}
        <div className="relative flex w-full items-center justify-center">
          {items.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous"
              className="absolute left-1.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-black/65 text-white transition-colors hover:border-[#d4b06a] hover:text-[#d4b06a] focus-visible:outline-2 focus-visible:outline-[#d4b06a] sm:left-3"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div className="flex max-h-[78vh] w-full items-center justify-center overflow-hidden rounded-sm border border-white/15 bg-black/60">
            {activeItem.type === "video" ? (
              <video
                key={activeItem.src}
                src={activeItem.src}
                poster={activeItem.poster || undefined}
                controls
                autoPlay
                playsInline
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            )}
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next"
              className="absolute right-1.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-black/65 text-white transition-colors hover:border-[#d4b06a] hover:text-[#d4b06a] focus-visible:outline-2 focus-visible:outline-[#d4b06a] sm:right-3"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>

        {(activeItem.caption || activeItem.alt) && (
          <p className="mt-3 max-w-2xl text-center text-sm font-medium text-white/90">
            {activeItem.caption || activeItem.alt}
          </p>
        )}
      </div>
    </div>
  );
}
