import { BUSINESS_CONFIG } from "./business-config";
import type { Language } from "./translations";

export interface EnquiryFormValues {
  name: string;
  phone: string;
  projectType: "banquet" | "marriage" | "other" | "";
  cityState: string;
  contactMethod: "whatsapp" | "call";
  details: string;
}

/**
 * Validates Indian mobile numbers across common formats:
 * 9876543210, 09876543210, +91 98765 43210, 91-9876543210
 */
export function isValidIndianMobile(input: string): boolean {
  const digits = input.replace(/[\s\-().+]/g, "");
  if (/^[6-9]\d{9}$/.test(digits)) return true;
  if (/^0[6-9]\d{9}$/.test(digits)) return true;
  if (/^91[6-9]\d{9}$/.test(digits)) return true;
  return false;
}

export function buildWhatsAppEnquiryMessage(
  values: EnquiryFormValues,
  language: Language
): string {
  const projectTypeLabel =
    values.projectType === "banquet"
      ? "Banquet Hall"
      : values.projectType === "marriage"
        ? "Marriage Hall"
        : "Other";

  const preferredContactLabel =
    values.contactMethod === "call" ? "Phone Call" : "WhatsApp";

  const lines =
    language === "hinglish"
      ? [
          `Namaste Abhi Creation Fiber Work,`,
          `Mujhe ek project ke liye enquiry karni hai:`,
          ``,
          `Naam: ${values.name.trim()}`,
          `Mobile: ${values.phone.trim()}`,
          `Project Type: ${projectTypeLabel}`,
          `City / State: ${values.cityState.trim() || "Bataya nahi gaya"}`,
          `Preferred Contact: ${preferredContactLabel}`,
          `Project Details: ${values.details.trim()}`,
        ]
      : [
          `Hello Abhi Creation Fiber Work,`,
          `I would like to enquire about an architectural fiber work project:`,
          ``,
          `Name: ${values.name.trim()}`,
          `Mobile: ${values.phone.trim()}`,
          `Project Type: ${projectTypeLabel}`,
          `City / State: ${values.cityState.trim() || "Not specified"}`,
          `Preferred Contact: ${preferredContactLabel}`,
          `Project Details: ${values.details.trim()}`,
        ];

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
