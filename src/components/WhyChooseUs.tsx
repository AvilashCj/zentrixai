import React from 'react';
import { motion } from 'motion/react';
import { whyChooseUs } from '../data';
import { ShieldCheck, Sparkles, Cpu, Clock, Zap, Layers, RefreshCw, BarChart2 } from 'lucide-react';

const iconsMap: Record<string, any> = {
  '24/7 AI Automation': Clock,
  'Custom-Built Solutions': Cpu,
  'Fast Deployment': Zap,
  'Secure & Scalable Systems': Layers,
  'Seamless Integrations': Sparkles,
  'Enterprise-Grade Security': ShieldCheck,
  'Dedicated Support': RefreshCw,
  'ROI-Focused Automation': BarChart2,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 relative overflow-hidden bg-[#FAF9F6] border-t border-[#140F19]/10">
      {/* Background radial effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#FF4F18]/5 blur-[100px]" />
        <div className="absolute top-[20%] left-[5%] w-[300px] h-[300px] rounded-full bg-[#BEF264]/4 blur-[90px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Why Zentrix AI</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight mb-4" id="why-choose-us-heading">
            Uncompromising Automation Excellence
          </h2>
          
          <p className="text-[#140F19]/60 text-sm max-w-xl mx-auto font-normal" id="why-choose-us-subheading">
            We don't sell generic software. We engineer fully integrated, custom enterprise agents that save time and reduce costs.
          </p>
        </div>

        {/* 8-Card Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, idx) => {
            const Icon = iconsMap[item.title] || ShieldCheck;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group bg-white border border-[#140F19]/10 rounded-[32px] p-8 hover:border-[#FF4F18] hover:shadow-[0_15px_40px_rgba(20,15,25,0.03)] transition-all duration-300 flex flex-col justify-between"
                id={`why-card-${idx}`}
              >
                <div>
                  {/* Icon wrapper */}
                  <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#140F19]/10 group-hover:border-[#FF4F18] group-hover:bg-[#FF4F18]/5 transition-all duration-300 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-[#140F19] group-hover:text-[#FF4F18] transition-colors" />
                  </div>

                  <h3 className="text-base font-bold font-display text-[#140F19] tracking-tight mb-3 group-hover:text-[#FF4F18] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#140F19]/60 text-xs leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Bottom line decorator */}
                <div className="w-8 h-[2px] bg-[#140F19]/10 group-hover:bg-[#FF4F18] transition-all duration-300 mt-6" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
