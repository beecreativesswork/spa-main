"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquare } from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export const FAQS = [
  {
    question: "Do I need to book in advance, or can I just walk in?",
    answer:
      "Walk-ins are welcome anytime day or night. If you message us 15 to 20 minutes before on WhatsApp, we will make sure a room and therapist are prepared before you reach.",
  },
  {
    question: "Are you really open 24 hours, even at 3 a.m.?",
    answer:
      "Yes, we operate 24 hours every day. If you arrive late at night or early morning, call +91 96231 15557 or ring the bell at C-Wing 2nd floor, and our staff will receive you.",
  },
  {
    question: "What oils do you use for massages?",
    answer:
      "We use pure warm sesame oil and herbal botanical blends warmed in traditional brass vessels. Let your therapist know if you have skin sensitivities or prefer light almond oil.",
  },
  {
    question: "What should I wear, and is there a shower available?",
    answer:
      "Wear whatever is comfortable. Disposable spa wear is provided for oil treatments, and every room has an attached private washroom with a hot water shower and fresh towels.",
  },
  {
    question: "Where do I park when I arrive at 18 Longitude?",
    answer:
      "Premises parking and roadside parking are readily available directly in front of the 18 Longitude building along Gaikwad Nagar Road.",
  },
  {
    question: "How long does a session take?",
    answer:
      "Standard sessions run for 60 or 90 minutes. We also offer focused 30-to-45-minute neck, head, or foot sessions if you are short on time.",
  },
];

export default function FAQSection() {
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

  return (
    <section id="faq" className="py-20 md:py-32 bg-[#F3EDE2] border-b border-[#E2D7C7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center space-x-2 text-xs text-[#B4532F] font-medium uppercase tracking-wider mb-2">
            <span className="font-hindi text-base normal-case">सामान्य प्रश्न</span>
            <span>·</span>
            <span>Front Desk FAQ</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2B211B] tracking-tight mb-3">
            Common questions before you visit.
          </h2>
          <p className="text-sm text-[#5C5149]">
            Short, honest answers about visiting our Punawale center.
          </p>
        </div>

        {/* Plain Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-[#FAF7F2] border border-[#E2D7C7] rounded-[2px]"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B4532F]"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg sm:text-xl text-[#2B211B] font-medium">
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
                      <div className="px-5 sm:px-6 pb-5 text-sm text-[#5C5149] leading-relaxed border-t border-[#E2D7C7] pt-3.5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Prompt */}
        <div className="mt-10 p-5 bg-[#FAF7F2] border border-[#E2D7C7] rounded-[2px] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5C5149]">
          <div>
            Have another question or checking room availability right now?
          </div>
          <a
            href={getWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "faq_footer" })}
            className="text-[#B4532F] hover:underline font-medium inline-flex items-center"
          >
            <MessageSquare size={13} className="mr-1.5" />
            <span>Message front desk on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
