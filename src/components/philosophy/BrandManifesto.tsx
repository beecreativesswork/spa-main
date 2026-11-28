"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Droplet, Clock } from "lucide-react";

export default function BrandManifesto() {
  const pillars = [
    {
      icon: Droplet,
      title: "Pure Botanical Elixirs",
      description:
        "Cold-pressed sesame, golden jojoba, and therapeutic botanical extracts warmed gently before each session to replenish the skin and soothe deep muscle tissue.",
    },
    {
      icon: ShieldCheck,
      title: "Private Ensuite Suites",
      description:
        "Individual private sanctuary suites featuring quiet ambient illumination, fresh sanitized linens, and attached private rainfall showers for your complete discretion.",
    },
    {
      icon: Sparkles,
      title: "Bespoke Pressure Calibration",
      description:
        "Every session begins with a personalized consultation to calibrate pressure—from gentle rhythmic relaxation to firm, targeted deep-tissue release.",
    },
    {
      icon: Clock,
      title: "Round-the-Clock Hospitality",
      description:
        "Open 24 hours a day, 7 days a week. Whether you finish a demanding late shift in Hinjewadi or seek unhurried weekend recovery, our front desk welcomes you.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-36 bg-[#FAF7F2] text-[#221B17] border-b border-[#E8DEC8] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Top Eyebrow */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-14 border-b border-[#E8DEC8] gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B4532F]" />
            <span className="text-xs uppercase tracking-widest text-[#B4532F] font-semibold">
              The Philosophy · Punawale
            </span>
          </div>
          <div className="text-xs text-[#85786E] font-sans tracking-wide">
            18 LONGITUDE · PIMPRI-CHINCHWAD, PUNE
          </div>
        </div>

        {/* Oversized Editorial Heading */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#85786E] block mb-3 font-sans">
            Contemporary Luxury · Indian Heritage
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[3.8rem] font-normal text-[#221B17] leading-[1.14] tracking-tight">
            Where contemporary relaxation meets timeless Indian wellness.
          </h2>
        </div>

        {/* Asymmetrical Layout: Left Narrative & Pillars + Right Luxury Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative & Pillars */}
          <div className="lg:col-span-7 flex flex-col space-y-12">
            <div className="space-y-5 text-base sm:text-lg text-[#594E46] font-light leading-relaxed font-sans">
              <p>
                In a fast-paced urban corridor between Hinjewadi IT Park and Expressway travel, Vedic Wellness Center offers an unhurried, discreet sanctuary designed for deep physical recovery.
              </p>
              <p>
                We blend the precision of contemporary spa hospitality with the time-tested restorative principles of Indian wellness. No confusing memberships, no rush—just immaculate private suites, authentic botanical oils, and skilled therapists dedicated to easing postural stiffness and mental fatigue.
              </p>
            </div>

            {/* Pillars Ledger */}
            <div className="border-t border-[#E8DEC8] pt-10">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#221B17] mb-8 font-normal">
                Our Standards of Care
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {pillars.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex flex-col space-y-3">
                      <div className="w-10 h-10 rounded-full bg-[#F3EDE2] border border-[#E2D7C7] flex items-center justify-center text-[#B4532F]">
                        <Icon size={18} />
                      </div>
                      <h4 className="font-serif text-xl font-medium text-[#221B17]">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#594E46] leading-relaxed font-sans font-light">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Link to Dedicated About Story */}
            <div className="pt-2 flex items-center space-x-6">
              <Link
                href="/about"
                className="text-sm font-medium text-[#B4532F] hover:text-[#983E1D] inline-flex items-center group transition-colors"
              >
                <span>Read our full Punawale center story</span>
                <ArrowRight size={15} className="ml-2 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Architectural Photography & Highlight Card */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] border border-[#D8CEBE] bg-[#EAE2D3] shadow-lg">
              <Image
                src="/images/modern/spa-suite-deluxe.webp"
                alt="Luxury contemporary spa treatment suite at Vedic Wellness Center Punawale"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>

            {/* Curated Caption Box */}
            <div className="bg-[#FFFFFF] p-6 sm:p-7 border border-[#E2D7C7] rounded-[4px] space-y-2 shadow-xs">
              <div className="flex items-center justify-between text-xs text-[#85786E]">
                <span className="font-semibold text-[#B4532F] uppercase tracking-wider">
                  Deluxe Sanctuary Suite
                </span>
                <span>Private 2nd Floor</span>
              </div>
              <p className="text-xs sm:text-sm text-[#594E46] leading-relaxed font-sans">
                Each suite is sound-dampened, temperature-controlled, and appointed with fresh linens and an ensuite rainfall shower for total privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
