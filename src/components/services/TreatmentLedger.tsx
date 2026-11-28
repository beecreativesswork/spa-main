"use client";

import { MessageSquare, Info, ArrowUpRight } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export default function TreatmentLedger() {
  const handleBooking = (serviceName: string) => {
    trackEvent("whatsapp_click", { location: "treatment_ledger", service: serviceName });
    trackEvent("service_booking_click", { location: "treatment_ledger", service: serviceName });
  };

  return (
    <section className="py-24 md:py-36 bg-[#FAF7F2] text-[#221B17] border-b border-[#E8DEC8]">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B4532F] block mb-3 font-sans">
            Curated Therapies · Open 24h
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#221B17] tracking-tight mb-4">
            Treatment Menu
          </h2>
          <p className="text-xs sm:text-sm text-[#594E46] leading-relaxed font-sans">
            Every session includes a private sanitized suite, warm botanical elixirs, and an attached ensuite rainfall shower.
          </p>
        </div>

        {/* The Editorial Treatment Ledger */}
        <div className="bg-[#FFFFFF] border border-[#E2D7C7] p-6 sm:p-10 md:p-12 rounded-[4px] shadow-sm">
          <div className="space-y-8 divide-y divide-[#EAE2D3]">
            {SERVICES_DATA.map((service, idx) => {
              const displayNum = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={service.id}
                  className={`group flex flex-col ${idx !== 0 ? "pt-8" : ""}`}
                >
                  {/* Header row with dotted leader */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                    <div className="flex items-baseline flex-1 min-w-0">
                      <span className="text-xs font-mono text-[#85786E] mr-3">
                        {displayNum}.
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#221B17] group-hover:text-[#B4532F] transition-colors font-medium">
                        {service.name}
                      </h3>
                      <span className="hidden sm:block menu-leader" aria-hidden="true" />
                    </div>

                    {/* Category */}
                    <div className="flex items-center text-xs font-medium uppercase tracking-wider text-[#B4532F] flex-shrink-0 font-sans">
                      <span>{service.category}</span>
                    </div>
                  </div>

                  {/* Plain description */}
                  <p className="text-xs sm:text-sm text-[#594E46] mt-2 max-w-2xl leading-relaxed font-sans font-light">
                    {service.shortDescription}
                  </p>

                  {/* Sub-actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-sans">
                    <a
                      href={getWhatsAppBookingUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleBooking(service.name)}
                      className="inline-flex items-center font-medium text-[#B4532F] hover:text-[#983E1D] transition-colors"
                    >
                      <MessageSquare size={13} className="mr-1.5 text-[#B4532F]" />
                      <span>Book on WhatsApp</span>
                      <ArrowUpRight size={12} className="ml-0.5" />
                    </a>

                    <span className="text-[#85786E] text-[11px]">
                      Pressure: {service.pressure} · Includes ensuite rainfall shower
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ledger Bottom Guarantee */}
          <div className="mt-12 pt-6 border-t border-[#E8DEC8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#594E46] font-sans">
            <div className="flex items-center space-x-2.5">
              <Info size={16} className="text-[#B4532F] flex-shrink-0" />
              <span>
                Need custom therapy or express tension relief? Our front desk can arrange tailored sessions 24/7.
              </span>
            </div>
            <div className="flex items-center space-x-3 flex-shrink-0">
              <a
                href={SITE_CONFIG.phoneTel}
                className="font-medium text-[#221B17] hover:text-[#B4532F] transition-colors"
              >
                Call {SITE_CONFIG.phoneFormatted}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
