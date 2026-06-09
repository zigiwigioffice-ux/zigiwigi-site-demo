import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { Service } from '../types';
import { 
  Target, 
  Instagram, 
  Brain, 
  MapPin, 
  Palette, 
  PenTool, 
  Users, 
  Cpu, 
  MessageSquare, 
  Check, 
  X, 
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';

const IconMap: { [key: string]: any } = {
  Target: Target,
  Instagram: Instagram,
  Brain: Brain,
  MapPin: MapPin,
  Palette: Palette,
  PenTool: PenTool,
  Users: Users,
  Cpu: Cpu,
  MessageSquareText: MessageSquare,
};

export default function ServicesGrid() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="py-24 bg-white relative" id="services">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header content from specifications */}
        <div className="text-center mb-16">
          <span className="sec-subtitle line-shape">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-title font-bold text-brand-black mt-4 tracking-tight">
            One Brand. Nine Specialist Teams.
          </h2>
          <p className="text-brand-text max-w-xl mx-auto mt-4 font-body text-sm md:text-base">
            We don't do everything half-heartedly. Each service runs as a dedicated practice with its own specialists, rigorous testing protocols, and custom playbooks.
          </p>
        </div>

        {/* 3 columns services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services_catalog_grid">
          {SERVICES_DATA.map((svc) => {
            const IconComponent = IconMap[svc.icon] || Target;
            return (
              <motion.div
                key={svc.id}
                layoutId={`card-container-${svc.id}`}
                onClick={() => setSelectedService(svc)}
                id={`service_card_${svc.id}`}
                className="block p-8 bg-white border border-neutral-100 rounded-2xl text-left transition-all duration-300 hover:border-theme-green hover:shadow-md cursor-pointer group"
                whileHover={{ y: -6 }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-brand-smoke rounded-xl flex items-center justify-center text-brand-black transition-colors group-hover:bg-[#22c55e]/10 group-hover:text-theme-green">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-neutral-400 transform transition-all group-hover:translate-x-1.5 group-hover:-translate-y-0.5 group-hover:text-theme-green" />
                </div>

                <h3 className="font-title font-bold text-lg text-brand-black mb-2 flex items-center gap-2">
                  {svc.title}
                </h3>
                <p className="text-brand-text font-body text-xs md:text-sm line-clamp-3 mb-5 leading-relaxed">
                  {svc.description}
                </p>

                <div className="inline-block px-3 py-1 bg-brand-smoke text-brand-text group-hover:bg-theme-green-light group-hover:text-theme-green-text font-body text-[10px] font-semibold uppercase tracking-wider rounded">
                  {svc.tag}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Full Modal view for dynamic playbooks */}
        <AnimatePresence>
          {selectedService && (
            <>
              {/* Dark Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="fixed inset-0 bg-brand-black/70 backdrop-blur-sm z-[1000] cursor-crosshair"
              />

              {/* Service Modal Card */}
              <div id="service_playbook_modal_wrapper" className="fixed inset-0 z-[1001] flex items-center justify-center p-4 overflow-y-auto">
                <motion.div
                  layoutId={`card-container-${selectedService.id}`}
                  className="bg-white rounded-3xl p-6 md:p-10 w-full max-w-2xl border border-neutral-100 shadow-2xl relative block"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 350 }}
                >
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedService(null)}
                    id="close_playbook_modal_btn"
                    className="absolute top-6 right-6 p-2 rounded-full bg-brand-smoke text-brand-black hover:bg-brand-black hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-theme-green/10 text-theme-green rounded-2xl flex items-center justify-center">
                      {React.createElement(IconMap[selectedService.icon] || Target, { className: "h-7 w-7" })}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-theme-green">{selectedService.tag} Playbook</span>
                      <h4 className="text-2xl font-title font-bold text-brand-black mt-1">
                        {selectedService.title} Details
                      </h4>
                    </div>
                  </div>

                  {/* Impact Metric Banner */}
                  <div className="bg-theme-green/10 border border-theme-green/20 rounded-xl p-4 mb-6 flex items-center gap-3">
                    <TrendingUp className="text-theme-green h-5 w-5 flex-shrink-0" />
                    <span className="text-sm font-title font-bold text-theme-green-text">
                      Impact Metric: {selectedService.metrics}
                    </span>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-brand-black font-title">
                        Core Method
                      </span>
                      <p className="text-brand-text font-body text-sm mt-2 leading-relaxed">
                        {selectedService.longDescription}
                      </p>
                    </div>

                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-brand-black font-title flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-theme-green" /> Custom Deployment Steps
                      </span>
                      <ul className="grid grid-cols-1 gap-3 mt-3">
                        {selectedService.playbook.map((play, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-brand-text font-body text-xs md:text-sm">
                            <span className="rounded-full bg-theme-green-light text-theme-green-text p-1 mt-0.5 inline-flex items-center justify-center">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="leading-relaxed">{play}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-6 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-brand-text font-body">
                      Gujarat Area · Expert Performance Delivery
                    </div>
                    <a
                      href={`https://wa.me/919265695552?text=Hi%21+I+want+to+inquire+about+your+%22${encodeURIComponent(selectedService.title)}%22+Service.`}
                      target="_blank"
                      rel="noreferrer"
                      className="vs-btn h-11 py-2 text-xs uppercase"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
