"use client";

import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#111111] py-4 text-white"
      aria-label="Key Focus Areas"
    >
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-sm font-bold tracking-[0.18em] text-white uppercase sm:text-base">
              {item}
            </span>
            <span className="text-lg text-[#FF4D1C]" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
