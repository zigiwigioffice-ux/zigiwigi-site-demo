import React from 'react';

const verticals = [
  "Solar Energy",
  "Agriculture",
  "Healthcare",
  "Real Estate",
  "E-Commerce",
  "B2B Brands",
  "Retail",
  "Finance",
  "Education"
];

export default function TickerStrip() {
  // Duplicate list to guarantee seamless infinite loop
  const duplicatedList = [...verticals, ...verticals, ...verticals];

  return (
    <div className="bg-brand-smoke border-y border-neutral-200/50 py-5 overflow-hidden select-none" id="industries-marquee-strip">
      <div className="w-full flex">
        <div 
          className="flex whitespace-nowrap items-center animate-[marqueeScroll_35s_linear_infinite] hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing"
          style={{ gap: '2rem' }}
        >
          {duplicatedList.map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="font-body text-xs md:text-sm font-semibold uppercase tracking-widest text-brand-text px-2">
                {item}
              </span>
              <span className="w-2 h-2 rounded-full bg-theme-green inline-block flex-shrink-0" />
            </React.Fragment>
          ))}
        </div>
      </div>
      
      {/* Dynamic Keyframe Injection to guarantee marqueeScroll behaves correctly in pure CSS */}
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.3333%, 0, 0); }
        }
      `}</style>
    </div>
  );
}
