import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { featuredSolutions } from '../data';
import LucideIcon from './LucideIcon';
import { Check, Sparkles, FolderDot } from 'lucide-react';

export default function Solutions() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Sales', 'Operations', 'Marketing', 'Productivity', 'Finance'];

  const filteredSolutions = activeFilter === 'All'
    ? featuredSolutions
    : featuredSolutions.filter(sol => sol.category === activeFilter);

  return (
    <section id="solutions" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background radial effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[10%] right-[30%] w-[350px] h-[350px] rounded-full bg-[#FF4F18]/5 blur-[90px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
              <FolderDot className="w-3.5 h-3.5 text-[#FF4F18]" />
              <span>Catalog Systems</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight" id="solutions-heading">
              Featured AI Solutions
            </h2>
            
            <p className="text-[#140F19]/60 text-sm mt-3 font-normal" id="solutions-subheading">
              Ready-to-deploy architectural patterns we customize for your specific software environment.
            </p>
          </div>

          {/* Filtering Tab Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/80 border border-[#140F19]/10 rounded-full" id="solutions-filter-bar">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all focus:outline-none cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#140F19] text-white shadow-sm'
                    : 'text-[#140F19]/60 hover:text-[#140F19] hover:bg-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Solutions Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          id="solutions-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredSolutions.map((solution, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={solution.title}
                className="group bg-white border border-[#140F19]/10 rounded-[32px] p-6 hover:border-[#FF4F18] hover:shadow-[0_15px_40px_rgba(20,15,25,0.03)] transition-all duration-300 flex flex-col justify-between"
                id={`sol-card-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div>
                  {/* Category and Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#FF4F18] bg-[#FF4F18]/5 px-2 py-1 rounded-full border border-[#FF4F18]/10">
                      {solution.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#FAF9F6] border border-black/5 flex items-center justify-center">
                      <LucideIcon
                        name={solution.iconName}
                        className="text-[#140F19] group-hover:text-[#FF4F18] transition-colors"
                        size={16}
                      />
                    </div>
                  </div>

                  <h3 className="text-base font-bold font-display text-[#140F19] tracking-tight mb-2 group-hover:text-[#FF4F18] transition-colors">
                    {solution.title}
                  </h3>

                  <p className="text-[#140F19]/60 text-xs leading-relaxed mb-6">
                    {solution.description}
                  </p>
                </div>

                {/* Target Benefits list */}
                <div className="border-t border-[#140F19]/10 pt-4">
                  <span className="text-[9px] uppercase tracking-wider text-[#140F19]/40 font-bold block mb-2">Primary Impact</span>
                  <div className="space-y-1.5">
                    {solution.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center space-x-2 text-[11px] text-[#140F19]/80 font-medium">
                        <Check className="w-3.5 h-3.5 text-[#FF4F18] shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State if no filters matched */}
        {filteredSolutions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xs font-bold text-[#140F19]/50 uppercase tracking-wider">No solutions listed in this category yet. Check back soon!</p>
          </div>
        )}

      </div>
    </section>
  );
}
