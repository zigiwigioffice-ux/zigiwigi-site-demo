import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowUp, ChevronUp, Star, Phone, ArrowRight, ShieldAlert } from 'lucide-react';

// Subcomponents
import Navbar from './components/Navbar';
import TickerStrip from './components/TickerStrip';
import AboutSection from './components/AboutSection';
import ProductsShowcase from './components/ProductsShowcase';
import ServicesGrid from './components/ServicesGrid';
import CounterBand from './components/CounterBand';
import ProcessSection from './components/ProcessSection';
import InteractiveAudit from './components/InteractiveAudit';
import Founders from './components/Founders';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import ZigiwigiLogo from './components/ZigiwigiLogo';

// Typewriter cyclic words
const HERO_CYCLIC_WORDS = ['Growth.', 'Revenue.', 'Results.', 'Brands.', 'ROI.'];

const LOADER_STEPS = [
  "Booting Brand Intelligence...",
  "Calibrating FlowMatrix Pro...",
  "Powering Easy Review QR...",
  "Zigiwigi AI Agency Ready..."
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [wordIdx, setWordIdx] = useState(0);
  const [currentWord, setCurrentWord] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [loaderStep, setLoaderStep] = useState(0);

  // Scroll details for back to top
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 1. Loading Preloader timer matching Section 2 (1800ms fadeout)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Update loader step text sequentially
  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoaderStep((prev) => (prev < LOADER_STEPS.length - 1 ? prev + 1 : prev));
    }, 400);
    return () => clearInterval(interval);
  }, [loading]);

  // 2. Pure performance typewriter logic for Section 4 Cyclic word
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const word = HERO_CYCLIC_WORDS[wordIdx];

    if (isDeleting) {
      setTypingSpeed(45);
      timer = setTimeout(() => {
        setCurrentWord((prev) => prev.slice(0, -1));
      }, typingSpeed);
    } else {
      setTypingSpeed(90);
      timer = setTimeout(() => {
        setCurrentWord((prev) => word.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    // Determine state changes
    if (!isDeleting && currentWord === word) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentWord === '') {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % HERO_CYCLIC_WORDS.length);
    }

    return () => clearTimeout(timer);
  }, [currentWord, isDeleting, wordIdx, typingSpeed]);

  // 3. Circular scrolling tracker for Section 15 Back to top
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
      
      if (currentScroll > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Circumference of Circle r=18: 2 * Math.PI * 18 = 113.1
  const dashOffset = 113.1 - (scrollProgress / 100) * 113.1;

  return (
    <div className="min-h-screen bg-white text-neutral-800 antialiased overflow-x-hidden selection:bg-brand-theme-green-light selection:text-brand-theme-green-text flex flex-col font-sans">
      
      {/* SECTION 2 — FULLSCREEN PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            className="fixed inset-0 bg-[#FBFBFA] z-[99999] flex flex-col items-center justify-center pointer-events-none overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            id="preloader"
          >
            {/* Subtle Creative Background Layer */}
            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] max-w-[350px] rounded-full bg-theme-green/5 blur-[80px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] max-w-[350px] rounded-full bg-[#BBF7D0]/30 blur-[80px] pointer-events-none" />
            
            {/* Creative Microgrid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.015)_1px,transparent_1px)] bg-[size:32px_32px] opacity-70 pointer-events-none" />

            {/* Central Card Element */}
            <div className="text-center space-y-8 relative z-10 max-w-sm px-6">
              
              {/* Logo with spring pop-in */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.1 }}
                className="flex justify-center"
              >
                <ZigiwigiLogo theme="light" width={185} height="auto" />
              </motion.div>

              {/* Progress Tracker fill bar */}
              <div className="space-y-4">
                <div className="w-52 h-[3px] bg-neutral-100 rounded-full overflow-hidden mx-auto shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-theme-green to-theme-green-dark rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.6, ease: "easeInOut" }}
                  />
                </div>

                {/* State-based Creative Status Text */}
                <div className="h-4 flex items-center justify-center">
                  <motion.span 
                    key={loaderStep}
                    initial={{ opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="block font-body text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-center animate-pulse"
                  >
                    {LOADER_STEPS[loaderStep]}
                  </motion.span>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Landing layout once loaded */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-grow flex flex-col"
        >
          {/* SECTION 3 — NAVIGATION */}
          <Navbar />

          {/* SECTION 4 — HERO AREA */}
          <main className="flex-grow">
            <section className="relative py-20 md:py-28 bg-white overflow-hidden text-center" id="home">
              
              {/* Clean back grid lines */}
              <div className="hero-grid" aria-hidden="true" />

              <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
                
                {/* Badge Pill */}
                <motion.div 
                  className="inline-flex items-center gap-2.5 px-4 py-2 bg-brand-black text-white hover:text-white/95 rounded-full font-body text-[11px] font-semibold uppercase tracking-wider mb-8 border border-neutral-800/20"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  id="hero_badge_indicator"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-theme-green animate-ping" />
                  India's AI-Powered Growth System
                </motion.div>

                {/* Main Headline */}
                <motion.h1 
                  className="font-title font-extrabold text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-brand-black tracking-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  We Build Brands.<br />
                  We Engineer <span className="text-theme-green inline-block min-w-[140px] text-left relative">
                    {currentWord}
                    <span className="w-[3px] h-[34px] md:h-[50px] bg-theme-green absolute right-[-4px] bottom-[3px] animate-[blink_0.8s_step-end_infinite]" />
                  </span>
                </motion.h1>

                {/* Subtext description */}
                <motion.p 
                  className="mt-6 text-brand-text font-body text-sm md:text-lg max-w-xl leading-relaxed text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Zigiwigi runs 4 specialist agencies + 2 proprietary AI products — all managed in parallel. Over ₹47 Crore in sales delivered across Ahmedabad & Gujarat.
                </motion.p>

                {/* CTAs */}
                <motion.div 
                  className="mt-8 flex flex-wrap items-center justify-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <a 
                    href="https://wa.me/919265695552" 
                    target="_blank" 
                    rel="noreferrer"
                    className="vs-btn h-13 px-8 group shadow-lg"
                    id="hero_whatsapp_audit_call"
                  >
                    <span>Get Free AI Audit</span>
                    <ArrowRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                  </a>

                  <a 
                    href="#tools" 
                    className="vs-btn2 h-13 px-8"
                    id="hero_go_to_tools"
                  >
                    See Our AI Tools
                  </a>
                </motion.div>

                {/* Mini Metric Badges Panel matching exact prompt specs */}
                <motion.div 
                  className="mt-16 bg-white border border-neutral-100 rounded-2xl p-6 md:px-12 md:py-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-y divide-neutral-100 md:divide-y-0 md:divide-x divide-neutral-200/60 max-w-3xl w-full shadow-sm"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  id="hero_statistics_panel"
                >
                  <div className="flex flex-col items-center">
                    <span className="font-title font-extrabold text-2xl md:text-3xl text-brand-black flex items-baseline leading-none">
                      28<span className="text-theme-green text-lg font-bold ml-0.5">+</span>
                    </span>
                    <span className="font-body text-[11px] text-neutral-400 mt-2 uppercase tracking-wider block text-center">
                      Brands Scaled
                    </span>
                  </div>

                  <div className="flex flex-col items-center pt-4 md:pt-0">
                    <span className="font-title font-extrabold text-2xl md:text-3xl text-brand-black flex items-baseline leading-none">
                      ₹47<span className="text-theme-green text-lg font-bold ml-0.5">Cr+</span>
                    </span>
                    <span className="font-body text-[11px] text-neutral-400 mt-2 uppercase tracking-wider block text-center">
                      Sales Delivered
                    </span>
                  </div>

                  <div className="flex flex-col items-center pt-4 md:pt-0">
                    <span className="font-title font-extrabold text-2xl md:text-3xl text-brand-black flex items-baseline leading-none">
                      10<span className="text-theme-green text-lg font-bold ml-0.5">X</span>
                    </span>
                    <span className="font-body text-[11px] text-neutral-400 mt-2 uppercase tracking-wider block text-center">
                      Avg. ROI Value
                    </span>
                  </div>

                  <div className="flex flex-col items-center pt-4 md:pt-0">
                    <span className="font-title font-extrabold text-2xl md:text-3xl text-brand-black flex items-baseline leading-none">
                      2
                    </span>
                    <span className="font-body text-[11px] text-neutral-400 mt-2 uppercase tracking-wider block text-center">
                      AI Tools Built
                    </span>
                  </div>
                </motion.div>

              </div>
            </section>

            {/* SECTION 5 — INFINITE SCROLL TICKER STRIP */}
            <TickerStrip />

            {/* SECTION 6 — ABOUT STORY */}
            <AboutSection />

            {/* SECTION 7 — AI TOOLS GRID */}
            <ProductsShowcase />

            {/* SECTION 8 — SERVICES SELECTION (9 Services) */}
            <ServicesGrid />

            {/* SECTION 9 — ANIMATED NUMERIC SCROLL BAND */}
            <CounterBand />

            {/* SECTION 10 — THE FLOWMATRIX PROCESS STEPS */}
            <ProcessSection />

            {/* SECTION INTERACTIVE — LIVE BLUEPRINT AUDIT SIMULATOR */}
            <InteractiveAudit />

            {/* SECTION 11 — THE FOUNDERS SUMMARY */}
            <Founders />

            {/* SECTION 12 — CTA ACQUISITION */}
            <CTABanner />

          </main>

          {/* SECTION 13 — THE GLOBAL FOOTER SITEMAPS */}
          <Footer />

          {/* SECTION 14 — FLOATING ACTIVE WHATSAPP */}
          <a
            href="https://wa.me/919265695552?text=Hi%2C+I+want+a+free+strategy+call"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            id="whatsapp_floating_badge"
            className="fixed bottom-7 right-7 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white text-3xl shadow-2xl z-[800] transition-transform duration-200 hover:scale-110 hover:bg-[#20ba5a] group"
          >
            <MessageSquare className="h-6 w-6 fill-white text-white" />
            <span className="absolute inset-0 rounded-full bg-[#25D366] wp-ring-effect z-[-1]" />
          </a>

          {/* SECTION 15 — CIRCULAR BACK TO TOP */}
          <button
            onClick={scrollToTop}
            id="backToTopBtn"
            aria-label="Back to top"
            className={`fixed bottom-[96px] right-7 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center border border-neutral-100 z-[750] transition-all duration-300 md:cursor-pointer ${
              showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            {/* SVG Progress Circle wrapper */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="18"
                className="stroke-neutral-100 ring-0 fill-none"
                strokeWidth="2.5"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                className="stroke-theme-green fill-none transition-all duration-75"
                strokeWidth="2.5"
                strokeDasharray="113.1"
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <ChevronUp className="h-5 w-5 text-brand-black" />
          </button>

        </motion.div>
      )}

      {/* Absolute typewriter cursor style helpers */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

    </div>
  );
}
