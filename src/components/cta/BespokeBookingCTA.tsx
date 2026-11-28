"use client";

import { motion } from "framer-motion";
import { MessageSquare, Phone, Navigation, Clock, Sparkles } from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site";
import { GOOGLE_MAPS_URL } from "@/lib/maps";
import { trackEvent } from "@/lib/analytics";

export default function BespokeBookingCTA() {
  const handleBooking = () => {
    trackEvent("whatsapp_click", { location: "final_booking_cta" });
    trackEvent("service_booking_click", { location: "final_booking_cta" });
  };

  const handlePhone = () => {
    trackEvent("phone_call_click", { location: "final_booking_cta" });
  };

  return (
    <section className="py-24 md:py-36 bg-[#0D170E] text-[#FAF7F2] border-b border-[#243527] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Centered Luxury Emblem */}
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-[#17251A] border border-[#2B3F2E] flex items-center justify-center text-[#D6A02B] shadow-lg">
              <Sparkles size={24} />
            </div>
          </div>

          <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-4">
            Open 24 Hours Daily · Walk-in or Reserve
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#FAF7F2] tracking-tight mb-6 leading-tight max-w-3xl mx-auto">
            Whenever your day ends, our sanctuary doors are open.
          </h2>

          <p className="text-base sm:text-lg text-[#D8CEBE] font-light max-w-xl mx-auto mb-10 leading-relaxed font-sans">
            Located on the 2nd floor of 18 Longitude along Gaikwad Nagar Road, Punawale. Walk in anytime or confirm your private suite in seconds via WhatsApp.
          </p>

          {/* Action Trio */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBooking}
              className="btn-primary w-full sm:w-auto text-xs py-3.5 px-7 shadow-xl"
            >
              <MessageSquare size={15} className="mr-2" />
              <span>Book on WhatsApp</span>
            </a>

            <a
              href={SITE_CONFIG.phoneTel}
              onClick={handlePhone}
              className="btn-secondary-dark w-full sm:w-auto text-xs py-3.5 px-6"
            >
              <Phone size={14} className="mr-2 text-[#D6A02B]" />
              <span>Call {SITE_CONFIG.phoneFormatted}</span>
            </a>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark w-full sm:w-auto text-xs py-3.5 px-6"
            >
              <Navigation size={14} className="mr-2" />
              <span>Directions</span>
            </a>
          </div>

          <div className="mt-12 text-xs text-[#A6B9A8] flex items-center justify-center space-x-2 font-sans">
            <Clock size={13} className="text-[#D6A02B]" />
            <span>24/7 reception desk · Attached hot rain showers · Sanitized private suites</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
