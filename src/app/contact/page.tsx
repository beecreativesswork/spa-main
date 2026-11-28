import type { Metadata } from "next";
import Header from "@/components/navbar/Header";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ArrivalGuide from "@/components/location/ArrivalGuide";
import EditorialFAQ from "@/components/faq/EditorialFAQ";
import BespokeBookingCTA from "@/components/cta/BespokeBookingCTA";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visiting & Contact | Vedic Wellness Center Punawale",
  description:
    `Directions, verified location, and 24-hour phone/WhatsApp booking for Vedic Wellness Center at ${SITE_CONFIG.address.shortFormatted}. Call ${SITE_CONFIG.phoneFormatted}.`,
  openGraph: {
    title: "Visit & Contact | Vedic Wellness Center Punawale",
    description:
      `Get directions to 2nd Floor, C-Wing, 18 Longitude Building, Above Darshan Plywood, Gaikwad Nagar Road, Punawale. Open 24 hours. Phone ${SITE_CONFIG.phoneFormatted}.`,
    url: `${SITE_CONFIG.url}/contact`,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      <Header />

      {/* Header Narrative */}
      <section className="pt-32 pb-16 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: "Visiting & Contact", href: "/contact" }]} />
          <div className="max-w-4xl mt-6">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-3">
              Spatial Coordinates · Open 24 Hours
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#FAF7F2] tracking-tight mb-4">
              Visiting Guide &amp; Contact
            </h1>
            <p className="text-base sm:text-lg text-[#D8CEBE] font-light leading-relaxed max-w-2xl font-sans">
              Everything you need to locate our center at 18 Longitude along Gaikwad Nagar Road, Punawale. Walk in anytime day or night, or contact our 24/7 reception team.
            </p>
          </div>
        </div>
      </section>

      {/* Arrival Guide & Map */}
      <ArrivalGuide />

      {/* Front-Desk FAQ */}
      <EditorialFAQ />

      {/* Final Booking */}
      <BespokeBookingCTA />

      {/* Footer */}
      <EditorialFooter />
    </main>
  );
}
