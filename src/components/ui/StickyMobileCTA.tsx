"use client";

import { MessageSquare, Phone } from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/site";

export default function StickyMobileCTA() {
  const handleBooking = () => {
    trackEvent("whatsapp_click", { location: "sticky_mobile" });
    trackEvent("service_booking_click", { location: "sticky_mobile" });
  };

  const handlePhone = () => {
    trackEvent("phone_call_click", { location: "sticky_mobile" });
  };

  return (
    <aside aria-label="Quick contact" className="fixed bottom-0 left-0 right-0 z-40 lg:hidden p-3 bg-[#0D170E]/95 backdrop-blur-md border-t border-[#243527] shadow-2xl">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        {/* Direct Phone Call */}
        <a
          href={SITE_CONFIG.phoneTel}
          onClick={handlePhone}
          className="flex-1 flex items-center justify-center space-x-2 py-3 px-3 bg-[#1B2B1E] hover:bg-[#263C2B] border border-[#2F4432] text-[#FAF7F2] text-xs font-medium rounded-[3px] transition-colors"
          title="Call Vedic Wellness Center"
        >
          <Phone size={13} className="text-[#D6A02B]" />
          <span>Call 24/7</span>
        </a>

        {/* Instant WhatsApp Booking */}
        <a
          href={getWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleBooking}
          className="flex-[2] flex items-center justify-center space-x-2 py-3 px-4 bg-[#B4532F] hover:bg-[#983E1D] text-[#FAF7F2] text-xs font-medium rounded-[3px] transition-colors shadow-md"
        >
          <MessageSquare size={14} />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
