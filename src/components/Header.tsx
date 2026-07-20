import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Services', href: '#services' },
    { label: 'Featured Solutions', href: '#solutions' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId.replace('#', ''));
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F4F3EF]/90 backdrop-blur-md border-b border-[#140F19]/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Original Concentric Radar Logo (Image 2 style) */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, '#')}
            className="flex items-center space-x-3 group focus:outline-none"
            id="header-logo"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#140F19] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-[#FF4F18]/10">
              <svg className="w-6 h-6 text-[#FF4F18]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {/* Nested premium rings matching Image 1 */}
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
                <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
                <circle cx="12" cy="12" r="2.2" stroke="currentColor" fill="currentColor" strokeWidth="1" />
                {/* Green/Lime arc matching Image 1 precisely */}
                <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" stroke="#BEF264" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-2xl font-extrabold font-display tracking-tight text-[#140F19]">
              zentrix<span className="text-[#FF4F18]">AI</span>
            </span>
          </a>

          {/* Centered Pill Desktop Navigation */}
          <nav className="hidden md:flex items-center bg-white/85 border border-[#140F19]/15 shadow-[0_4px_25px_rgba(20,15,25,0.06)] rounded-full px-8 py-2 space-x-6" id="desktop-nav">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-[11px] font-semibold uppercase tracking-wider text-[#140F19]/80 hover:text-[#FF4F18] transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[3px] rounded-full bg-[#FF4F18] transition-all duration-300 group-hover:w-3" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="relative inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-wider text-white bg-[#140F19] hover:bg-[#FF4F18] transition-all duration-300 focus:outline-none shadow-sm group"
              id="cta-nav-button"
            >
              <span className="relative flex items-center space-x-1.5">
                <span>Free Strategy Call</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 text-[#BEF264]" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full border border-[#140F19]/10 bg-white text-[#140F19] hover:text-[#FF4F18] focus:outline-none transition-colors"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b border-[#140F19]/10 shadow-lg overflow-hidden"
            id="mobile-nav-drawer"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="block px-4 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-[#140F19]/80 hover:text-[#FF4F18] hover:bg-[#F4F3EF] transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-4 border-t border-[#140F19]/5">
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, '#contact')}
                  className="w-full flex items-center justify-center px-4 py-3 rounded-full bg-[#140F19] text-sm font-bold uppercase tracking-wider text-white hover:bg-[#FF4F18] transition-colors"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-4 h-4 ml-2 text-[#BEF264]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
