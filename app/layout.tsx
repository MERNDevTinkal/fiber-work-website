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
  "Abhi Creation Fiber Work | Fiber Art in Sheikhpura, Bihar & Banquet Hall Elevation";
const PAGE_DESCRIPTION =
  "Abhi Creation Fiber Work (Abhi Fiber Art / Abhi Fiber Works) in Sheikhpura, Bihar — custom fiber art, architectural FRP decorative work, banquet & marriage hall elevation, domes, chhatris, arches, and pillars serving Patna, Gaya, Nalanda, Nawada, Lakhisarai, Jamui, Munger, Bhagalpur, Begusarai, Bihar & India.";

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
    "Abhi Fiber Art",
    "Abhi Fiber Works",
    "Abhimanyu Fiber Work",
    "Bihar Fiber Works",
    "Fiber Art in Sheikhpura",
    "Fiber Artist in Sheikhpura Bihar",
    "Fiber Art Work in Sheikhpura",
    "Best Fiber Art Services in Bihar",
    "Fiber Art Design Bihar",
    "Fiber Art Artist in Bihar",
    "Professional Fiber Art Services in Bihar",
    "Custom Fiber Art",
    "Fiber Art Installation",
    "Fiber Art Design and Decoration",
    "Fiber Work in Bihar",
    "Fiber Work in Patna",
    "Fiber Work in Gaya",
    "Fiber Work in Nalanda",
    "Fiber Work in Nawada",
    "Fiber Work in Lakhisarai",
    "Fiber Work in Jamui",
    "Fiber Work in Munger",
    "Fiber Work in Bhagalpur",
    "Fiber Work in Begusarai",
    "Fiber Art in India",
    "Architectural Fiber Work",
    "FRP Decorative Work",
    "Banquet Hall Elevation",
    "Marriage Hall Decoration",
    "Decorative Fiber Domes",
    "Decorative Pillars",
  ],
  icons: {
    icon: "/favicon.ico",
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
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
  const siteUrl = BUSINESS_CONFIG.siteUrl;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${siteUrl}/#business`,
        name: BUSINESS_CONFIG.businessName,
        alternateName: [
          "Abhi Fiber Art",
          "Abhi Fiber Works",
          "Abhimanyu Fiber Work",
          "Bihar Fiber Works",
        ],
        description: PAGE_DESCRIPTION,
        url: siteUrl,
        image: `${siteUrl}/assets/images/venue-facade-wide-01.webp`,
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
          { "@type": "City", name: "Sheikhpura" },
          { "@type": "City", name: "Patna" },
          { "@type": "City", name: "Gaya" },
          { "@type": "City", name: "Nalanda" },
          { "@type": "City", name: "Nawada" },
          { "@type": "City", name: "Lakhisarai" },
          { "@type": "City", name: "Jamui" },
          { "@type": "City", name: "Munger" },
          { "@type": "City", name: "Bhagalpur" },
          { "@type": "City", name: "Begusarai" },
          { "@type": "State", name: "Bihar" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Custom Fiber Art",
          "Architectural Fiber Work",
          "FRP Decorative Work",
          "Fiber Art Installation",
          "Banquet Hall Elevation",
          "Marriage Hall Decoration",
          "Decorative Domes and Chhatris",
          "Decorative Pillars and Arches",
        ],
        sameAs: [BUSINESS_CONFIG.facebookHref, BUSINESS_CONFIG.instagramHref],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: BUSINESS_CONFIG.businessName,
        publisher: { "@id": `${siteUrl}/#business` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#business` },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What type of work does Abhi Creation Fiber Work do?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Abhi Creation Fiber Work specialises in decorative architectural fiber and FRP work for banquet halls, marriage halls, and commercial venue exteriors — including decorative facades, entrances, domes, chhatris, pillars, arches, jali screens, and relief panels.",
            },
          },
          {
            "@type": "Question",
            name: "Where are you based and which locations do you serve?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We are based in Sheikhpura, Bihar, India, and serve projects across Bihar (including Patna, Gaya, Nalanda, Nawada, Lakhisarai, Jamui, Munger, Bhagalpur, and Begusarai) as well as across India.",
            },
          },
          {
            "@type": "Question",
            name: "Can designs and dimensions be customised for our hall?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Designs, sizes, colours, and decorative elements are customised based on your banquet hall or marriage hall elevation, entrance width, and overall venue layout.",
            },
          },
          {
            "@type": "Question",
            name: "How can we get a project quotation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Share your project location (city/state), approximate hall or entrance dimensions, reference design style, and expected timeline via WhatsApp or phone call at +91 91231 35505.",
            },
          },
        ],
      },
    ],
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
