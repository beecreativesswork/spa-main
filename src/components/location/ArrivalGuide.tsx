"use client";

import { MapPin, Clock, Phone, MessageSquare, ExternalLink, Navigation, Compass } from "lucide-react";
import { GOOGLE_MAPS_URL, GOOGLE_MAPS_SEARCH_URL, GOOGLE_MAPS_EMBED_URL } from "@/lib/maps";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export default function ArrivalGuide() {
  const handleDirections = () => {
    trackEvent("directions_click", { location: "arrival_guide" });
  };

  const handlePhone = () => {
    trackEvent("phone_call_click", { location: "arrival_guide" });
  };

  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", { location: "arrival_guide" });
    trackEvent("service_booking_click", { location: "arrival_guide" });
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-36 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[#243527]">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#D6A02B] font-medium uppercase tracking-widest mb-2 font-sans">
              <MapPin size={13} className="text-[#D6A02B]" />
              <span>Arrival &amp; Location</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#FAF7F2] tracking-tight">
              Visiting Our Center
            </h2>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#A6B9A8] mt-4 md:mt-0 font-sans">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse" />
            <span className="text-[#FAF7F2] font-medium">Open 24 Hours · Walk-ins Welcome</span>
          </div>
        </div>

        {/* Asymmetrical Layout: Left Architectural Plaque + Right Responsive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Big Official Address & Guidance */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* The Big Address Plaque */}
            <div className="bg-[#17251A] border border-[#2B3F2E] p-6 sm:p-8 rounded-[4px] shadow-2xl mb-8 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-2">
                  Punawale Sanctuary Location
                </span>
                <div className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF7F2] mb-3">
                  {SITE_CONFIG.name}
                </div>
                <div className="space-y-1 text-sm sm:text-base text-[#D8CEBE] font-light leading-relaxed font-sans">
                  <div className="font-medium text-[#FAF7F2]">
                    2nd Floor, C-Wing, 18 Longitude Building
                  </div>
                  <div>Above Darshan Plywood, Gaikwad Nagar Road</div>
                  <div>Punawale, Pimpri-Chinchwad</div>
                  <div className="text-[#A6B9A8]">Maharashtra 411033, India</div>
                </div>
              </div>

              {/* Specific Directions & Landmarks */}
              <div className="pt-6 border-t border-[#243527] space-y-3.5 text-xs text-[#A6B9A8] leading-relaxed font-sans">
                <div className="flex items-start space-x-2.5">
                  <Compass size={15} className="text-[#D6A02B] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#FAF7F2]">Prominent Landmark:</strong> Above Darshan Plywood along Gaikwad Nagar Road. Enter the C-Wing lobby and take the lift or staircase directly to the 2nd floor.
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <Clock size={15} className="text-[#D6A02B] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#FAF7F2]">Round-the-Clock Arrival:</strong> We are open 24/7. Call our front desk at <a href={SITE_CONFIG.phoneTel} className="text-[#FAF7F2] underline underline-offset-2">{SITE_CONFIG.phoneFormatted}</a> anytime.
                  </div>
                </div>

                <div className="flex items-start space-x-2.5">
                  <MapPin size={15} className="text-[#B4532F] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#FAF7F2]">Premises Parking:</strong> Dedicated ground parking space available right outside the 18 Longitude building.
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Visiting CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDirections}
                className="btn-primary text-xs py-3 justify-center flex-1 shadow-lg"
              >
                <Navigation size={14} className="mr-2" />
                <span>Get Driving Directions</span>
              </a>

              <a
                href={SITE_CONFIG.phoneTel}
                onClick={handlePhone}
                className="btn-secondary-dark text-xs py-3 justify-center px-4"
              >
                <Phone size={14} className="mr-2 text-[#D6A02B]" />
                <span>Call Center</span>
              </a>

              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsApp}
                className="btn-secondary-dark text-xs py-3 justify-center px-4"
                title="Message on WhatsApp"
              >
                <MessageSquare size={15} className="text-[#B4532F]" />
              </a>
            </div>
          </div>

          {/* Right Column: Responsive Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col w-full">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#162518] border border-[#2F4432] rounded-[4px] overflow-hidden shadow-2xl">
              <iframe
                title="Vedic Wellness Center Location Map at 18 Longitude Punawale"
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-[0.8] contrast-[1.05]"
              />
            </div>

            <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#A6B9A8] font-sans gap-2">
              <div className="flex items-center space-x-1.5">
                <MapPin size={13} className="text-[#B4532F]" />
                <span>C-Wing, 18 Longitude, Gaikwad Nagar Rd, Punawale</span>
              </div>
              <a
                href={GOOGLE_MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDirections}
                className="inline-flex items-center text-[#D6A02B] hover:underline font-medium"
              >
                <span>Open in Google Maps App</span>
                <ExternalLink size={12} className="ml-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
