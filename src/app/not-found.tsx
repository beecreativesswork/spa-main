import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/navbar/Header";
import EditorialFooter from "@/components/footer/EditorialFooter";
import { ArrowLeft, Phone, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found | Vedic Wellness Center",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#221B17]">
      <Header />

      <section className="pt-32 pb-16 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-3">
              Error 404 · Navigation Notice
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#FAF7F2] tracking-tight mb-2">
              Page Not Found
            </h1>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36 flex-1 flex items-center border-b border-[#E8DEC8]">
        <div className="max-w-xl mx-auto px-6 md:px-12 text-center w-full">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#17251A] border border-[#2B3F2E] flex items-center justify-center text-[#D6A02B] shadow-lg">
              <Sparkles size={28} />
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#221B17] tracking-tight mb-3">
            This space does not exist.
          </h2>

          <p className="text-sm sm:text-base text-[#594E46] mb-8 leading-relaxed font-light font-sans">
            The page you are looking for may have moved or no longer exists. Return to our main sanctuary destinations below.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 font-sans">
            <Link
              href="/"
              className="btn-primary text-xs w-full sm:w-auto py-3 px-6 shadow-md"
            >
              <ArrowLeft size={14} className="mr-2" />
              <span>Back to home</span>
            </Link>

            <Link
              href="/services"
              className="btn-secondary text-xs w-full sm:w-auto py-3 px-6"
            >
              <span>Treatment menu</span>
            </Link>

            <a
              href={SITE_CONFIG.phoneTel}
              className="inline-flex items-center text-xs text-[#594E46] hover:text-[#221B17] p-2"
            >
              <Phone size={13} className="mr-1.5 text-[#B4532F]" />
              <span>Call front desk</span>
            </a>
          </div>
        </div>
      </section>

      <EditorialFooter />
    </main>
  );
}
