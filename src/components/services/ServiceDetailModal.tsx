"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, MessageSquare, Check } from "lucide-react";
import { Service } from "@/data/services";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
}

export default function ServiceDetailModal({
  service,
  onClose,
}: ServiceDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (service) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const handleBooking = () => {
    trackEvent("whatsapp_click", { location: "service_modal", service: service.name });
    trackEvent("service_booking_click", { location: "service_modal", service: service.name });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E2B20]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#F3EDE2] border border-[#D8CEBE] rounded-[4px] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl text-[#2B211B]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-[#5C5149] hover:text-[#2B211B] hover:bg-[#EAE2D3] rounded-[4px] transition-colors focus-visible:ring-2 focus-visible:ring-[#B4532F]"
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="pr-10 mb-6">
          <div className="flex items-center space-x-2 text-xs text-[#B4532F] font-medium uppercase tracking-wider mb-1">
            <span>{service.category}</span>
            {service.hindiName && (
              <>
                <span>·</span>
                <span className="font-hindi normal-case">{service.hindiName}</span>
              </>
            )}
          </div>
          <h3
            id="service-modal-title"
            className="font-serif text-2xl sm:text-3xl text-[#2B211B] font-normal"
          >
            {service.name}
          </h3>
        </div>

        {/* Optional Image */}
        {service.image && (
          <div className="relative aspect-[16/9] w-full rounded-[2px] overflow-hidden border border-[#D8CEBE] mb-6 bg-[#EAE2D3]">
            <Image
              src={service.image}
              alt={service.name}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        )}

        {/* Treatment Description */}
        <div className="space-y-4 text-sm text-[#5C5149] leading-relaxed mb-6">
          <p>{service.detailedDescription}</p>
        </div>

        {/* Focus areas and oils */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-[#E2D7C7] text-xs text-[#2B211B] mb-6">
          <div>
            <span className="font-semibold block mb-1 text-[#2B211B]">Focus Areas</span>
            <ul className="space-y-1 text-[#5C5149]">
              {service.focusAreas.map((area, i) => (
                <li key={i} className="flex items-center space-x-1.5">
                  <Check size={13} className="text-[#B4532F]" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="font-semibold block mb-1 text-[#2B211B]">Oil Used</span>
            <p className="text-[#5C5149] leading-normal">{service.oilUsed}</p>
            <div className="mt-2 text-[#7E7369]">
              Clean private room with attached hot water shower provided.
            </div>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="text-xs text-[#7E7369]">
            Open 24 hours · Walk in or message on WhatsApp
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 text-xs text-[#5C5149] hover:text-[#2B211B]"
            >
              Back
            </button>
            <a
              href={getWhatsAppBookingUrl(service.name)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBooking}
              className="btn-primary text-xs py-2.5 px-5"
            >
              <MessageSquare size={14} className="mr-1.5" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
