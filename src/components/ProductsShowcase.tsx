import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, Bolt, Check, ExternalLink, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { PRODUCTS_DATA } from '../data';

export default function ProductsShowcase() {
  const [activeStep, setActiveStep] = useState(3); // Default scales step 04 active
  const [copiedText, setCopiedText] = useState(false);
  const [selectedReviewTag, setSelectedReviewTag] = useState("Best Solar Service");

  const reviewTags = ["Best Solar Service", "Extremely Professional", "Highly Recommended", "Great Performance"];

  return (
    <section className="py-24 bg-brand-smoke" id="tools">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="sec-subtitle line-shape">Our Products</span>
          <h2 className="text-4xl md:text-5xl font-title font-bold text-brand-black mt-4 tracking-tight">
            Tools We Built. Problems We Solved.
          </h2>
          <p className="text-brand-text max-w-xl mx-auto mt-4 font-body text-sm md:text-base">
            We don't rely only on standard third-party software. We develop proprietary growth platforms to hand our Indian business partners an unfair scaling advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          
          {/* Tool 1: Easy Review QR */}
          <div className="bg-brand-black text-white rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col justify-between border border-neutral-900 group">
            <div className="hero-grid absolute inset-0 opacity-10" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-theme-green/20 text-theme-green rounded-full border border-theme-green/30">
                  Live Product
                </span>
                <QrCode className="h-6 w-6 text-theme-green" />
              </div>

              <h3 className="font-title font-bold text-3xl text-white">
                Easy Review QR
              </h3>
              <p className="text-theme-green/80 font-body font-semibold text-sm mt-2">
                One scan. 5-star review. #1 on Google Maps rankings.
              </p>
              
              <p className="text-neutral-400 font-body text-sm mt-4 leading-relaxed">
                India's simplest Google Business Profile booster. Your walk-in client scans a beautiful custom counter QR sheet, directly accesses a pre-written 5-star prompt screen, and posts the rating in under 30 seconds. No search, no navigation, zero friction.
              </p>

              {/* Interactive preview workspace inside card */}
              <div className="my-6 p-4 bg-neutral-900/60 rounded-xl border border-neutral-800">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-neutral-500 font-mono block mb-2">
                  Live QR Target App Preview
                </span>
                <div className="flex select-none flex-wrap gap-1.5 mb-3">
                  {reviewTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedReviewTag(tag)}
                      className={`px-2.5 py-1 text-[10px] font-mono rounded cursor-pointer transition-all ${
                        selectedReviewTag === tag
                          ? 'bg-theme-green text-black font-extrabold'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      +{tag}
                    </button>
                  ))}
                </div>
                <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-900 text-xs text-neutral-300 font-body leading-relaxed">
                  <div className="flex items-center gap-1 text-[10px] text-yellow-400 font-bold mb-1">
                    <Star className="fill-yellow-400 h-3 w-3" />
                    <Star className="fill-yellow-400 h-3 w-3" />
                    <Star className="fill-yellow-400 h-3 w-3" />
                    <Star className="fill-yellow-400 h-3 w-3" />
                    <Star className="fill-yellow-400 h-3 w-3" />
                    <span className="text-white ml-1">5.0 Rating</span>
                  </div>
                  "We had an outstanding onboarding loop relative to others. <span className="text-theme-green font-semibold">{selectedReviewTag}</span>, absolutely stellar results in Gujarat!"
                </div>
              </div>

              <ul className="space-y-2 mt-6">
                {["AI-triggered prompt helpers to seed SEO buzzwords", "Eliminates intermediate app logins and profile lookups", "Encourages positive reviews before customers exit your venue", "Full weekly scan reporting on central GBP tracking"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-neutral-300 font-body text-xs">
                    <Check className="text-theme-green h-4 w-4" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-900/60 flex items-center justify-between gap-4 flex-wrap relative z-10">
              <span className="text-[11px] font-mono text-neutral-500">
                Now serving +650 retail outlets
              </span>
              <div className="flex items-center gap-4">
                <a 
                  href="https://easyreviewqr.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn-ghost text-xs text-white hover:text-theme-green mt-0.5 inline-flex items-center gap-1"
                >
                  Visit site <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a 
                  href="https://wa.me/919265695552?text=Hi%21+I+saw+Easy+Review+QR+on+your+website+and+want+to+order+the+counter+plate+kits."
                  target="_blank"
                  rel="noreferrer"
                  className="vs-btn text-xs px-5 py-2.5 bg-theme-green font-title font-bold"
                >
                  <span>Order Kits</span>
                </a>
              </div>
            </div>
          </div>

          {/* Tool 2: FlowMatrix Pro */}
          <div className="bg-brand-surface border border-neutral-100 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col justify-between group shadow-sm">
            
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-brand-black text-white rounded-full">
                  Flagship System
                </span>
                <Bolt className="h-6 w-6 text-brand-black" />
              </div>

              <h3 className="font-title font-bold text-3xl text-brand-black">
                FlowMatrix Pro
              </h3>
              <p className="text-brand-text font-body font-semibold text-sm mt-2">
                10X Results. 100% Risk Free. 4-Phase System.
              </p>

              <p className="text-brand-text font-body text-sm mt-4 leading-relaxed">
                Our proprietary digital conversion architecture engineered specifically for regional business models across Gujarat. Rather than fragmenting media buying across agencies, FlowMatrix integrates your funnel natively in a compounding loop.
              </p>

              {/* Interactive timeline diagram matching the prompt specification */}
              <div className="my-8 bg-white p-5 rounded-2xl border border-neutral-200">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-neutral-400 font-mono block mb-4 text-center">
                  The FlowMatrix Execution Loop
                </span>
                <div className="flex items-center justify-between relative" id="flowmatrix_mini_timeline">
                  {/* Timeline progress line */}
                  <div className="absolute top-4 left-4 right-4 h-0.5 bg-neutral-200 z-0" />
                  
                  {/* Step 1 */}
                  <div 
                    onClick={() => setActiveStep(0)} 
                    className="flex flex-col items-center relative z-10 cursor-pointer group/step"
                  >
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-xs transition-all ${
                      activeStep === 0 
                        ? 'bg-brand-black text-white border-brand-black scale-110' 
                        : 'bg-white border-neutral-300 text-neutral-400 group-hover/step:border-brand-black'
                    }`}>
                      01
                    </div>
                    <span className="text-[9px] font-title font-semibold mt-1.5 text-neutral-500">Audit</span>
                  </div>

                  {/* Step 2 */}
                  <div 
                    onClick={() => setActiveStep(1)} 
                    className="flex flex-col items-center relative z-10 cursor-pointer group/step"
                  >
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-xs transition-all ${
                      activeStep === 1 
                        ? 'bg-brand-black text-white border-brand-black scale-110' 
                        : 'bg-white border-neutral-300 text-neutral-400 group-hover/step:border-brand-black'
                    }`}>
                      02
                    </div>
                    <span className="text-[9px] font-title font-semibold mt-1.5 text-neutral-500">Strategy</span>
                  </div>

                  {/* Step 3 */}
                  <div 
                    onClick={() => setActiveStep(2)} 
                    className="flex flex-col items-center relative z-10 cursor-pointer group/step"
                  >
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-xs transition-all ${
                      activeStep === 2 
                        ? 'bg-brand-black text-white border-brand-black scale-110' 
                        : 'bg-white border-neutral-300 text-neutral-400 group-hover/step:border-brand-black'
                    }`}>
                      03
                    </div>
                    <span className="text-[9px] font-title font-semibold mt-1.5 text-neutral-500">Execute</span>
                  </div>

                  {/* Step 4 */}
                  <div 
                    onClick={() => setActiveStep(3)} 
                    className="flex flex-col items-center relative z-10 cursor-pointer group/step"
                  >
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono font-bold text-xs transition-all ${
                      activeStep === 3 
                        ? 'bg-theme-green text-brand-black border-theme-green scale-115 shadow-sm' 
                        : 'bg-white border-neutral-300 text-neutral-400 group-hover/step:border-brand-black'
                    }`}>
                      04
                    </div>
                    <span className="text-[9px] font-title font-semibold mt-1.5 text-neutral-500 font-bold text-brand-black">Scale</span>
                  </div>
                </div>

                {/* Simulated dynamic timeline step feedback */}
                <div className="mt-4 pt-3 border-t border-neutral-100 font-body text-xs text-brand-text min-h-[46px] transition-all">
                  {activeStep === 0 && <span className="block italic">"Phase 1 details all GBP traffic gaps, pixel tracking inconsistencies, and baseline regional CTR profiles."</span>}
                  {activeStep === 1 && <span className="block italic">"Phase 2 deploys bespoke, non-templated copywriting and visual design templates targeting your exact buyer archetype."</span>}
                  {activeStep === 2 && <span className="block italic">"Phase 3 releases active paid campaigns across Meta and Google Search, integrated directly with server optimization."</span>}
                  {activeStep === 3 && <span className="block italic text-brand-black font-semibold">"Phase 4 manages compound database re-engagement loops, automatic drip WhatsApp followups and budget scaling."</span>}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-200 flex items-center justify-between gap-4 flex-wrap">
              <span className="text-[11px] font-mono text-neutral-500 flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-theme-green" /> Strictly capped client slots
              </span>
              <a 
                href="https://wa.me/919265695552?text=Hi%21+I+want+to+apply+for+the+FlowMatrix+Pro+marketing+onboarding+system."
                target="_blank"
                rel="noreferrer"
                id="apply_flowmatrix_btn"
                className="vs-btn2 inline-flex py-2.5 px-6 font-title text-xs bg-brand-black text-white hover:bg-neutral-800"
              >
                <span>Apply System</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
