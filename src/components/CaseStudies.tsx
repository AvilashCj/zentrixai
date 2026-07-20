import React from 'react';
import { motion } from 'motion/react';
import { caseStudies } from '../data';
import { TrendingUp, Sparkles, Building, ArrowRight, HeartPulse, ShoppingBag } from 'lucide-react';

export default function CaseStudies() {
  
  // Icon picker for case study industries
  const getIndustryIcon = (industry: string) => {
    switch (industry.toLowerCase()) {
      case 'real estate':
        return Building;
      case 'healthcare':
        return HeartPulse;
      case 'e-commerce':
        return ShoppingBag;
      default:
        return TrendingUp;
    }
  };

  return (
    <section id="case-studies" className="py-24 relative overflow-hidden bg-[#FAF9F6] border-y border-[#140F19]/10">
      {/* Background radial overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-0 w-[400px] h-[400px] rounded-full bg-[#FF4F18]/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <TrendingUp className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Success Outcomes</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight mb-4" id="casestudies-heading">
            Enterprise Client Success
          </h2>
          
          <p className="text-[#140F19]/60 text-sm max-w-xl mx-auto font-normal" id="casestudies-subheading">
            See how Zentrix AI automation pipelines helped our client base trim overhead, secure pipelines, and accelerate replies.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((cs, idx) => {
            const IndustryIcon = getIndustryIcon(cs.industry);
            return (
              <motion.div
                key={cs.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between bg-white border border-[#140F19]/10 rounded-[32px] p-8 hover:border-[#FF4F18] hover:shadow-[0_15px_40px_rgba(20,15,25,0.03)] transition-all duration-300"
                id={`case-card-${cs.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div>
                  {/* Card header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#140F19]/50 flex items-center">
                      <IndustryIcon className="w-4 h-4 mr-1.5 text-[#FF4F18]" />
                      {cs.industry}
                    </span>
                    <span className="text-[10px] font-mono text-[#140F19]/30 uppercase font-bold">Case #0{idx + 1}</span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-[#140F19] tracking-tight mb-4 group-hover:text-[#FF4F18] transition-colors">
                    {cs.title}
                  </h3>

                  {/* Impact Stat bubble */}
                  <div className="my-6 bg-[#FAF9F6] border border-[#140F19]/10 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-[#FF4F18] tracking-tight font-mono">
                      {cs.metric}
                    </span>
                    <span className="text-[9px] uppercase font-black text-[#140F19]/40 tracking-wider mt-1">
                      {cs.label}
                    </span>
                  </div>

                  <p className="text-[#140F19]/60 text-xs sm:text-sm leading-relaxed mb-6">
                    {cs.description}
                  </p>
                </div>

                {/* Outcome block */}
                <div className="border-t border-[#140F19]/10 pt-5 mt-auto">
                  <span className="text-[9px] font-black text-[#FF4F18] uppercase tracking-widest block mb-2">Measured Outcome:</span>
                  <p className="text-[#140F19] text-xs font-semibold leading-relaxed italic">
                    "{cs.outcome}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
