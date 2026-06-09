import { Brain, Layers, Cpu, ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: visual block with CSS grid and high-end tech cards */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-neutral-900 overflow-hidden relative shadow-2xl border border-neutral-800 flex flex-col justify-between p-8 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-black via-neutral-900 to-emerald-950 opacity-90 mix-blend-color-dodge transition-all group-hover:scale-105 duration-1000" />
              <div className="hero-grid absolute inset-0 opacity-20" aria-hidden="true" />
              
              {/* Card visual elements */}
              <div className="relative z-10">
                <span className="px-3 py-1 bg-theme-green/10 text-theme-green text-[10px] font-title font-bold tracking-widest uppercase rounded">
                  Zigiwigi Systems
                </span>
                <h4 className="text-3xl font-title font-bold text-white mt-4 tracking-tight leading-snug">
                  Orchestrating<br />Multi-Agency Stack<br />With Proprietary <span className="text-theme-green">AI Tools</span>
                </h4>
              </div>

              {/* Dynamic abstract vector visualization */}
              <div className="relative z-10 my-4 h-36 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-theme-green/10 border-2 border-theme-green/30 absolute animate-ping duration-[3000ms]" />
                <div className="w-16 h-16 rounded-full bg-theme-green/20 border border-theme-green/40 absolute animate-pulse" />
                <div className="w-10 h-10 rounded-full bg-theme-green/40 text-black flex items-center justify-center font-bold font-title absolute shadow-lg">
                  ZW
                </div>
                {/* Simulated connection nodes */}
                <span className="absolute w-1.5 h-1.5 rounded-full bg-white top-4 left-1/4 animate-bounce" />
                <span className="absolute w-1.5 h-1.5 rounded-full bg-theme-green bottom-2 right-1/4 animate-bounce [animation-delay:0.5s]" />
                <span className="absolute w-2 h-2 rounded-full bg-theme-green top-1/2 left-2/3 animate-bounce [animation-delay:1s]" />
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-400 font-title uppercase tracking-wider block">
                    FOUNDED GALAXY
                  </span>
                  <span className="text-white font-title text-sm font-semibold">Ahmedabad Hub</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-neutral-400 font-title uppercase tracking-wider block">
                    TOTAL REACH
                  </span>
                  <span className="text-theme-green font-title text-sm font-bold">28+ Local Brands</span>
                </div>
              </div>
            </div>

            {/* Float Metric Card */}
            <div className="absolute top-[45%] -translate-y-1/2 -left-6 md:-left-10 bg-brand-black border border-neutral-800 text-white p-5 rounded-2xl text-center min-w-[150px] shadow-2xl block z-20">
              <div className="flex items-baseline justify-center gap-1">
                <span className="font-title font-extrabold text-3xl text-white">₹47</span>
                <span className="font-title font-bold text-lg text-theme-green">Cr+</span>
              </div>
              <span className="block font-body text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">
                Sales Delivered
              </span>
            </div>

            {/* Float Badge Pill */}
            <div className="absolute -top-4 -right-4 bg-theme-green text-brand-black font-title font-bold text-xs px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg block">
              <span className="w-2 h-2 bg-brand-black rounded-full animate-ping" />
              AI-Powered Agency
            </div>
          </div>

          {/* Right: story content */}
          <div className="text-left">
            <span className="sec-subtitle line-shape">About Zigiwigi</span>
            <h2 className="text-3xl md:text-5xl font-title font-bold text-brand-black mt-4 leading-tight">
              Not Just an Agency.<br />An AI Growth System.
            </h2>
            
            <p className="text-brand-text font-body text-sm md:text-base mt-6 leading-relaxed">
              Most traditional agencies run down a checklist of generic services and call it a month. Zigiwigi operates as a synchronized, cross-functional multi-agency stack—Performance, Creative Writing, Brand Architecture, Lead Automation, and Citation Authority—all accelerated by dynamic AI tools we build ourselves.
            </p>
            <p className="text-brand-text font-body text-sm md:text-base mt-4 leading-relaxed">
              When you work with Zigiwigi, you unlock an elite, tech-fueled operational system that audits, acts, drafts, and compounds organic and paid returns month after month.
            </p>

            {/* Checklist Playbook features matching Section 6 exactly */}
            <div className="space-y-3 mt-8">
              <div className="flex items-start gap-4 p-4 border border-neutral-100 rounded-xl hover:border-theme-green transition-colors duration-200">
                <div className="w-10 h-10 bg-[#22c55e]/10 rounded-lg flex items-center justify-center text-theme-green flex-shrink-0">
                  <Brain className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-title font-semibold text-base text-brand-black">
                    AI-First Execution
                  </h4>
                  <p className="text-brand-text font-body text-xs mt-1 leading-relaxed">
                    Every marketing campaign, creative copy, and design asset is accelerated by state-of-the-art models for record-breaking ROAS.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-neutral-100 rounded-xl hover:border-theme-green transition-colors duration-200">
                <div className="w-10 h-10 bg-[#22c55e]/10 rounded-lg flex items-center justify-center text-theme-green flex-shrink-0">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-title font-semibold text-base text-brand-black">
                    Multi-Agency Stack
                  </h4>
                  <p className="text-brand-text font-body text-xs mt-1 leading-relaxed">
                    Nine specialist marketing practices running in lockstep - eliminating disjointed campaigns and maximizing coordination.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-neutral-100 rounded-xl hover:border-theme-green transition-colors duration-200">
                <div className="w-10 h-10 bg-[#22c55e]/10 rounded-lg flex items-center justify-center text-theme-green flex-shrink-0">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-title font-semibold text-base text-brand-black">
                    Proprietary Tech Tools
                  </h4>
                  <p className="text-brand-text font-body text-xs mt-1 leading-relaxed">
                    We built Easy Review QR & FlowMatrix Pro - cutting-edge software we deploy natively for our active agency partners.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a href="#free-audit-tool" className="vs-btn group">
                <span>Free Growth Audit</span>
                <ArrowRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
