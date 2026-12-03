import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Providers } from "@/components/providers";
import { BUSINESS_CONFIG } from "@/lib/business-config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const PAGE_TITLE =
  "Abhi Creation Fiber Work | Architectural Fiber Work for Banquet & Marriage Halls";
const PAGE_DESCRIPTION =
  "Abhi Creation Fiber Work provides architectural fiber and decorative work for banquet halls and marriage halls. Custom domes, arches, pillars, entrances and decorative designs. Based in Sheikhpura, Bihar, serving projects across India.";

export const metadata: Metadata = {
  ...(BUSINESS_CONFIG.siteUrl
    ? {
        metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Fiber Work in India",
    "Architectural Fiber Work",
    "FRP Decorative Work",
    "Banquet Hall Decoration",
    "Marriage Hall Decoration",
    "Banquet Hall Elevation",
    "Decorative Fiber Domes",
    "Decorative Pillars",
    "Architectural Entrance Design",
    "Abhi Creation Fiber Work",
    "Sheikhpura Bihar",
  ],
  openGraph: {
    type: "website",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: BUSINESS_CONFIG.businessName,
    images: [
      {
        url: "/assets/images/venue-facade-wide-01.webp",
        width: 1600,
        height: 719,
        alt: "Decorative architectural fiber banquet hall facade by Abhi Creation Fiber Work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/assets/images/venue-facade-wide-01.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BUSINESS_CONFIG.businessName,
    description: PAGE_DESCRIPTION,
    telephone: BUSINESS_CONFIG.phoneRaw,
    founder: {
      "@type": "Person",
      name: BUSINESS_CONFIG.ownerName,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS_CONFIG.location.city,
      addressRegion: BUSINESS_CONFIG.location.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    sameAs: [BUSINESS_CONFIG.facebookHref, BUSINESS_CONFIG.instagramHref],
    ...(BUSINESS_CONFIG.siteUrl ? { url: BUSINESS_CONFIG.siteUrl } : {}),
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
