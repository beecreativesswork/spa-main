import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site";
import { GOOGLE_MAPS_URL, GOOGLE_MAPS_SEARCH_URL } from "@/lib/maps";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const tiroHindi = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro-hindi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Vedic Wellness Center | Massage in Punawale, Pimpri-Chinchwad",
    template: "%s | Vedic Wellness Center",
  },
  description:
    "Vedic Wellness Center in Punawale, Pimpri-Chinchwad. Authentic Ayurvedic massage, deep tissue therapy, Swedish bodywork, and foot treatments. Open 24 hours.",
  keywords: [
    "Vedic Wellness Center",
    "Massage Punawale",
    "Ayurvedic Massage Punawale",
    "Deep Tissue Massage Punawale",
    "Swedish Massage Punawale",
    "Massage Center Pimpri Chinchwad",
    "24 hours massage Punawale",
    "18 Longitude Punawale",
    "Gaikwad Nagar Road Massage",
  ],
  authors: [{ name: "Vedic Wellness Center" }],
  creator: "Vedic Wellness Center",
  publisher: "Vedic Wellness Center",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Vedic Wellness Center | Massage in Punawale. Open all night.",
    description:
      "Traditional herbal oil massages, deep tissue bodywork, and foot therapy at 18 Longitude, Punawale. Open 24 hours. Walk in or message on WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: "Vedic Wellness Center",
    url: SITE_CONFIG.url,
    images: [
      {
        url: `${SITE_CONFIG.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Vedic Wellness Center — Punawale, Pimpri-Chinchwad. Open 24 hours.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedic Wellness Center | Massage in Punawale. Open 24 Hours.",
    description:
      "Traditional Ayurvedic massage, deep tissue, and restorative bodywork on Gaikwad Nagar Road, Punawale. Open 24 hours.",
    images: [`${SITE_CONFIG.url}/og-image.png`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DaySpa", "HealthAndBeautyBusiness"],
    "@id": `${SITE_CONFIG.url}/#business`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.hindiName,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    priceRange: "₹₹",
    image: `${SITE_CONFIG.url}/og-image.png`,
    logo: `${SITE_CONFIG.url}/images/vedic-wellness-logo-transparent.png`,
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [GOOGLE_MAPS_URL, GOOGLE_MAPS_SEARCH_URL],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.rating.score,
      reviewCount: SITE_CONFIG.rating.reviewCount.toString(),
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hankenGrotesk.variable} ${tiroHindi.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F3EDE2] text-[#2B211B] antialiased relative">
        <GoogleAnalytics />
        <div className="fixed inset-0 pointer-events-none z-50 paper-grain" />
        {children}
        <StickyMobileCTA />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
