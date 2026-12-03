"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppUrl,
  isValidIndianMobile,
  type EnquiryFormValues,
} from "@/lib/whatsapp";
import { useLanguage } from "./providers";

type FormErrors = Partial<Record<"name" | "phone" | "projectType" | "details", string>>;

const INITIAL_VALUES: EnquiryFormValues = {
  name: "",
  phone: "",
  projectType: "banquet",
  cityState: "",
  contactMethod: "whatsapp",
  details: "",
};

export function ContactSection() {
  const { language, t } = useLanguage();
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedData, setPreparedData] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Pre-fill a helpful note when visitor clicks "Enquire for This Work" from Services
  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ serviceTitle?: string }>;
      const serviceTitle = customEvent.detail?.serviceTitle;
      if (!serviceTitle) return;
      setValues((prev) => {
        if (prev.details.trim().length > 0) return prev;
        return {
          ...prev,
          details:
            language === "hinglish"
              ? `Service interest: ${serviceTitle}. `
              : `Interested in: ${serviceTitle}. `,
        };
      });
    };

    window.addEventListener("abhi:select-service", handleServiceSelect);
    return () => {
      window.removeEventListener("abhi:select-service", handleServiceSelect);
    };
  }, [language]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = t.contact.errors.nameRequired;
    }
    if (!values.phone.trim()) {
      nextErrors.phone = t.contact.errors.phoneRequired;
    } else if (!isValidIndianMobile(values.phone)) {
      nextErrors.phone = t.contact.errors.phoneInvalid;
    }
    if (!values.projectType) {
      nextErrors.projectType = t.contact.errors.projectTypeRequired;
    }
    if (!values.details.trim()) {
      nextErrors.details = t.contact.errors.detailsRequired;
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const message = buildWhatsAppEnquiryMessage(values, language);
    const url = buildWhatsAppUrl(message);
    setPreparedData({ message, url });
    setCopied(false);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!preparedData) return;
    try {
      await navigator.clipboard.writeText(preparedData.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback copy via temporary textarea
      const textarea = document.createElement("textarea");
      textarea.value = preparedData.message;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.contact.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Direct Contact Card */}
          <div className="flex flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-sandstone)]/55 p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {t.contact.directTitle}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent-gold)]">
                {BUSINESS_CONFIG.businessName} · {BUSINESS_CONFIG.ownerName}
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {t.contact.phoneLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_CONFIG.telHref}
                        className="text-base font-semibold text-[var(--text-primary)] underline-offset-4 hover:text-[var(--accent-gold)] hover:underline"
                      >
                        {BUSINESS_CONFIG.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {t.contact.whatsappLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_CONFIG.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--text-primary)] underline-offset-4 hover:text-[var(--accent-gold)] hover:underline"
                      >
                        <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {t.contact.locationLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {BUSINESS_CONFIG.location.displayEn}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {t.contact.coverageLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {language === "hinglish"
                        ? BUSINESS_CONFIG.serviceCoverage.hinglish
                        : BUSINESS_CONFIG.serviceCoverage.en}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Social Links */}
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {t.contact.socialLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_CONFIG.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS_CONFIG.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Prominent Call & WhatsApp Action Buttons */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS_CONFIG.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                <span>{t.contact.callNowBtn}</span>
              </a>
              <a
                href={BUSINESS_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--accent-gold)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Column — WhatsApp Enquiry Form */}
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {t.contact.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {t.contact.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    {t.contact.fields.nameLabel} *
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, name: e.target.value }));
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder={t.contact.fields.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    {t.contact.fields.phoneLabel} *
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={values.phone}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, phone: e.target.value }));
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder={t.contact.fields.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                  {errors.phone && (
                    <p
                      id="enquiry-phone-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Project Type */}
                <div>
                  <label
                    htmlFor="enquiry-project-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    {t.contact.fields.projectTypeLabel} *
                  </label>
                  <select
                    id="enquiry-project-type"
                    name="projectType"
                    required
                    value={values.projectType}
                    onChange={(e) => {
                      setValues((p) => ({
                        ...p,
                        projectType: e.target.value as EnquiryFormValues["projectType"],
                      }));
                      if (errors.projectType)
                        setErrors((p) => ({ ...p, projectType: undefined }));
                    }}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={
                      errors.projectType ? "enquiry-type-error" : undefined
                    }
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  >
                    <option value="banquet">
                      {t.contact.fields.projectTypes.banquet}
                    </option>
                    <option value="marriage">
                      {t.contact.fields.projectTypes.marriage}
                    </option>
                    <option value="other">{t.contact.fields.projectTypes.other}</option>
                  </select>
                  {errors.projectType && (
                    <p
                      id="enquiry-type-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.projectType}
                    </p>
                  )}
                </div>

                {/* City / State */}
                <div>
                  <label
                    htmlFor="enquiry-city-state"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    {t.contact.fields.cityStateLabel}
                  </label>
                  <input
                    id="enquiry-city-state"
                    name="cityState"
                    type="text"
                    value={values.cityState}
                    onChange={(e) =>
                      setValues((p) => ({ ...p, cityState: e.target.value }))
                    }
                    placeholder={t.contact.fields.cityStatePlaceholder}
                    className="mt-1.5 w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Preferred Contact Method */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  {t.contact.fields.contactMethodLabel}
                </span>
                <div className="mt-2 flex flex-wrap gap-3">
                  {(["whatsapp", "call"] as const).map((method) => {
                    const isChecked = values.contactMethod === method;
                    return (
                      <label
                        key={method}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-sm font-medium transition-colors ${
                          isChecked
                            ? "border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={isChecked}
                          onChange={() =>
                            setValues((p) => ({ ...p, contactMethod: method }))
                          }
                          className="accent-[var(--accent-gold)]"
                        />
                        <span>{t.contact.fields.contactMethods[method]}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label
                  htmlFor="enquiry-details"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  {t.contact.fields.detailsLabel} *
                </label>
                <textarea
                  id="enquiry-details"
                  name="details"
                  rows={4}
                  required
                  value={values.details}
                  onChange={(e) => {
                    setValues((p) => ({ ...p, details: e.target.value }));
                    if (errors.details) setErrors((p) => ({ ...p, details: undefined }));
                  }}
                  placeholder={t.contact.fields.detailsPlaceholder}
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? "enquiry-details-error" : undefined}
                  className="mt-1.5 w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                />
                {errors.details && (
                  <p
                    id="enquiry-details-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errors.details}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[var(--accent-gold)] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)] dark:text-[#12100e] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.submitBtn}</span>
              </button>
            </form>

            {/* Fallback / Prepared WhatsApp Message Card */}
            {preparedData && (
              <div
                aria-live="polite"
                className="mt-6 border border-[var(--border-strong)] bg-[var(--bg-sandstone)]/60 p-4 sm:p-5"
              >
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {t.contact.fallback.notice}
                </p>

                <div className="mt-3 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t.contact.fallback.previewLabel}
                  </p>
                  <pre className="mt-1.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[var(--text-secondary)]">
                    {preparedData.message}
                  </pre>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={preparedData.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-gold-hover)] dark:text-[#12100e]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.fallback.openAgainBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                    )}
                    <span>
                      {copied
                        ? t.contact.fallback.copiedBtn
                        : t.contact.fallback.copyBtn}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
