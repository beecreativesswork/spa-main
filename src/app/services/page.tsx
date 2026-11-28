import type { Metadata } from "next";
import Header from "@/components/navbar/Header";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import TreatmentExhibition from "@/components/services/TreatmentExhibition";
import TreatmentLedger from "@/components/services/TreatmentLedger";
import EditorialFAQ from "@/components/faq/EditorialFAQ";
import BespokeBookingCTA from "@/components/cta/BespokeBookingCTA";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Treatments & Rates | Vedic Wellness Center Punawale",
  description:
    "Explore our complete treatment menu and rates at Vedic Wellness Center in Punawale, Pimpri-Chinchwad. Ayurvedic Abhyanga, Deep Tissue, Swedish, Aromatherapy, and Foot reflexology in private ensuite suites. Open 24 hours.",
  openGraph: {
    title: "Treatments & Rates | Vedic Wellness Center Punawale",
    description:
      "Contemporary luxury therapies, targeted deep tissue bodywork, and restorative foot treatments. Open 24 hours on Gaikwad Nagar Road, Punawale.",
    url: `${SITE_CONFIG.url}/services`,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      <Header />

      {/* Hero Narrative Intro */}
      <section className="pt-32 pb-16 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: "Treatments & Rates", href: "/services" }]} />
          <div className="max-w-4xl mt-6">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-3">
              Curated Therapies · Punawale 411033
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#FAF7F2] tracking-tight mb-4">
              Treatments &amp; Transparent Rates
            </h1>
            <p className="text-base sm:text-lg text-[#D8CEBE] font-light leading-relaxed max-w-2xl font-sans">
              Bespoke bodywork and restorative therapies tailored to your comfort level. Conducted in private suites with ensuite rainfall showers and pure organic botanical elixirs.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Discovery */}
      <TreatmentExhibition />

      {/* Treatment Menu & Rates */}
      <TreatmentLedger />

      {/* Front-Desk FAQ */}
      <EditorialFAQ />

      {/* Final Booking */}
      <BespokeBookingCTA />

      {/* Footer */}
      <EditorialFooter />
    </main>
  );
}
