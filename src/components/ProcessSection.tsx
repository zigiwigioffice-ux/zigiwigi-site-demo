import { Search, Map, Settings, TrendingUp } from 'lucide-react';
import { PROCESS_DATA } from '../data';

const IconMap: { [key: string]: any } = {
  Search: Search,
  Map: Map,
  Cogs: Settings,
  TrendingUp: TrendingUp,
};

export default function ProcessSection() {
  return (
    <section className="py-24 bg-brand-smoke relative overflow-hidden" id="process">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="sec-subtitle line-shape">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-title font-bold text-brand-black mt-4 tracking-tight">
            The FlowMatrix Pro System
          </h2>
          <p className="text-brand-text max-w-xl mx-auto mt-4 font-body text-sm md:text-base">
            No guess-work. No arbitrary campaigns. We deploy an optimized, multi-phase operational standard designed to lock down waste and compound results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12" id="process_steps_grid">
          {PROCESS_DATA.map((item, idx) => {
            const IconComponent = IconMap[item.icon] || Search;
            const isLast = idx === PROCESS_DATA.length - 1;

            return (
              <div 
                key={item.step} 
                id={`process_card_${item.step}`}
                className="bg-white border border-neutral-100 rounded-2xl p-8 relative transition-all duration-300 hover:border-theme-green hover:-translate-y-1 text-left group"
              >
                {/* Step number stylized absolute on right top */}
                <div className={`absolute top-6 right-6 font-title font-extrabold text-4xl select-none transition-colors ${
                  isLast ? 'text-theme-green/10 group-hover:text-theme-green/20' : 'text-neutral-100 group-hover:text-neutral-200'
                }`}>
                  {item.step}
                </div>

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-brand-black mb-6 transition-colors ${
                  isLast ? 'bg-[#22c55e]/10 text-theme-green group-hover:bg-theme-green/20' : 'bg-brand-smoke text-brand-black group-hover:bg-[#22c55e]/10 group-hover:text-theme-green'
                }`}>
                  <IconComponent className="h-5 w-5" />
                </div>

                <h3 className="font-title font-bold text-lg text-brand-black mb-3">
                  {item.title}
                </h3>
                
                <p className="text-brand-text font-body text-xs md:text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Simulated connecting line relative helper absolute in desktop */}
                {!isLast && (
                  <div className="hidden lg:block absolute top-[44px] -right-[14px] w-[28px] h-0.5 bg-neutral-200 z-10" />
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
