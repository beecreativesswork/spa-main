import Link from "next/link";
import { Phone, MapPin, MessageSquare, Clock, ArrowUpRight, Sparkles } from "lucide-react";
import { GOOGLE_MAPS_URL } from "@/lib/maps";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site";
import { SERVICES_DATA } from "@/data/services";

export default function EditorialFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08100A] text-[#FAF7F2] pt-20 pb-28 lg:pb-16 border-t border-[#1B2B1E]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Architectural Brand Declaration */}
        <div className="pb-14 mb-16 border-b border-[#1A281D] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#142217] border border-[#2B3F2E] flex items-center justify-center text-[#D6A02B]">
                <Sparkles size={16} />
              </div>
              <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium">
                Punawale Sanctuary · 18 Longitude
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] tracking-tight">
              {SITE_CONFIG.name}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-[#A6B9A8] font-sans">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#142217] border border-[#243527] rounded-[3px] text-[#FAF7F2]">
              <Clock size={13} className="text-[#D6A02B]" />
              <span>Open 24 Hours Every Day</span>
            </span>
            <span className="hidden sm:inline">·</span>
            <span>2nd Floor, C-Wing, 18 Longitude, Punawale</span>
          </div>
        </div>

        {/* 4 Multi-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#1A281D]">
          {/* Column 1: The Sanctuary (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium">
              The Sanctuary
            </span>
            <p className="text-xs sm:text-sm text-[#D8CEBE] font-light leading-relaxed font-sans">
              A contemporary luxury spa and wellness sanctuary in Punawale, Pimpri-Chinchwad. Warm organic botanical elixirs, private sanitized suites with ensuite rainfall showers, and tailored therapeutic bodywork.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs text-[#FAF7F2] font-sans">
              <Phone size={14} className="text-[#D6A02B] flex-shrink-0" />
              <a
                href={SITE_CONFIG.phoneTel}
                className="hover:text-[#D6A02B] transition-colors font-medium text-sm"
              >
                {SITE_CONFIG.phoneFormatted}
              </a>
              <span className="text-[#85786E]">·</span>
              <span className="text-[#A6B9A8]">24h Reception</span>
            </div>
          </div>

          {/* Column 2: Therapies Index (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-3 font-sans">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium">
              Curated Therapies
            </span>
            <div className="flex flex-col space-y-2 text-xs text-[#D8CEBE]">
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.id}
                  href="/services"
                  className="hover:text-[#FAF7F2] transition-colors flex items-center justify-between group"
                >
                  <span>{service.name}</span>
                  <ArrowUpRight
                    size={11}
                    className="opacity-0 group-hover:opacity-100 text-[#D6A02B] transition-opacity"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Navigation & Center (2 cols) */}
          <div className="lg:col-span-2 flex flex-col space-y-3 font-sans">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium">
              Navigation
            </span>
            <div className="flex flex-col space-y-2 text-xs text-[#D8CEBE]">
              <Link href="/" className="hover:text-[#FAF7F2] transition-colors">
                Home
              </Link>
              <Link href="/services" className="hover:text-[#FAF7F2] transition-colors">
                Treatments &amp; Rates
              </Link>
              <Link href="/about" className="hover:text-[#FAF7F2] transition-colors">
                The Philosophy
              </Link>
              <Link href="/experience" className="hover:text-[#FAF7F2] transition-colors">
                The Experience
              </Link>
              <Link href="/contact" className="hover:text-[#FAF7F2] transition-colors">
                Visit &amp; Contact
              </Link>
              <Link href="/privacy" className="hover:text-[#FAF7F2] transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Column 4: Location Coordinates & Immediate Reservation (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-4 font-sans">
            <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium">
              Visit Anytime
            </span>
            <div className="text-xs text-[#D8CEBE] space-y-1 leading-relaxed">
              <div className="font-medium text-[#FAF7F2] flex items-center space-x-1.5">
                <MapPin size={13} className="text-[#B4532F] flex-shrink-0" />
                <span>2nd Floor, C-Wing, 18 Longitude</span>
              </div>
              <div className="pl-4">Above Darshan Plywood, Gaikwad Nagar Rd</div>
              <div className="pl-4">Punawale, Pimpri-Chinchwad 411033</div>
            </div>

            <div className="pt-2 flex flex-col space-y-2">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2.5 px-4 justify-center"
              >
                <MessageSquare size={14} className="mr-2" />
                <span>Book on WhatsApp</span>
              </a>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-dark text-xs py-2 px-4 justify-center"
              >
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7B927D] font-sans gap-4">
          <div>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved. Open 24/7 in Punawale.
          </div>
          <div className="flex items-center space-x-6 text-[#A6B9A8]">
            <Link href="/privacy" className="hover:text-[#FAF7F2] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF7F2] transition-colors"
            >
              5.0 Google Rating (12 Reviews)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
