"use client";

import { Star, ExternalLink, ShieldCheck } from "lucide-react";
import { REVIEWS_DATA, GOOGLE_RATING_DATA } from "@/data/reviews";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

export default function EditorialReviews() {
  return (
    <section className="py-24 md:py-36 bg-[#FAF7F2] text-[#221B17] border-b border-[#E8DEC8]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header with verified Google Rating link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[#E8DEC8]">
          <div>
            <div className="flex items-center space-x-2 text-xs text-[#B4532F] font-medium uppercase tracking-widest mb-2 font-sans">
              <ShieldCheck size={13} className="text-[#B4532F]" />
              <span>Verified Guest Experiences</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#221B17] tracking-tight">
              Honest Feedback
            </h2>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-3 text-xs text-[#594E46] font-sans">
            <div className="flex text-[#D6A02B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-[#D6A02B]" />
              ))}
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#221B17] hover:text-[#B4532F] transition-colors inline-flex items-center border-b border-[#221B17]/40 pb-0.5"
            >
              <span>{GOOGLE_RATING_DATA.score} rating on Google Maps (12 reviews)</span>
              <ExternalLink size={11} className="ml-1.5 text-[#85786E]" />
            </a>
          </div>
        </div>

        {/* Asymmetrical Editorial Grid of Real Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {REVIEWS_DATA.map((review, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-[#E2D7C7] p-8 sm:p-10 rounded-[4px] flex flex-col justify-between shadow-xs hover:border-[#B4532F] transition-colors"
            >
              <div className="mb-6">
                <span className="text-3xl font-serif text-[#B4532F] leading-none block mb-3 select-none">
                  “
                </span>
                <blockquote className="font-serif text-lg sm:text-xl text-[#221B17] leading-relaxed font-light">
                  {review.quote}
                </blockquote>
              </div>

              <div className="flex items-baseline justify-between pt-6 border-t border-[#EAE2D3] text-xs font-sans">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-[#221B17]">{review.author}</span>
                  <span className="text-[#85786E]">·</span>
                  <span className="text-[#85786E]">{review.date}</span>
                </div>
                <span className="text-[#B4532F] text-[11px] font-sans font-medium">
                  {review.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-xs text-[#85786E] font-sans">
          Sourced directly from our verified public business profile for Vedic Wellness Center, Punawale.
        </div>
      </div>
    </section>
  );
}
