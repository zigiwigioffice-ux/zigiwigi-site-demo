import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Calculator, RefreshCw, MessageSquareCode, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES, BOTTLENECKS } from '../data';

export default function InteractiveAudit() {
  const [businessName, setBusinessName] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0]);
  const [selectedBottleneck, setSelectedBottleneck] = useState(BOTTLENECKS[0].id);
  const [city, setCity] = useState('Ahmedabad');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [generatedResult, setGeneratedResult] = useState<any | null>(null);

  const steps = [
    "Analyzing digital footprint...",
    "Benchmarking competitor ad volume in Gujarat...",
    "Querying regional Google Maps density matrices...",
    "Synthesizing native Hook-Story-Offer scripts...",
    "Compiling 4-step FlowMatrix optimization protocols!"
  ];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      alert("Please enter your Business Name to start the audit.");
      return;
    }

    setIsGenerating(true);
    setGenerationStep(0);
    setGeneratedResult(null);

    // Dynamic steps simulator
    const interval = setInterval(() => {
      setGenerationStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            const bottleneckObj = BOTTLENECKS.find(b => b.id === selectedBottleneck);
            setGeneratedResult({
              business: businessName,
              industry: selectedIndustry,
              problem: bottleneckObj?.label,
              solutionBlueprint: bottleneckObj?.solution,
              city: city,
              generatedAt: new Date().toLocaleDateString(),
              roiTarget: selectedIndustry.includes("Solar") ? "4.5x ROAS" : selectedIndustry.includes("Real Estate") ? "22+ Booked Site Visits/mo" : "10x Value ROI",
              priorityPlay: selectedBottleneck === "no-leads" 
                ? "Deploy CRM Lead automation funnel on Meta Ads targeting local business owners."
                : selectedBottleneck === "low-trust"
                ? "Ship 25 Easy Review QR premium counter plates to active retail points to scale verified GBP reviews."
                : selectedBottleneck === "bad-social"
                ? "Produce 12 high-retention lifestyle short-form video reels with original hooks."
                : "Initiate Conversational API (CAPI) sync with server-side proxy logging to recover drop-offs."
            });
            setIsGenerating(false);
          }, 600);
          return prev;
        }
      });
    }, 450);
  };

  const currentBottleneckText = BOTTLENECKS.find(b => b.id === selectedBottleneck)?.solution;

  return (
    <section className="py-20 bg-brand-smoke relative overflow-hidden" id="free-audit-tool">
      <div className="hero-grid" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="sec-subtitle line-shape">Instant Blueprint</span>
          <h2 className="text-4xl md:text-5xl font-title font-bold text-brand-black tracking-tight mt-3">
            AI Growth Audit Simulator
          </h2>
          <p className="text-brand-text max-w-xl mx-auto mt-4 font-body text-sm md:text-base">
            Configure your industry and key business bottleneck below to instantly generate a customized 4-step marketing roadmap for your enterprise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Input parameters */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-2xl border border-brand-smoke shadow-sm">
            <h3 className="font-title font-bold text-xl text-brand-black mb-6 flex items-center gap-2">
              <Sparkles className="text-theme-green h-5 w-5" /> Config Parameters
            </h3>

            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="block text-xs font-title font-semibold uppercase tracking-wider text-brand-black mb-2">
                  1. Business / Brand Name
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Royal Solar Gujarat"
                  required
                  id="business_name_input"
                  className="w-full px-4 py-3 bg-brand-smoke border border-neutral-200 rounded-lg text-brand-black font-body text-sm focus:outline-none focus:border-theme-green"
                />
              </div>

              <div>
                <label className="block text-xs font-title font-semibold uppercase tracking-wider text-brand-black mb-2">
                  2. Select Industry Vertical
                </label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  id="industry_select"
                  className="w-full px-4 py-3 bg-brand-smoke border border-neutral-200 rounded-lg text-brand-black font-body text-sm focus:outline-none focus:border-theme-green"
                >
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-title font-semibold uppercase tracking-wider text-brand-black mb-2">
                  3. Key Regional Target Market
                </label>
                <div id="city_toggle_group" className="grid grid-cols-3 gap-2">
                  {['Ahmedabad', 'Surat & Rajkot', 'Pan-India'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setCity(t)}
                      className={`py-2 px-1 text-xs font-semibold rounded-md border font-body transition-all ${
                        city === t
                          ? 'bg-brand-black text-white border-brand-black'
                          : 'bg-brand-smoke text-brand-text border-neutral-200 hover:border-brand-black'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-title font-semibold uppercase tracking-wider text-brand-black mb-2">
                  4. Maximum Marketing Bottleneck
                </label>
                <div className="space-y-2" id="bottleneck_radio_group">
                  {BOTTLENECKS.map((b) => (
                    <label
                      key={b.id}
                      className={`flex items-start gap-3 p-3 rounded-lg border font-body text-xs cursor-pointer transition-all ${
                        selectedBottleneck === b.id
                          ? 'border-theme-green bg-[#22c55e]/5'
                          : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="bottleneck"
                        value={b.id}
                        checked={selectedBottleneck === b.id}
                        onChange={() => setSelectedBottleneck(b.id)}
                        className="mt-0.5 accent-theme-green"
                      />
                      <div>
                        <span className="font-semibold text-brand-black block">{b.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                id="generate_audit_btn"
                className="vs-btn w-full justify-center text-sm uppercase tracking-wide font-title font-bold h-12 mt-4"
              >
                <span>
                  {isGenerating ? "Processing diagnostic..." : "Generate AI Growth Audit"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Right panel: Live output stream */}
          <div className="lg:col-span-7">
            <div className="bg-brand-black text-white rounded-2xl p-6 md:p-8 min-h-[460px] flex flex-col justify-between border border-neutral-800 shadow-xl relative overflow-hidden">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 height-3 h-3 bg-red-500 rounded-full inline-block" />
                  <span className="w-3 height-3 h-3 bg-yellow-500 rounded-full inline-block" />
                  <span className="w-3 height-3 h-3 bg-green-500 rounded-full inline-block" />
                  <span className="text-xs font-mono text-neutral-500 ml-2">zigiwigi-engine.sh</span>
                </div>
                <div className="text-xs font-mono text-theme-green flex items-center gap-1.5 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-theme-green inline-block" /> SYSTEM ONLINE
                </div>
              </div>

              <AnimatePresence mode="wait">
                {/* 1. Initial State */}
                {!isGenerating && !generatedResult && (
                  <motion.div
                    key="initial"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center my-auto py-8"
                  >
                    <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-full mb-4">
                      <MessageSquareCode className="text-neutral-400 h-10 w-10 animate-pulse" />
                    </div>
                    <h4 className="font-title font-bold text-lg mb-2 text-white">
                      Diagnostic System Ready
                    </h4>
                    <p className="text-neutral-400 text-sm max-w-sm font-body">
                      Enter your brand details on the left and tap the button to compile Ahmedabad's prime digital marketing strategy.
                    </p>
                  </motion.div>
                )}

                {/* 2. Generation Step Animations */}
                {isGenerating && (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col justify-center my-auto py-10"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <RefreshCw className="text-theme-green h-6 w-6 animate-spin" />
                      <span className="font-mono text-sm text-theme-green font-semibold">SYNTHESIZING...</span>
                    </div>

                    <div className="space-y-3 font-mono text-xs">
                      {steps.map((text, i) => (
                        <div
                          key={i}
                          className={`flex items-center gap-2 transition-all ${
                            i < generationStep 
                              ? 'text-theme-green font-semibold' 
                              : i === generationStep 
                              ? 'text-white font-bold animate-pulse'
                              : 'text-neutral-600'
                          }`}
                        >
                          <span>[{i < generationStep ? "✓" : i === generationStep ? "▶" : " "}]</span>
                          <span>{text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        className="bg-theme-green h-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${(generationStep / (steps.length - 1)) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* 3. Generated Playbook Result */}
                {!isGenerating && generatedResult && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="space-y-5 my-auto"
                    id="audit_generated_result"
                  >
                    <div className="bg-theme-green/10 border border-theme-green/30 p-4 rounded-xl flex items-start gap-4">
                      <CheckCircle2 className="text-theme-green h-8 w-8 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-title font-bold text-white text-base block">
                          Compiled Strategy for {generatedResult.business}
                        </span>
                        <span className="text-neutral-400 text-xs font-body">
                          Target Location: {generatedResult.city} · Target Market: {generatedResult.industry}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 font-mono text-xs text-neutral-300">
                      <div className="bg-neutral-900/60 p-3 rounded-lg border border-neutral-800">
                        <span className="text-neutral-500 block mb-1">AUDIT TIMESTAMP</span>
                        <span className="text-white font-bold">{generatedResult.generatedAt}</span>
                      </div>
                      <div className="bg-neutral-900/60 p-3 rounded-lg border border-neutral-800">
                        <span className="text-neutral-500 block mb-1">ESTIMATED SCALING TARGET</span>
                        <span className="text-theme-green font-bold">{generatedResult.roiTarget}</span>
                      </div>
                    </div>

                    <div className="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800/80 font-body space-y-3">
                      <div>
                        <span className="text-xs font-semibold text-theme-green uppercase tracking-wider block mb-1">
                          Diagnosed Bottleneck Fix
                        </span>
                        <p className="text-white text-sm leading-relaxed">
                          {generatedResult.solutionBlueprint}
                        </p>
                      </div>

                      <div className="border-t border-neutral-800/60 pt-3">
                        <span className="text-xs font-semibold text-theme-green uppercase tracking-wider block mb-1">
                          Zigiwigi Priority Core Play
                        </span>
                        <p className="text-neutral-200 text-sm leading-relaxed font-mono">
                          ⚡ {generatedResult.priorityPlay}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="text-theme-green h-4 w-4" />
                        <span className="text-xs text-neutral-400 font-mono">FlowMatrix Pro Certified Audit</span>
                      </div>

                      <a
                        href={`https://wa.me/919265695552?text=Hi+Dhrumit%21+I+just+generated+a+digital+strategy+for+my+business+%22${encodeURIComponent(generatedResult.business)}%22+in+the+${encodeURIComponent(generatedResult.industry)}+industry+targeting+${encodeURIComponent(city)}+on+the+Zigiwigi+site.+I+want+a+free+audit+call+to+deploy+this%21`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-theme-green hover:bg-theme-green-dark text-brand-black hover:text-white font-title font-bold text-xs uppercase rounded-md tracking-wider transition-all inline-flex items-center gap-1.5"
                      >
                        Implement Strategy <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Terminal Footer info */}
              <div className="mt-6 pt-4 border-t border-neutral-950/40 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                <span>Ahmedabad Head Office</span>
                <span>ZIGIWIGI DIGITAL MARKETING v1.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
