"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageSquare, Phone, ArrowDown, Clock, MapPin, Star, ShieldCheck, Sparkles } from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/site";

export default function Hero() {
  const handleWhatsApp = () => {
    trackEvent("whatsapp_click", { location: "hero_primary" });
    trackEvent("service_booking_click", { location: "hero_primary" });
  };

  const handlePhone = () => {
    trackEvent("phone_call_click", { location: "hero_phone" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-end pt-32 pb-16 md:pb-24 overflow-hidden bg-[#0A130C] text-[#FAF7F2]"
    >
      {/* Background Modern Luxury Spa Photography with Cinematic Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/modern/hero-spa-suite.webp"
          alt="Modern luxury boutique spa treatment suite at Vedic Wellness Center Punawale"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 filter brightness-[0.62] contrast-[1.08]"
        />
        {/* Layered Botanical Gradients for Modern Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C] via-[#0E1A10]/70 to-[#0A130C]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A130C]/90 via-[#0A130C]/40 to-transparent" />
      </div>

      {/* Main Architectural Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        {/* Top Status & Verification Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-2.5 text-xs text-[#D8CEBE] mb-6"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#1A2A1D]/85 backdrop-blur-md border border-[#2B3E2F] rounded-full text-[#FAF7F2]">
            <Sparkles size={12} className="text-[#D6A02B]" />
            <span className="font-medium tracking-wide">Contemporary Luxury Spa</span>
          </div>

          <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#253929]/80 text-[#D6A02B] rounded-full border border-[#2B3E2F] font-sans">
            <Clock size={12} />
            <span className="font-semibold">Open 24 Hours</span>
          </span>

          <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#FAF7F2]/10 backdrop-blur-xs text-[#FAF7F2] rounded-full border border-[#FAF7F2]/15 hidden sm:inline-flex">
            <Star size={12} className="fill-[#D6A02B] text-[#D6A02B]" />
            <span className="font-medium">5.0 on Google Maps · 12 Reviews</span>
          </span>
        </motion.div>

        {/* Elegant Editorial Headline - Balanced & Contemporary */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl mb-8 md:mb-12"
        >
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-normal text-[#FAF7F2] leading-[1.12] tracking-tight">
            A contemporary sanctuary of rest &amp; restorative bodywork.
          </h1>
          <p className="text-base sm:text-xl text-[#D8CEBE] font-light mt-5 leading-relaxed max-w-2xl font-sans">
            Experience world-class Swedish relaxation, deep tissue therapies, and curated Indian wellness rituals in private suites with ensuite rain showers.
          </p>
        </motion.div>

        {/* Asymmetrical Lower Ledger: Quick Signals + Modern Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pt-8 border-t border-[#243527]/80 items-end"
        >
          {/* Left Column: Modern Amenities Strip */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#A6B9A8]">
              <div className="flex items-start space-x-2.5">
                <ShieldCheck size={16} className="text-[#D6A02B] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#FAF7F2] block font-sans">Ensuite Rain Showers</strong>
                  <span className="text-[11px] text-[#A6B9A8]">Attached to every suite</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Sparkles size={16} className="text-[#D6A02B] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#FAF7F2] block font-sans">Pure Botanical Oils</strong>
                  <span className="text-[11px] text-[#A6B9A8]">Organic &amp; cold-pressed</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <MapPin size={16} className="text-[#B4532F] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#FAF7F2] block font-sans">18 Longitude, Punawale</strong>
                  <span className="text-[11px] text-[#A6B9A8]">2nd Floor, C-Wing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-Touch Modern Booking Bar */}
          <div className="lg:col-span-5 bg-[#142316]/95 backdrop-blur-md p-6 sm:p-7 rounded-[6px] border border-[#2B3E2F] shadow-2xl">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#243527] text-xs">
              <div className="flex items-center space-x-2 text-[#FAF7F2]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse" />
                <span className="font-medium font-sans">Reception Open 24/7</span>
              </div>
              <span className="text-[#D6A02B] font-mono text-[11px] font-semibold tracking-wider">
                WALK-INS WELCOME
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#D8CEBE] mb-5 leading-normal font-sans">
              Reserve your private suite on WhatsApp in seconds, or call our 24-hour reception directly.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsApp}
                className="btn-primary text-xs py-3 justify-center flex-1 font-semibold rounded-[4px]"
              >
                <MessageSquare size={14} className="mr-2" />
                <span>Book Appointment</span>
              </a>

              <a
                href={SITE_CONFIG.phoneTel}
                onClick={handlePhone}
                className="btn-secondary-dark text-xs py-3 justify-center rounded-[4px] font-semibold"
              >
                <Phone size={13} className="mr-2 text-[#D6A02B]" />
                <span>Call {SITE_CONFIG.phoneFormatted}</span>
              </a>
            </div>

            <div className="mt-4 pt-3 border-t border-[#243527]/70 flex items-center justify-between text-[11px] text-[#A6B9A8]">
              <Link
                href="#treatments"
                className="hover:text-[#FAF7F2] transition-colors inline-flex items-center"
              >
                <span>View Treatment Menu</span>
                <ArrowDown size={12} className="ml-1 text-[#D6A02B]" />
              </Link>
              <Link
                href="#contact"
                className="hover:text-[#FAF7F2] transition-colors inline-flex items-center"
              >
                <span>Map &amp; Directions</span>
                <MapPin size={12} className="ml-1 text-[#B4532F]" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
