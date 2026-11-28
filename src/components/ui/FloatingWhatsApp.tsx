"use client";

import { motion } from "framer-motion";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppInquiryUrl } from "@/lib/whatsapp";

/**
 * Official WhatsApp SVG Icon
 * Speech bubble with lower-left notch and angled telephone handset receiver.
 */
function WhatsAppIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.63C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.04 20.16C10.55 20.16 9.09 19.76 7.82 19.01L7.52 18.83L4.41 19.64L5.24 16.61L5.04 16.3C4.22 14.99 3.79 13.47 3.79 11.91C3.79 7.37 7.49 3.66 12.04 3.66C14.24 3.66 16.31 4.52 17.86 6.08C19.42 7.63 20.28 9.7 20.28 11.91C20.28 16.46 16.58 20.16 12.04 20.16ZM16.56 14.39C16.31 14.26 15.09 13.66 14.86 13.58C14.63 13.49 14.47 13.45 14.3 13.7C14.14 13.95 13.66 14.51 13.52 14.68C13.37 14.84 13.23 14.86 12.98 14.74C12.73 14.61 11.93 14.35 10.98 13.5C10.24 12.84 9.74 12.03 9.6 11.78C9.45 11.53 9.58 11.4 9.71 11.27C9.82 11.16 9.96 10.98 10.08 10.84C10.21 10.69 10.25 10.59 10.33 10.42C10.41 10.26 10.37 10.11 10.31 9.99C10.25 9.86 9.76 8.66 9.55 8.17C9.35 7.68 9.15 7.75 9 7.74C8.85 7.73 8.69 7.73 8.52 7.73C8.36 7.73 8.09 7.79 7.86 8.04C7.63 8.29 7 8.88 7 10.09C7 11.3 7.88 12.47 8 12.63C8.13 12.8 9.73 15.26 12.19 16.32C12.77 16.57 13.23 16.73 13.58 16.84C14.17 17.03 14.71 17 15.13 16.94C15.61 16.87 16.6 16.34 16.81 15.76C17.01 15.18 17.01 14.69 16.95 14.59C16.89 14.48 16.73 14.42 16.48 14.29L16.56 14.39Z"
      />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const handleClick = () => {
    trackEvent("whatsapp_click", { location: "floating_button" });
  };

  return (
    <motion.aside
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="floating-whatsapp-container"
      aria-label="WhatsApp quick contact"
    >
      <a
        href={getWhatsAppInquiryUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Chat with Vedic Wellness Center on WhatsApp"
        className="group relative flex items-center focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2] rounded-full"
      >
        {/* Desktop Tooltip on Hover */}
        <span
          role="tooltip"
          aria-hidden="true"
          className="whatsapp-tooltip absolute -top-11 right-0 whitespace-nowrap rounded-md bg-[#0D170E]/95 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-[#FAF7F2] border border-[#243527] shadow-xl hidden lg:flex items-center"
        >
          Chat with us on WhatsApp
          {/* Subtle downward caret arrow pointing towards button */}
          <span className="absolute -bottom-1 right-6 w-2 h-2 bg-[#0D170E] rotate-45 border-r border-b border-[#243527]" />
        </span>

        {/* Optional Desktop Label beside Icon (Hidden on mobile) */}
        <span
          aria-hidden="true"
          className="hidden lg:inline-flex items-center mr-2.5 px-3.5 py-1.5 rounded-full bg-[#0D170E]/90 backdrop-blur-md border border-[#243527] text-[#FAF7F2] text-xs font-medium tracking-wide shadow-md group-hover:bg-[#142217] group-hover:border-[#2F4432] group-hover:shadow-lg transition-all select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] mr-2 inline-block animate-pulse" />
          <span>Need assistance?</span>
        </span>

        {/* WhatsApp Brand Circular Button */}
        <span className="relative flex items-center justify-center w-[56px] h-[56px] lg:w-[60px] lg:h-[60px] rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-[0_4px_18px_rgba(37,211,102,0.38),0_2px_8px_rgba(0,0,0,0.15)] group-hover:shadow-[0_6px_24px_rgba(37,211,102,0.52),0_3px_12px_rgba(0,0,0,0.22)] transition-all duration-300 ease-out group-hover:scale-108 active:scale-95">
          {/* Subtle restrained pulse effect */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-pulse pointer-events-none -z-10"
          />

          {/* Official WhatsApp White Icon */}
          <WhatsAppIcon className="w-7 h-7 lg:w-8 lg:h-8 fill-white text-white drop-shadow-xs" />
        </span>
      </a>
    </motion.aside>
  );
}
