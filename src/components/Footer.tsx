import { Mail, Phone, MapPin, Instagram, Youtube, Linkedin, MessageCircle } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import ZigiwigiLogo from './ZigiwigiLogo';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white" id="main-footer">
      
      {/* Top Footer Section */}
      <div className="py-20 border-b border-neutral-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12" id="footer_sitemaps_grid">
            
            {/* Col 1: Brand Info */}
            <div className="space-y-6 text-left">
              <a href="#" className="flex items-center select-none" id="footer-logo-link">
                <ZigiwigiLogo theme="dark" width={145} height="auto" />
              </a>
              <p className="text-neutral-400 font-body text-xs md:text-sm leading-relaxed">
                India's premiere AI-fueled brand growth and campaign performance partner. Running 4 specialist agencies under a single compounding roof.
              </p>
              
              {/* Social Channels matching specification */}
              <div className="flex items-center gap-2.5">
                <a 
                  href="https://www.instagram.com/zigiwigi_digital/" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-theme-green hover:border-theme-green transition-colors cursor-pointer"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a 
                  href="https://www.youtube.com/@ZigiwigiDigitalMarketing" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-theme-green hover:border-theme-green transition-colors cursor-pointer"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/dhrumitfadadu-socialmediamarketing/" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-theme-green hover:border-theme-green transition-colors cursor-pointer"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a 
                  href="https://wa.me/919265695552" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-theme-green hover:border-theme-green transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Services Sitemap links */}
            <div className="text-left">
              <h4 className="font-title font-bold text-sm uppercase tracking-wider text-white mb-6">
                Services Stack
              </h4>
              <ul className="space-y-3 font-body text-xs md:text-sm text-neutral-400">
                {SERVICES_DATA.slice(0, 6).map((svc) => (
                  <li key={svc.id}>
                    <a href="#services" className="hover:text-theme-green hover:pl-1 transition-all">
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Products / Sitemap */}
            <div className="text-left">
              <h4 className="font-title font-bold text-sm uppercase tracking-wider text-white mb-6">
                Sitemaps
              </h4>
              <ul className="space-y-3 font-body text-xs md:text-sm text-neutral-400">
                <li>
                  <a href="#tools" className="hover:text-theme-green hover:pl-1 transition-all">
                    Easy Review QR
                  </a>
                </li>
                <li>
                  <a href="#tools" className="hover:text-theme-green hover:pl-1 transition-all font-semibold">
                    FlowMatrix Pro
                  </a>
                </li>
                <li>
                  <a href="#free-audit-tool" className="hover:text-theme-green hover:pl-1 transition-all">
                    Free AI Audit Tool
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-theme-green hover:pl-1 transition-all">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#founders" className="hover:text-theme-green hover:pl-1 transition-all">
                    Founders Group
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact metrics */}
            <div className="text-left space-y-4">
              <h4 className="font-title font-bold text-sm uppercase tracking-wider text-white mb-6">
                Contact Hub
              </h4>
              <ul className="space-y-4 text-xs md:text-sm font-body text-neutral-400">
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-theme-green mt-0.5 flex-shrink-0" />
                  <a href="mailto:contact@zigiwigi.com" className="hover:text-theme-green transition-colors">
                    contact@zigiwigi.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-theme-green mt-0.5 flex-shrink-0" />
                  <div>
                    <a href="tel:+919274385552" className="hover:text-theme-green transition-colors block">
                      +91 92743 85552
                    </a>
                    <a href="tel:+919265695552" className="hover:text-theme-green transition-colors block mt-1">
                      +91 92656 95552
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-theme-green mt-0.5 flex-shrink-0" />
                  <span>Ahmedabad, Gujarat, India</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="py-8 bg-neutral-950/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-body text-[11px] md:text-xs text-neutral-500">
            <p>© 2026 Zigiwigi Digital Marketing · All rights reserved</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-theme-green transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-theme-green transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}
