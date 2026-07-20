import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs } from '../data';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background radial overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#FF4F18]/5 blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Common Queries</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight" id="faq-heading">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4" id="faq-accordion-container">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-[24px] overflow-hidden border border-[#140F19]/10 transition-colors duration-300"
                id={`faq-item-${idx}`}
              >
                {/* Accordion Trigger Header Button */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full px-6 py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold font-display text-[#140F19] tracking-tight group-hover:text-[#FF4F18] transition-colors duration-200 pr-4">
                    {faq.question}
                  </span>
                  
                  {/* Rotating Chevron Icon */}
                  <span className={`w-7 h-7 rounded-full bg-[#FAF9F6] border border-[#140F19]/10 flex items-center justify-center shrink-0 text-[#140F19]/60 group-hover:text-[#FF4F18] transition-all duration-300 ${
                    isOpen ? 'rotate-180 border-[#FF4F18]/25 text-[#FF4F18]' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Animated Dropdown Answer Box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-[#140F19]/75 leading-relaxed border-t border-[#140F19]/10 pt-4 font-normal">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
