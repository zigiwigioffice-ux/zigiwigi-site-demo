import { Linkedin, Instagram, Youtube } from 'lucide-react';
import { FOUNDERS_DATA } from '../data';

export default function Founders() {
  return (
    <section className="py-24 bg-white relative" id="founders">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="sec-subtitle line-shape">Founders</span>
          <h2 className="text-4xl md:text-5xl font-title font-bold text-brand-black mt-4 tracking-tight">
            People Who Build, Not Just Talk.
          </h2>
          <p className="text-brand-text max-w-lg mx-auto mt-4 font-body text-sm md:text-base">
            Continuous real-world deployment over theory. We personally oversee core media configurations and automation funnels for every agency partner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12" id="founders_profile_grid">
          {FOUNDERS_DATA.map((founder) => {
            const initials = founder.name === "Dhrumit Fadadu" ? "DF" : "GF";
            const isDhrumit = founder.name === "Dhrumit Fadadu";

            return (
              <div 
                key={founder.name}
                id={`founder_card_${initials.toLowerCase()}`}
                className="bg-white border border-neutral-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-theme-green transition-all duration-300 flex flex-col group justify-between"
              >
                {/* Visual Avatar block with Initials and Hover Info */}
                <div className="relative aspect-[4/3] bg-neutral-900 overflow-hidden flex items-center justify-center relative select-none">
                  {/* Backdrop glowing grid gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-black to-neutral-900 opacity-90" />
                  
                  {isDhrumit ? (
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/40 via-transparent to-brand-black opacity-60 mix-blend-color-dodge" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-tr from-neutral-800/40 via-transparent to-brand-black opacity-60 mix-blend-color-dodge" />
                  )}

                  <div className="text-6xl md:text-7xl font-title font-extrabold text-neutral-800 tracking-tighter transition-transform group-hover:scale-105 duration-500 absolute select-none">
                    {initials}
                  </div>

                  <div className="absolute top-6 left-6 bg-brand-white/10 backdrop-blur-md px-3.5 py-1 text-[10px] font-title font-bold text-white rounded-full tracking-widest uppercase">
                    Core Builder
                  </div>

                  {/* Social Buttons Overlay on bottom right */}
                  <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
                    {founder.socials.linkedin && (
                      <a 
                        href={founder.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="w-9 h-9 bg-white border border-neutral-200 text-brand-black hover:bg-theme-green hover:border-theme-green rounded-full flex items-center justify-center transition-all cursor-pointer"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {isDhrumit && founder.socials.instagram && (
                      <a 
                        href={founder.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                        className="w-9 h-9 bg-white border border-neutral-200 text-brand-black hover:bg-theme-green hover:border-theme-green rounded-full flex items-center justify-center transition-all cursor-pointer"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                    )}
                    {isDhrumit && founder.socials.youtube && (
                      <a 
                        href={founder.socials.youtube}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="YouTube"
                        className="w-9 h-9 bg-white border border-neutral-200 text-brand-black hover:bg-theme-green hover:border-theme-green rounded-full flex items-center justify-center transition-all cursor-pointer"
                      >
                        <Youtube className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Details text area */}
                <div className="p-8 text-left flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-title uppercase tracking-widest font-bold text-theme-green block mb-1">
                      {founder.role}
                    </span>
                    <h3 className="font-title font-bold text-2xl text-brand-black mb-3">
                      {founder.name}
                    </h3>
                    <p className="text-brand-text font-body text-xs md:text-sm leading-relaxed mb-6">
                      {founder.bio}
                    </p>
                  </div>

                  {/* Skill Badges tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-100">
                    {founder.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 bg-brand-smoke border border-neutral-100 rounded-full font-body text-[11px] text-brand-text font-semibold hover:border-theme-green transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
