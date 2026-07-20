import React from 'react';
import { Zap, Twitter, Linkedin, Github, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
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
    <footer className="bg-[#140F19] border-t border-[#140F19]/20 pt-16 pb-8 text-white/60 relative overflow-hidden">
      
      {/* Background radial overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-[20%] w-[300px] h-[150px] rounded-full bg-[#FF4F18]/5 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#"
              onClick={(e) => handleScrollTo(e, '#')}
              className="flex items-center space-x-2 group focus:outline-none mb-5"
              id="footer-logo"
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-105 border border-white/10">
                <svg className="w-5 h-5 text-[#FF4F18]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" />
                  <circle cx="12" cy="12" r="6" stroke="currentColor" strokeOpacity="0.5" />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#BEF264" strokeWidth="2" />
                </svg>
              </div>
              <span className="text-lg font-black tracking-tight text-white uppercase">
                zentrix<span className="text-[#FF4F18]">AI</span>
              </span>
            </a>
            
            <p className="text-xs text-white/50 max-w-sm mb-6 leading-relaxed font-normal">
              Zentrix AI engineers secure, production-grade autonomous agents, GPT-powered chatbots, and API integrations that save companies hundreds of hours of manual operations.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center space-x-3.5" id="footer-social-links">
              {[
                { icon: Twitter, href: '#', label: 'Twitter / X' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Github, href: '#', label: 'GitHub' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#FF4F18] flex items-center justify-center text-white/50 hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation sitemaps */}
          <div className="md:col-span-3 text-center md:text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Sitemap</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="text-white/60 hover:text-[#FF4F18] transition-colors font-medium">
                  Agency Services
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleScrollTo(e, '#solutions')} className="text-white/60 hover:text-[#FF4F18] transition-colors font-medium">
                  Featured AI Systems
                </a>
              </li>
              <li>
                <a href="#how-it-works" onClick={(e) => handleScrollTo(e, '#how-it-works')} className="text-white/60 hover:text-[#FF4F18] transition-colors font-medium">
                  Onboarding Process
                </a>
              </li>
              <li>
                <a href="#case-studies" onClick={(e) => handleScrollTo(e, '#case-studies')} className="text-white/60 hover:text-[#FF4F18] transition-colors font-medium">
                  Case Studies
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services sitemaps */}
          <div className="md:col-span-4 text-center md:text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">AI Frameworks</h4>
            <ul className="space-y-2.5 text-xs text-white/50 font-normal">
              <li>Autonomous Agent Operations (n8n & Zapier)</li>
              <li>Knowledge Base Engineering (RAG & Pinecone)</li>
              <li>Fine-Tuned LLM Pipelines (OpenAI & Gemini)</li>
              <li>Sales Flow & CRM Integrations</li>
            </ul>
          </div>

        </div>

        {/* Legal block & copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40 font-normal">
          <div>
            <p>&copy; {currentYear} Zentrix AI Agency. All rights reserved. Registered USA. LLC.</p>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
