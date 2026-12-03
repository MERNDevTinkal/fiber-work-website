"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardList,
  Hammer,
  MessageSquare,
  PencilRuler,
  Truck,
} from "lucide-react";
import { useLanguage } from "./providers";

const STEP_ICONS = [
  <MessageSquare key="s1" className="h-5 w-5" aria-hidden="true" />,
  <PencilRuler key="s2" className="h-5 w-5" aria-hidden="true" />,
  <ClipboardList key="s3" className="h-5 w-5" aria-hidden="true" />,
  <Hammer key="s4" className="h-5 w-5" aria-hidden="true" />,
  <Truck key="s5" className="h-5 w-5" aria-hidden="true" />,
];

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <>
      {/* Section 9 — Our Working Process */}
      <section
        id="process"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-sandstone)]/45 py-16 md:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t.process.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
              {t.process.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.process.subheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.process.steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-semibold text-[var(--accent-gold)]">
                    {step.number}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                    {STEP_ICONS[index]}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-xs italic text-[var(--text-muted)] sm:text-sm">
            {t.process.disclaimer}
          </p>
        </div>
      </section>

      {/* Section 10 — Why Choose Abhi Creation */}
      <section
        id="why-us"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t.whyChoose.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
              {t.whyChoose.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.whyChoose.subheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.whyChoose.points.map((point) => (
              <div
                key={point.title}
                className="flex items-start gap-3.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-gold)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
