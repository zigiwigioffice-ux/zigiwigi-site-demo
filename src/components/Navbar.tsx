import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import ZigiwigiLogo from './ZigiwigiLogo';

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="relative z-[900]" id="mainHeader">
      
      {/* Sticky nav bar containing structural bounds */}
      <div className={`w-full py-4 transition-all duration-300 ${
        isSticky 
          ? 'fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-100 z-[950] animate-[stickySlide_0.4s_ease_forwards]' 
          : 'relative bg-white'
      }`} id="stickyNav">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-14" id="navigation_inner_container">
            
            {/* Logo */}
            <a href="#" className="flex items-center select-none" id="header-logo-link">
              <ZigiwigiLogo theme="light" width={115} height="auto" />
            </a>

            {/* Desktop Menus */}
            <nav className="hidden lg:flex items-center gap-8" id="desktop_menu_bar">
              <a href="#home" className="text-sm font-semibold font-body text-brand-black hover:text-theme-green transition-colors">Home</a>
              
              {/* Dropdown has-children */}
              <div className="relative group">
                <button className="text-sm font-semibold font-body text-brand-black hover:text-theme-green transition-colors inline-flex items-center gap-1 cursor-pointer">
                  <span>Services</span>
                  <ChevronDown className="h-3.5 w-3.5 group-hover:rotate-180 transition-transform duration-300" />
                </button>

                {/* Sub Menu */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-60 bg-white border border-neutral-100 shadow-xl rounded-xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                  <div className="grid grid-cols-1 gap-1">
                    {SERVICES_DATA.map((svc) => (
                      <a
                        key={svc.id}
                        href="#services"
                        className="px-4 py-2 font-body text-xs text-brand-text hover:text-theme-green hover:bg-neutral-50 transition-all block text-left"
                      >
                        {svc.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a href="#tools" className="text-sm font-semibold font-body text-brand-black hover:text-theme-green transition-colors">Easy Review QR</a>
              <a href="#tools" className="text-sm font-semibold font-body text-brand-black hover:text-theme-green transition-colors">FlowMatrix Pro</a>
              <a href="#founders" className="text-sm font-semibold font-body text-brand-black hover:text-theme-green transition-colors">About Us</a>
            </nav>

            {/* Right Buttons */}
            <div className="hidden lg:flex items-center gap-6">
              <a 
                href="tel:+919274385552" 
                className="text-[13px] font-semibold font-body text-brand-text hover:text-theme-green flex items-center gap-2 transition-colors"
                id="header_dial_phone_btn"
              >
                <Phone className="h-4 w-4 text-theme-green" />
                <span>+91 92743 85552</span>
              </a>
              <a 
                href="https://wa.me/919265695552" 
                target="_blank" 
                rel="noreferrer" 
                className="vs-btn text-xs py-2.5 px-6 uppercase tracking-wider"
                id="header_audit_btn"
              >
                <span>Free Audit</span>
              </a>
            </div>

            {/* Mobile Toggle Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              id="mobileMenuToggle"
              aria-label="Open mobile menu"
              className="lg:hidden p-2 border border-neutral-200 rounded-md text-brand-black hover:text-theme-green hover:border-theme-green transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay matching Section 3 specifications */}
      <div className={`fixed inset-0 bg-brand-black z-[9999] flex flex-col justify-center items-center transition-transform duration-300 ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`} id="mobileMenu">
        
        <div className="absolute top-6 right-6">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            id="mobileMenuClose"
            aria-label="Close mobile menu"
            className="p-3 text-white hover:text-theme-green transition-colors cursor-pointer"
          >
            <X className="h-7 w-7" />
          </button>
        </div>

        <div className="text-center space-y-12 max-w-sm px-6">
          
          <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center select-none" id="mobile-menu-logo-link">
            <ZigiwigiLogo theme="dark" width={145} height="auto" />
          </a>

          {/* Vertical Menu */}
          <nav className="flex flex-col gap-6 font-title text-xl font-bold text-white">
            {['Home', 'Services', 'Easy Review QR', 'FlowMatrix Pro', 'About Us'].map((label) => {
              const targetHash = label === 'Home' ? '#home' : label === 'Services' ? '#services' : label === 'About Us' ? '#founders' : '#tools';
              return (
                <a 
                  key={label}
                  href={targetHash}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-theme-green transition-colors"
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-neutral-900 flex flex-col gap-4">
            <a 
              href="tel:+919274385552" 
              className="text-neutral-400 font-body text-sm hover:text-theme-green transition-colors inline-flex justify-center items-center gap-2"
            >
              <Phone className="h-4 w-4 text-theme-green" /> +91 92743 85552
            </a>
            
            <a
              href="https://wa.me/919265695552"
              target="_blank"
              onClick={() => setIsMobileMenuOpen(false)}
              rel="noreferrer"
              className="vs-btn h-12 uppercase"
              id="mobile_modal_audit_btn"
            >
              <span>Get Free Audit</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes stickySlide {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </header>
  );
}
