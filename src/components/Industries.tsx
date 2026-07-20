import React from 'react';
import { motion } from 'motion/react';
import { industries } from '../data';
import LucideIcon from './LucideIcon';
import { Sparkles, Briefcase } from 'lucide-react';

export default function Industries() {
  return (
    <section id="industries" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background blurs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[25%] left-0 w-[400px] h-[400px] rounded-full bg-[#BEF264]/4 blur-[110px]" />
        <div className="absolute bottom-[20%] right-0 w-[350px] h-[350px] rounded-full bg-[#FF4F18]/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <Briefcase className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Target Markets</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight mb-4" id="industries-heading">
            Industries We Serve
          </h2>
          
          <p className="text-[#140F19]/60 text-sm max-w-xl mx-auto font-normal" id="industries-subheading">
            We build specialized, industry-compliant automation networks tailored for high-growth sectors.
          </p>
        </div>

        {/* 12 industries grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {industries.map((ind, idx) => {
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className="group bg-white border border-[#140F19]/10 rounded-[28px] p-6 hover:border-[#FF4F18] hover:shadow-[0_12px_30px_rgba(20,15,25,0.02)] transition-all duration-300 flex items-center space-x-4 relative overflow-hidden"
                id={`industry-card-${ind.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-full bg-[#FAF9F6] group-hover:bg-[#FF4F18]/5 border border-[#140F19]/10 group-hover:border-[#FF4F18] flex items-center justify-center shrink-0 transition-all duration-300">
                  <LucideIcon
                    name={ind.iconName}
                    className="text-[#140F19] group-hover:text-[#FF4F18] transition-colors"
                    size={18}
                  />
                </div>

                <div className="text-left">
                  <h3 className="text-sm font-bold font-display text-[#140F19] tracking-tight group-hover:text-[#FF4F18] transition-colors">
                    {ind.name}
                  </h3>
                  <span className="text-[9px] text-[#140F19]/40 uppercase font-black tracking-widest block mt-0.5">
                    Automated &middot; Active
                  </span>
                </div>

                {/* Micro visual accent inside card */}
                <div className="absolute right-3 top-3 w-1.5 h-1.5 rounded-full bg-[#140F19]/10 group-hover:bg-[#FF4F18] transition-colors" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
