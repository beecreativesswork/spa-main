import type { Metadata } from "next";
import Header from "@/components/navbar/Header";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import AtmosphericExperience from "@/components/experience/AtmosphericExperience";
import ArchitecturalGallery from "@/components/gallery/ArchitecturalGallery";
import EditorialFAQ from "@/components/faq/EditorialFAQ";
import BespokeBookingCTA from "@/components/cta/BespokeBookingCTA";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Guest Experience | Vedic Wellness Center Punawale",
  description:
    "Learn what happens during a session at Vedic Wellness Center in Punawale, Pimpri-Chinchwad. Personalized consultation, warm botanical oils, private suites, and attached ensuite rainfall showers. Open 24 hours.",
  openGraph: {
    title: "The Vedic Wellness Experience | Modern Luxury Spa Punawale",
    description:
      "A step-by-step look at our clean private suites, warm botanical oil elixirs, and 24-hour spa services at 18 Longitude.",
    url: `${SITE_CONFIG.url}/experience`,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/experience`,
  },
};

export default function ExperiencePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      <Header />

      {/* Header Narrative */}
      <section className="pt-32 pb-16 bg-[#0D170E] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: "The Experience", href: "/experience" }]} />
          <div className="max-w-4xl mt-6">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-3">
              The Journey · 60 or 90 Minutes
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#FAF7F2] tracking-tight mb-4">
              What to Expect in a Session
            </h1>
            <p className="text-base sm:text-lg text-[#D8CEBE] font-light leading-relaxed max-w-2xl font-sans">
              We make every visit comfortable, calm, and seamless. From stepping into our 2nd-floor reception to enjoying your private ensuite rainfall shower, every detail is engineered for physical ease.
            </p>
          </div>
        </div>
      </section>

      {/* Atmospheric Experience & 4-Step Sequence */}
      <AtmosphericExperience />

      {/* Architectural Gallery */}
      <ArchitecturalGallery />

      {/* Front-Desk FAQ */}
      <EditorialFAQ />

      {/* Final Booking */}
      <BespokeBookingCTA />

      {/* Footer */}
      <EditorialFooter />
    </main>
  );
}
