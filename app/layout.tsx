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
  "Abhi Creation Fiber Work (Abhi Fiber Works) | Sheikhpura, Bihar | Banquet & Marriage Hall Fiber Work";
const PAGE_DESCRIPTION =
  "Abhi Creation Fiber Work (Abhi Fiber Works / Abhimanyu Fiber Work) in Sheikhpura, Bihar — leading Bihar fiber works for banquet halls, marriage halls, decorative domes, arches, pillars, chhatris, and FRP architectural elevation across Bihar and India.";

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
    "Abhi Creation Fiber Work",
    "Abhi Fiber Works",
    "Abhi Fiber Work",
    "Abhi Fiber Art",
    "Abhimanyu Fiber Work",
    "Abhimanu Fiber Work",
    "Abhimanyu Chaurasiya Fiber Work",
    "Bihar Fiber Works",
    "Fiber Work in Bihar",
    "Abhi Fiber Works in Bihar",
    "Fiber Work in Sheikhpura",
    "Abhi Fiber Works in Sheikhpura",
    "Abhimanyu Fiber Work in Sheikhpura",
    "Sekhpura Fiber Work",
    "Sheikhpura Bihar",
    "Fiber Work in India",
    "Architectural Fiber Work",
    "FRP Decorative Work",
    "Banquet Hall Decoration",
    "Marriage Hall Decoration",
    "Banquet Hall Elevation",
    "Decorative Fiber Domes",
    "Decorative Pillars",
    "Architectural Entrance Design",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: BUSINESS_CONFIG.businessName,
    alternateName: [
      "Abhi Fiber Works",
      "Abhimanyu Fiber Work",
      "Abhimanu Fiber Work",
      "Abhi Fiber Art",
      "Bihar Fiber Works",
    ],
    description: PAGE_DESCRIPTION,
    image: `${BUSINESS_CONFIG.siteUrl}/assets/images/venue-facade-wide-01.webp`,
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
    areaServed: [
      {
        "@type": "City",
        name: "Sheikhpura",
      },
      {
        "@type": "State",
        name: "Bihar",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],
    knowsAbout: [
      "Architectural Fiber Work",
      "FRP Decorative Work",
      "Banquet Hall Elevation",
      "Marriage Hall Decoration",
      "Decorative Domes and Chhatris",
      "Decorative Pillars and Arches",
    ],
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
