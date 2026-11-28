"use client";

import Image from "next/image";
import { Sparkles, ShowerHead, Droplet } from "lucide-react";

export default function ArchitecturalGallery() {
  return (
    <section
      id="sanctuary"
      className="py-24 md:py-36 bg-[#FAF7F2] text-[#221B17] border-b border-[#E8DEC8] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[#E8DEC8]">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#B4532F] font-medium uppercase tracking-widest mb-2 font-sans">
              <Sparkles size={13} className="text-[#B4532F]" />
              <span>The Sanctuary at 18 Longitude</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#221B17] tracking-tight">
              A Glimpse of the Space
            </h2>
          </div>
          <p className="text-sm text-[#594E46] max-w-sm mt-4 md:mt-0 font-light leading-relaxed font-sans">
            Contemporary photography of our private sanctuary suites, ensuite rainfall showers, and botanical elixirs on the 2nd floor of 18 Longitude in Punawale.
          </p>
        </div>

        {/* Asymmetrical Editorial Composition */}
        <div className="space-y-8">
          {/* Row 1: Massive Panoramic Feature */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-[4px] border border-[#D8CEBE] bg-[#EAE2D3] group shadow-sm">
            <Image
              src="/images/modern/spa-suite-deluxe.webp"
              alt="Private luxury treatment suite with warm lighting at Vedic Wellness Center Punawale"
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex items-baseline justify-between text-[#FAF7F2]">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-1">
                  Private Sanctuary Suite
                </span>
                <h3 className="font-serif text-xl sm:text-3xl font-normal">
                  Private treatment suite with attached ensuite rainfall shower
                </h3>
              </div>
              <span className="text-xs font-sans text-[#D8CEBE] hidden sm:inline">
                PUNAWALE · 18 LONGITUDE
              </span>
            </div>
          </div>

          {/* Row 2: Asymmetric Split (Portrait 5-col + Landscape 7-col) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Portrait Crop (4:5) */}
            <div className="lg:col-span-5 relative aspect-[4/5] overflow-hidden rounded-[4px] border border-[#D8CEBE] bg-[#EAE2D3] group shadow-sm flex flex-col justify-end p-6">
              <Image
                src="/images/modern/botanical-oils.webp"
                alt="Cold-pressed botanical massage oils and elixirs"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/90 via-[#0A130C]/20 to-transparent pointer-events-none" />
              <div className="relative z-10 text-[#FAF7F2]">
                <Droplet size={22} className="text-[#D6A02B] mb-2" />
                <h4 className="font-serif text-xl sm:text-2xl font-normal mb-1">
                  Pure Botanical Elixirs
                </h4>
                <p className="text-xs text-[#D8CEBE] leading-relaxed font-sans font-light">
                  Cold-pressed sesame, almond, and essential essences warmed fresh before each session.
                </p>
              </div>
            </div>

            {/* Right: Landscape Crop (16:11) */}
            <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-[4px] border border-[#D8CEBE] bg-[#EAE2D3] group shadow-sm flex flex-col justify-end p-6 sm:p-8">
              <Image
                src="/images/modern/spa-shower.webp"
                alt="Ensuite hot rain shower in private treatment suite"
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/90 via-[#0A130C]/20 to-transparent pointer-events-none" />
              <div className="relative z-10 text-[#FAF7F2]">
                <ShowerHead size={22} className="text-[#D6A02B] mb-2" />
                <span className="text-xs uppercase tracking-widest text-[#D6A02B] font-sans font-medium block mb-1">
                  Ensuite Amenities
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-normal mb-1">
                  Private Attached Rainfall Showers
                </h4>
                <p className="text-xs text-[#D8CEBE] leading-relaxed max-w-lg font-sans font-light">
                  Every suite includes an attached clean bathroom with hot water, organic botanical body wash, and plush fresh towels.
                </p>
              </div>
            </div>
          </div>

          {/* Row 3: Secondary Dual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#D8CEBE] bg-[#EAE2D3] group shadow-sm flex flex-col justify-end p-6">
              <Image
                src="/images/modern/spa-lounge.jpg"
                alt="Serene reception lounge at Vedic Wellness Center"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/90 via-[#0A130C]/20 to-transparent pointer-events-none" />
              <div className="relative z-10 text-[#FAF7F2]">
                <h4 className="font-serif text-xl font-normal mb-1">
                  Tranquil Reception Lounge
                </h4>
                <p className="text-xs text-[#D8CEBE] font-sans font-light">
                  24-hour reception desk on the 2nd floor of C-Wing, 18 Longitude.
                </p>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-[#D8CEBE] bg-[#EAE2D3] group shadow-sm flex flex-col justify-end p-6">
              <Image
                src="/images/modern/wellness-details.jpg"
                alt="Sanitized spa linens and natural textures"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A130C]/90 via-[#0A130C]/20 to-transparent pointer-events-none" />
              <div className="relative z-10 text-[#FAF7F2]">
                <h4 className="font-serif text-xl font-normal mb-1">
                  Sanitized Linens &amp; Attire
                </h4>
                <p className="text-xs text-[#D8CEBE] font-sans font-light">
                  Fresh, crisp linens and disposable spa attire provided for each guest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
