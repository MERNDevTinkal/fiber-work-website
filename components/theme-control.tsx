"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Laptop, Moon, Sun, ChevronDown } from "lucide-react";
import { useLanguage } from "./providers";

type ThemeOption = "system" | "light" | "dark";

const emptySubscribe = () => () => {};

export function ThemeControl({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const currentTheme: ThemeOption =
    mounted && (theme === "light" || theme === "dark" || theme === "system")
      ? theme
      : "system";

  const options: { value: ThemeOption; label: string; icon: React.ReactNode }[] = [
    { value: "system", label: t.controls.system, icon: <Laptop className="h-3.5 w-3.5" /> },
    { value: "light", label: t.controls.light, icon: <Sun className="h-3.5 w-3.5" /> },
    { value: "dark", label: t.controls.dark, icon: <Moon className="h-3.5 w-3.5" /> },
  ];

  const activeOption = options.find((opt) => opt.value === currentTheme) ?? options[0];

  if (compact) {
    return (
      <div className="flex items-center gap-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
        {options.map((opt) => {
          const isSelected = currentTheme === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTheme(opt.value)}
              aria-pressed={isSelected}
              className={`flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] ${
                isSelected
                  ? "bg-[var(--accent-gold)] text-white dark:text-[#12100e]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-sandstone)]"
              }`}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.controls.themeLabel}: ${activeOption.label}`}
        className="flex h-9 items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
      >
        <span className="text-[var(--accent-gold)]">{activeOption.icon}</span>
        <span className="hidden sm:inline">{activeOption.label}</span>
        <ChevronDown className={`h-3 w-3 text-[var(--text-muted)] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.controls.themeLabel}
          className="absolute right-0 z-50 mt-2 w-36 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 shadow-lg"
        >
          {options.map((opt) => {
            const isSelected = currentTheme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setTheme(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2 rounded-sm px-2.5 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] ${
                  isSelected
                    ? "bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]"
                    : "text-[var(--text-primary)] hover:bg-[var(--bg-sandstone)]"
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
