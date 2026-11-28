"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Check, Sparkles, Clock } from "lucide-react";
import { SERVICES_DATA, Service } from "@/data/services";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import ServiceDetailModal from "./ServiceDetailModal";

export default function TreatmentExhibition() {
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);
  const [modalService, setModalService] = useState<Service | null>(null);

  const activeService =
    SERVICES_DATA.find((s) => s.id === activeId) || SERVICES_DATA[0];

  const handleBook = (serviceName: string) => {
    trackEvent("whatsapp_click", { location: "treatment_exhibition", service: serviceName });
    trackEvent("service_booking_click", { location: "treatment_exhibition", service: serviceName });
  };

  return (
    <section
      id="treatments"
      className="py-24 md:py-36 bg-[#101A12] text-[#FAF7F2] border-b border-[#243527] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-14 border-b border-[#243527]">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#D6A02B] font-medium uppercase tracking-widest mb-2 font-sans">
              <Sparkles size={13} className="text-[#D6A02B]" />
              <span>Signature Therapies</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#FAF7F2] tracking-tight">
              Curated Bodywork &amp; Rituals
            </h2>
          </div>
          <p className="text-sm text-[#A6B9A8] max-w-md mt-4 md:mt-0 font-light leading-relaxed font-sans">
            Explore our specialized treatments. Each session takes place in a private, climate-controlled suite featuring an ensuite rainfall shower and pure organic botanical elixirs.
          </p>
        </div>

        {/* Interactive Split-Screen Exhibition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Interactive Treatment Selector */}
          <div className="lg:col-span-5 flex flex-col space-y-2.5">
            {SERVICES_DATA.map((service, index) => {
              const isActive = service.id === activeId;
              const displayNum = String(index + 1).padStart(2, "0");
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`text-left p-5 rounded-[4px] transition-all duration-300 border flex flex-col justify-between group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B4532F] ${
                    isActive
                      ? "bg-[#1B2B1E] border-[#3E5C42] shadow-xl"
                      : "bg-[#142217]/70 border-transparent hover:bg-[#1B2B1E]/60 hover:border-[#243527]"
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-1.5">
                    <div className="flex items-baseline space-x-3">
                      <span
                        className={`text-xs font-mono transition-colors ${
                          isActive ? "text-[#D6A02B]" : "text-[#7B927D]"
                        }`}
                      >
                        {displayNum}
                      </span>
                      <span
                        className={`font-serif text-xl sm:text-2xl transition-colors ${
                          isActive
                            ? "text-[#FAF7F2] font-medium"
                            : "text-[#D8CEBE] group-hover:text-[#FAF7F2]"
                        }`}
                      >
                        {service.name}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-sans uppercase tracking-wider transition-colors ${
                        isActive ? "text-[#D6A02B]" : "text-[#7B927D]"
                      }`}
                    >
                      {service.category}
                    </span>
                  </div>

                  <p
                    className={`text-xs leading-relaxed line-clamp-2 font-sans transition-colors ${
                      isActive ? "text-[#D8CEBE]" : "text-[#859E87]"
                    }`}
                  >
                    {service.shortDescription}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Featured Photographic Panel */}
          <div className="lg:col-span-7 bg-[#17251A] border border-[#2B3F2E] p-6 sm:p-10 rounded-[4px] relative shadow-2xl flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="space-y-6"
              >
                {/* Large Featured Modern Spa Photograph */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[#243527] bg-[#0A130C]">
                  <Image
                    src={activeService.image}
                    alt={activeService.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#FAF7F2]">
                    <span className="bg-[#101A12]/90 backdrop-blur-xs px-3 py-1 rounded-[2px] border border-[#2B3F2E] font-sans">
                      {activeService.category}
                    </span>
                    <span className="bg-[#101A12]/90 backdrop-blur-xs px-3 py-1 rounded-[2px] border border-[#2B3F2E] text-[#D6A02B] font-sans">
                      Pressure: {activeService.pressure}
                    </span>
                  </div>
                </div>

                {/* Treatment Name & Narrative */}
                <div>
                  <div className="mb-3">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F2] font-normal">
                      {activeService.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#D8CEBE] font-light leading-relaxed font-sans">
                    {activeService.detailedDescription}
                  </p>
                </div>

                {/* Focus Areas & Botanical Elixirs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-[#243527] text-xs font-sans">
                  <div>
                    <span className="text-[#A6B9A8] uppercase tracking-wider block mb-2 font-medium">
                      Key Focus Areas
                    </span>
                    <ul className="space-y-1.5 text-[#FAF7F2]">
                      {activeService.focusAreas.map((area, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <Check size={13} className="text-[#D6A02B] flex-shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-[#A6B9A8] uppercase tracking-wider block mb-2 font-medium">
                      Botanical Oils Used
                    </span>
                    <p className="text-[#FAF7F2] leading-relaxed">
                      {activeService.oilUsed}
                    </p>
                    <span className="text-[11px] text-[#A6B9A8] mt-2 block flex items-center gap-1.5">
                      <Clock size={11} className="text-[#D6A02B]" />
                      Includes private suite & ensuite rain shower.
                    </span>
                  </div>
                </div>

                {/* Direct Action Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                  <button
                    onClick={() => setModalService(activeService)}
                    className="text-xs text-[#A6B9A8] hover:text-[#FAF7F2] underline underline-offset-4 text-left transition-colors font-sans"
                  >
                    View treatment protocol details
                  </button>

                  <a
                    href={getWhatsAppBookingUrl(activeService.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleBook(activeService.name)}
                    className="btn-primary text-xs py-3 px-6 justify-center shadow-lg"
                  >
                    <MessageSquare size={14} className="mr-2" />
                    <span>Book {activeService.name}</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modal Detail Overlay */}
      <ServiceDetailModal
        service={modalService}
        onClose={() => setModalService(null)}
      />
    </section>
  );
}
