"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquare, HelpCircle } from "lucide-react";
import { FAQS } from "./FAQSection";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export default function EditorialFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const handleBooking = () => {
    trackEvent("whatsapp_click", { location: "faq_support" });
  };

  return (
    <section id="faq" className="py-24 md:py-36 bg-[#FAF7F2] text-[#221B17] border-b border-[#E8DEC8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center space-x-2 text-xs text-[#B4532F] font-medium uppercase tracking-widest mb-2 font-sans">
            <HelpCircle size={13} className="text-[#B4532F]" />
            <span>Essential Answers</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#221B17] tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#594E46] leading-relaxed font-sans font-light">
            Direct, practical guidance on arrival, late night sessions, oils used, shower amenities, and what to wear.
          </p>
        </div>

        {/* Clean Accordion */}
        <div className="space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-[#FFFFFF] border border-[#E2D7C7] rounded-[4px] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B4532F]"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg sm:text-xl text-[#221B17] font-medium">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#B4532F] flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm text-[#594E46] font-light leading-relaxed font-sans border-t border-[#EAE2D3] pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout */}
        <div className="mt-12 p-6 bg-[#FFFFFF] border border-[#E2D7C7] rounded-[4px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#594E46] font-sans shadow-xs">
          <div>
            <span className="font-medium text-[#221B17] text-sm block mb-1">
              Have a specific question before visiting?
            </span>
            <span>Our 24-hour reception team can answer treatment questions instantly.</span>
          </div>
          <a
            href={getWhatsAppBookingUrl("General Inquiry")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleBooking}
            className="btn-primary text-xs py-2.5 px-5 flex-shrink-0"
          >
            <MessageSquare size={14} className="mr-2" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
