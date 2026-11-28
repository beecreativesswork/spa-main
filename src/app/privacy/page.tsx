import type { Metadata } from "next";
import Header from "@/components/navbar/Header";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { SITE_CONFIG } from "@/lib/site";
import { Cookie, Lock, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Vedic Wellness Center",
  description:
    "Privacy information for Vedic Wellness Center in Punawale. How analytics cookies, WhatsApp links, and map services are handled.",
  openGraph: {
    title: "Privacy Policy | Vedic Wellness Center",
    description:
      "Website privacy policy for Vedic Wellness Center in Punawale, Pimpri-Chinchwad.",
    url: `${SITE_CONFIG.url}/privacy`,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F8F4EC] text-[#221B17]">
      <Header />

      <section className="pt-32 pb-16 bg-[#121F14] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy" }]} />
          <div className="max-w-4xl mt-6">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-mono block mb-3">
              Transparency · Legal Notice
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#FAF7F2] tracking-tight mb-2">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#A6B9A8]">
              Last updated: {SITE_CONFIG.privacyLastUpdated}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-[#E2D7C7]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Privacy Content Sections */}
          <div className="space-y-8 text-sm text-[#594E46] leading-relaxed">
            <div className="bg-[#FAF7F2] border border-[#E2D7C7] p-8 rounded-[3px]">
              <h2 className="font-serif text-2xl text-[#221B17] font-medium mb-3">
                Overview & Principles
              </h2>
              <p>
                This privacy statement outlines how website data is handled when you browse the official website for {SITE_CONFIG.name} ({SITE_CONFIG.hindiName}) located in Punawale, Pimpri-Chinchwad, Maharashtra. We respect your personal privacy and collect only essential, aggregate information.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-[#221B17]">
                <Cookie size={18} className="text-[#B4532F]" />
                <h2 className="font-serif text-xl font-medium">Website Analytics & Cookies</h2>
              </div>
              <p>
                We use Google Analytics (GA4) to measure anonymous traffic patterns, such as page views and button clicks (for example, clicks to open WhatsApp or view map directions). We do not collect or record your name, telephone number, or private messages via web analytics cookies.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-[#221B17]">
                <Lock size={18} className="text-[#1E2B20]" />
                <h2 className="font-serif text-xl font-medium">WhatsApp Booking & Direct Calls</h2>
              </div>
              <p>
                When you click a booking link, you are redirected directly to WhatsApp or your phone dialer. Any message you send or information you share occurs directly between you and our front desk. We do not store or process your WhatsApp messages on our web servers.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-[#221B17]">
                <ExternalLink size={18} className="text-[#D6A02B]" />
                <h2 className="font-serif text-xl font-medium">External Services & Google Maps</h2>
              </div>
              <p>
                Our site provides direct links to Google Maps for finding our location at 18 Longitude. Using these links opens Google Maps under Google’s privacy policy.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E2D7C7] text-xs text-[#85786E]">
              <p>
                {SITE_CONFIG.name} · {SITE_CONFIG.address.formatted} · Phone: {SITE_CONFIG.phoneFormatted}
              </p>
            </div>
          </div>
        </div>
      </section>

      <EditorialFooter />
    </main>
  );
}
