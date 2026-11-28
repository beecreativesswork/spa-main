"use client";

import Image from "next/image";
import { Sparkles, ShieldCheck, Droplet, Clock, ShowerHead } from "lucide-react";

export default function AtmosphericExperience() {
  const journey = [
    {
      step: "01",
      title: "Consultation & Pressure Calibration",
      subtitle: "2nd Floor, 18 Longitude",
      narrative:
        "Upon arrival, our reception listens to your physical requirements—neck stiffness from office screen time, lower spine tightness, or travel fatigue. Pressure is dialed to your comfort before entering the suite.",
    },
    {
      step: "02",
      title: "Botanical Elixir Warming",
      subtitle: "Pure Organic Essential Oils",
      narrative:
        "Cold-pressed sesame, golden jojoba, and therapeutic aromatic extracts are warmed gently. Your private sanctuary suite is set to your preferred ambient temperature and lighting.",
    },
    {
      step: "03",
      title: "Continuous Therapeutic Bodywork",
      subtitle: "60 or 90 Minutes",
      narrative:
        "Continuous rhythmic glides, deep thumb pressure, or gentle circulatory strokes. The therapist focuses strictly on easing knots and physical tension in uninterrupted silence.",
    },
    {
      step: "04",
      title: "Private Ensuite Rainfall Shower",
      subtitle: "Attached Private Bathroom",
      narrative:
        "Every suite includes an attached ensuite bathroom with a hot rainfall shower, organic botanicals, and plush fresh towels, leaving you refreshed for work, travel, or restful sleep.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 md:py-36 bg-[#0D170E] text-[#FAF7F2] border-b border-[#243527] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-12 mb-16 border-b border-[#243527]">
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-2 text-xs text-[#D6A02B] font-medium uppercase tracking-widest mb-3 font-sans">
              <Sparkles size={13} className="text-[#D6A02B]" />
              <span>The Guest Experience</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#FAF7F2] tracking-tight leading-[1.12]">
              A continuous sequence of calm &amp; physical renewal.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#D8CEBE] font-light leading-relaxed font-sans">
              From the moment you step off the C-Wing elevator into our 2nd-floor reception, every step is choreographed to eliminate urban noise, soothe tired joints, and restore mental clarity.
            </p>
          </div>
        </div>

        {/* Asymmetrical Photographic Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          {/* Left Column: Big Featured Atmospheric Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-[#2F4432] bg-[#162518] shadow-2xl">
              <Image
                src="/images/modern/massage-experience.webp"
                alt="Therapeutic relaxation massage at Vedic Wellness Center Punawale"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-[#FAF7F2]">
                <div className="flex items-center space-x-2">
                  <ShowerHead size={18} className="text-[#D6A02B]" />
                  <span className="font-sans">Ensuite Rain Shower in Every Suite</span>
                </div>
                <span className="font-sans text-[#D6A02B] font-medium">18 Longitude</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4-Step Narrative Journey */}
          <div className="lg:col-span-6 flex flex-col space-y-4">
            {journey.map((item) => (
              <div
                key={item.step}
                className="bg-[#142217] border border-[#243527] p-6 rounded-[4px] hover:border-[#38543C] transition-colors"
              >
                <div className="flex items-baseline justify-between mb-2">
                  <div className="flex items-baseline space-x-3">
                    <span className="text-xs font-mono text-[#D6A02B]">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#FAF7F2] font-normal">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-xs text-[#8BA48D] hidden sm:inline font-sans">
                    {item.subtitle}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D8CEBE] font-light leading-relaxed font-sans">
                  {item.narrative}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-[#243527] text-xs text-[#D8CEBE] font-sans">
          <div className="flex items-center space-x-2.5">
            <ShowerHead size={16} className="text-[#D6A02B] flex-shrink-0" />
            <span>Ensuite Hot Rain Showers</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <Droplet size={16} className="text-[#D6A02B] flex-shrink-0" />
            <span>Pure Botanical Elixirs</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <ShieldCheck size={16} className="text-[#D6A02B] flex-shrink-0" />
            <span>100% Sanitized Linens</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <Clock size={16} className="text-[#D6A02B] flex-shrink-0" />
            <span>Open 24 Hours Daily</span>
          </div>
        </div>
      </div>
    </section>
  );
}
