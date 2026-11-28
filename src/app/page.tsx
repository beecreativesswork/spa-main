import Header from "@/components/navbar/Header";
import Hero from "@/components/hero/Hero";
import BrandManifesto from "@/components/philosophy/BrandManifesto";
import TreatmentExhibition from "@/components/services/TreatmentExhibition";
import TreatmentLedger from "@/components/services/TreatmentLedger";
import AtmosphericExperience from "@/components/experience/AtmosphericExperience";
import ArchitecturalGallery from "@/components/gallery/ArchitecturalGallery";
import ArrivalGuide from "@/components/location/ArrivalGuide";
import EditorialReviews from "@/components/reviews/EditorialReviews";
import EditorialFAQ from "@/components/faq/EditorialFAQ";
import BespokeBookingCTA from "@/components/cta/BespokeBookingCTA";
import EditorialFooter from "@/components/footer/EditorialFooter";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      {/* 01. Minimal Floating Navigation Header */}
      <Header />

      {/* 02. Section A: Full-Screen Cinematic Hero */}
      <Hero />

      {/* 03. Section B: Brand Philosophy & Cornerstones (Warm Ivory) */}
      <BrandManifesto />

      {/* 04. Section C: Interactive Treatment Discovery (Deep Botanical Green) */}
      <TreatmentExhibition />

      {/* 05. Section F: Treatment Menu & Transparent Rates (Warm Ivory) */}
      <TreatmentLedger />

      {/* 06. Section D & E: Atmospheric Experience & Differentiators (Deep Forest Green) */}
      <AtmosphericExperience />

      {/* 07. Section G: Architectural Space Gallery (Warm Ivory) */}
      <ArchitecturalGallery />

      {/* 08. Section H: Arrival Guide & Location (Deep Botanical Green) */}
      <ArrivalGuide />

      {/* 09. Verified Guest Reviews (Warm Ivory) */}
      <EditorialReviews />

      {/* 10. Front-Desk FAQ Accordion (Warm Ivory) */}
      <EditorialFAQ />

      {/* 11. Section I: Bespoke Final Booking CTA (Deep Botanical Green) */}
      <BespokeBookingCTA />

      {/* 12. Section J: Multi-Column Architectural Footer (Deepest Forest Green) */}
      <EditorialFooter />
    </main>
  );
}
