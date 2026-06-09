import { MessageCircle, Phone, ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="bg-theme-green py-20 relative overflow-hidden" id="cta-banner">
      <div className="hero-grid absolute inset-0 opacity-10" aria-hidden="true" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <span className="sec-subtitle line-shape text-brand-black">Get Started</span>
        
        <h2 className="text-3xl md:text-5xl font-title font-extrabold text-brand-black tracking-tight mt-4 leading-tight">
          Ready to 10X Your Business with AI?
        </h2>
        
        <p className="text-brand-black/70 font-body text-sm md:text-base max-w-xl mx-auto mt-4">
          Request a free digital channels audit. Zero commitment. Custom growth strategies for corporate and local players across Ahmedabad & Gujarat.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href="https://wa.me/919265695552?text=Hi%2C+I+want+a+free+AI+audit"
            target="_blank"
            rel="noreferrer"
            className="vs-btn h-14 px-8 bg-brand-black text-white hover:bg-neutral-800 flex items-center gap-2 shadow-lg"
            id="cta_whatsapp_audit_btn"
          >
            <MessageCircle className="h-5 w-5 fill-white" />
            <span>WhatsApp for Free Audit</span>
          </a>

          <a
            href="tel:+919274385552"
            className="vs-btn2 h-14 px-8 border-brand-black text-brand-black hover:bg-brand-black hover:text-white flex items-center gap-2"
            id="cta_dial_phone_btn"
          >
            <Phone className="h-4 w-4" />
            <span>Call +91 92743 85552</span>
          </a>
        </div>

        <p className="text-[12px] text-brand-black/55 font-title font-medium mt-6 uppercase tracking-wider">
          100% Free · No Commitment · Serving Ahmedabad & Gujarat
        </p>
      </div>
    </section>
  );
}
