import type { Metadata } from "next";
import Header from "@/components/navbar/Header";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import BrandManifesto from "@/components/philosophy/BrandManifesto";
import ArchitecturalGallery from "@/components/gallery/ArchitecturalGallery";
import EditorialReviews from "@/components/reviews/EditorialReviews";
import BespokeBookingCTA from "@/components/cta/BespokeBookingCTA";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Philosophy & Sanctuary | Vedic Wellness Center Punawale",
  description:
    "Learn about Vedic Wellness Center located at 18 Longitude, Gaikwad Nagar Road, Punawale, Pimpri-Chinchwad. Where contemporary luxury meets timeless Indian wellness. Open 24 hours.",
  openGraph: {
    title: "About Vedic Wellness Center | Modern Luxury Spa Punawale",
    description:
      "A contemporary luxury spa sanctuary on the 2nd floor of 18 Longitude in Punawale. Pure botanical elixirs, private suites with ensuite rain showers, and 24-hour service.",
    url: `${SITE_CONFIG.url}/about`,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      <Header />

      {/* Header Narrative */}
      <section className="pt-32 pb-16 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: "The Philosophy", href: "/about" }]} />
          <div className="max-w-4xl mt-6">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-3">
              About the Center · 18 Longitude
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#FAF7F2] tracking-tight mb-4">
              Tradition, Space &amp; Rest
            </h1>
            <p className="text-base sm:text-lg text-[#D8CEBE] font-light leading-relaxed max-w-2xl font-sans">
              Where contemporary spa hospitality meets timeless Indian wellness principles. Our Punawale sanctuary offers dedicated physical recovery from everyday strain in quiet, private suites.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Manifesto & Pillars */}
      <BrandManifesto />

      {/* Architectural Space Gallery */}
      <ArchitecturalGallery />

      {/* Verified Guest Reviews */}
      <EditorialReviews />

      {/* Final Booking */}
      <BespokeBookingCTA />

      {/* Footer */}
      <EditorialFooter />
    </main>
  );
}
