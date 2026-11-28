"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageSquare, Clock, MapPin, ArrowRight } from "lucide-react";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";

  // Completely simplified, modern navigation links (NO numbers!)
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Treatments", href: isHome ? "#treatments" : "/services" },
    { name: "About Us", href: isHome ? "#about" : "/about" },
    { name: "Experience", href: isHome ? "#experience" : "/experience" },
    { name: "Contact", href: isHome ? "#contact" : "/contact" },
  ];

  const handleWhatsApp = (location: string) => {
    trackEvent("whatsapp_click", { location });
    trackEvent("service_booking_click", { location });
  };

  const handlePhone = (location: string) => {
    trackEvent("phone_call_click", { location });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#101A12]/95 text-[#FAF7F2] backdrop-blur-md border-b border-[#243527]/80 py-4 shadow-md"
            : "bg-gradient-to-b from-[#0B130D]/80 via-[#0B130D]/30 to-transparent text-[#FAF7F2] py-5 md:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Clean Modern Brand Logo & Name */}
          <Link
            href="/"
            className="group flex items-center space-x-3.5 focus-visible:ring-2 focus-visible:ring-[#B4532F]"
          >
            <div className="relative w-9 h-9 md:w-10 md:h-10 flex-shrink-0 bg-[#FAF7F2]/10 rounded-[4px] p-1 border border-[#FAF7F2]/20 group-hover:border-[#B4532F] transition-colors">
              <Image
                src="/images/vedic-wellness-logo-transparent.png"
                alt="Vedic Wellness Spa logo"
                fill
                sizes="40px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-normal tracking-tight text-[#FAF7F2] group-hover:text-[#D6A02B] transition-colors leading-none">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[11px] font-sans text-[#A6B9A8] tracking-widest uppercase mt-0.5 font-medium">
                Luxury Spa · Punawale
              </span>
            </div>
          </Link>

          {/* Desktop Navigation: Clean, Bold/Medium-Bold Sans-Serif, Proper Spacing, NO Numbers */}
          <nav
            className="hidden lg:flex items-center space-x-9"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium tracking-wide text-[#FAF7F2]/90 hover:text-[#FAF7F2] transition-colors relative py-1 hover:border-b-2 hover:border-[#B4532F]"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Group: Elegant Phone + Prominent Book Appointment CTA */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={SITE_CONFIG.phoneTel}
              onClick={() => handlePhone("header_desktop")}
              className="inline-flex items-center space-x-2 px-3 py-2 text-xs font-semibold text-[#FAF7F2] hover:text-[#D6A02B] transition-colors"
              title="Call Vedic Wellness Spa"
            >
              <Phone size={13} className="text-[#D6A02B]" />
              <span className="hidden xl:inline tracking-wide font-sans">{SITE_CONFIG.phoneFormatted}</span>
              <span className="xl:hidden">Call</span>
            </a>

            <a
              href={getWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsApp("header_desktop")}
              className="btn-primary text-xs py-2.5 px-5 font-semibold tracking-wide rounded-[4px] shadow-sm"
            >
              <MessageSquare size={13} className="mr-1.5" />
              <span>Book Appointment</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#FAF7F2] hover:text-[#D6A02B] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B4532F] rounded-[4px]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Modern Luxury Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#0E1710] text-[#FAF7F2] flex flex-col px-6 pt-24 pb-8 lg:hidden border-b border-[#243527] overflow-y-auto"
          >
            {/* Header info badge */}
            <div className="flex items-center justify-between pb-6 border-b border-[#243527]">
              <div>
                <div className="font-serif text-xl font-medium text-[#FAF7F2]">
                  {SITE_CONFIG.name}
                </div>
                <div className="text-xs text-[#A6B9A8] tracking-wider uppercase font-sans mt-0.5">
                  Contemporary Wellness Sanctuary
                </div>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-[#D6A02B] bg-[#1B2B1E] px-3 py-1.5 rounded-[4px] border border-[#2F4432]">
                <Clock size={13} />
                <span className="font-medium font-sans">Open 24 Hours</span>
              </div>
            </div>

            {/* Nav list - Clean modern typography without numbering */}
            <nav className="flex flex-col space-y-5 my-8" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-2xl font-serif text-[#FAF7F2] hover:text-[#D6A02B] transition-colors border-b border-[#243527]/50 pb-3"
                >
                  <span>{link.name}</span>
                  <ArrowRight size={16} className="text-[#A6B9A8]" />
                </Link>
              ))}
            </nav>

            {/* Mobile Actions */}
            <div className="pt-6 border-t border-[#243527] flex flex-col space-y-3 mt-auto">
              <div className="flex items-center text-xs text-[#A6B9A8] space-x-2">
                <MapPin size={14} className="text-[#B4532F] flex-shrink-0" />
                <span>2nd Floor, C-Wing, 18 Longitude, Punawale</span>
              </div>

              <a
                href={SITE_CONFIG.phoneTel}
                onClick={() => {
                  handlePhone("header_mobile");
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 text-sm font-semibold text-[#FAF7F2] border border-[#FAF7F2]/30 rounded-[4px] hover:bg-[#FAF7F2]/10 transition-colors"
              >
                <Phone size={15} className="text-[#D6A02B]" />
                <span>Call {SITE_CONFIG.phoneFormatted}</span>
              </a>

              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  handleWhatsApp("header_mobile");
                  setMobileMenuOpen(false);
                }}
                className="w-full btn-primary text-sm py-3 justify-center rounded-[4px]"
              >
                <MessageSquare size={15} className="mr-2" />
                <span>Book Appointment</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
