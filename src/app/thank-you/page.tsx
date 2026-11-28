import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/navbar/Header";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { MessageSquare, ArrowLeft, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Inquiry Received | Vedic Wellness Center",
  description:
    "Thank you for contacting Vedic Wellness Center in Punawale.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      <Header />

      <section className="pt-32 pb-16 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Breadcrumbs items={[{ name: "Confirmation", href: "/thank-you" }]} />
          <div className="max-w-4xl mt-6">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-3">
              Request Received · Vedic Wellness Center
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#FAF7F2] tracking-tight mb-2">
              Inquiry Received
            </h1>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 flex-1 flex items-center border-b border-[#E8DEC8]">
        <div className="max-w-xl mx-auto px-6 md:px-12 text-center w-full">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#17251A] border border-[#2B3F2E] flex items-center justify-center text-[#D6A02B] shadow-lg">
              <Sparkles size={28} />
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221B17] tracking-tight mb-3">
            Thank you for reaching out.
          </h2>

          <p className="text-base text-[#594E46] mb-8 leading-relaxed font-light font-sans">
            If you messaged or called our front desk, we will assist you with suite availability and treatment options immediately.
          </p>

          <div className="bg-[#FFFFFF] border border-[#E2D7C7] p-6 rounded-[4px] text-left mb-8 text-xs text-[#594E46] space-y-2 font-sans shadow-xs">
            <div className="font-medium text-[#221B17] text-sm mb-1">
              Need immediate suite confirmation?
            </div>
            <p>
              Direct contact via WhatsApp or phone is the fastest way to confirm your room and therapist before you head over.
            </p>
            <p className="text-[#85786E]">
              Call directly: <a href={SITE_CONFIG.phoneTel} className="text-[#B4532F] font-medium">{SITE_CONFIG.phoneFormatted}</a>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 font-sans">
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs w-full sm:w-auto py-3 px-6 shadow-md"
            >
              <MessageSquare size={14} className="mr-2" />
              <span>Continue on WhatsApp</span>
            </a>

            <Link
              href="/"
              className="btn-secondary text-xs w-full sm:w-auto py-3 px-6"
            >
              <ArrowLeft size={14} className="mr-2" />
              <span>Back to home</span>
            </Link>
          </div>
        </div>
      </section>

      <EditorialFooter />
    </main>
  );
}
