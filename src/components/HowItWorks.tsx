import React from 'react';
import { motion } from 'motion/react';
import { steps } from '../data';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background blurs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#FF4F18]/5 blur-[100px] animated-glow-1" />
        <div className="absolute bottom-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#BEF264]/5 blur-[100px] animated-glow-2" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Process Roadmap</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight mb-4" id="howitworks-heading">
            How We Onboard & Build
          </h2>
          
          <p className="text-[#140F19]/60 text-sm max-w-xl mx-auto font-normal" id="howitworks-subheading">
            Our structured framework ensures zero disruption to your daily pipelines, leading to a secure, turnkey deployment.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative border-l border-[#140F19]/15 ml-4 sm:ml-6 md:ml-32 pl-8 sm:pl-10 space-y-16">
          
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="relative group"
                id={`timeline-step-${idx}`}
              >
                {/* Timeline circle bubble node */}
                <span className="absolute -left-[45px] sm:-left-[53px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-[#140F19] border-2 border-[#140F19]/10 group-hover:border-[#FF4F18] group-hover:bg-[#FF4F18] transition-all duration-300 shadow-sm z-20">
                  <span className="text-xs font-black text-[#BEF264] group-hover:text-white font-mono">
                    {step.number}
                  </span>
                </span>

                {/* Left side static number tag (Desktop MD+ only) */}
                <div className="absolute left-[-168px] top-1.5 w-24 hidden md:flex flex-col items-end text-right">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#140F19] group-hover:text-[#FF4F18] transition-colors">
                    Phase {step.number}
                  </span>
                  <span className="text-[9px] text-[#140F19]/50 font-bold uppercase">Zentrix Engine</span>
                </div>

                {/* Content Box */}
                <div className="bg-white border border-[#140F19]/10 rounded-[32px] p-6 sm:p-8 hover:border-[#FF4F18] hover:shadow-[0_15px_40px_rgba(20,15,25,0.03)] transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-4">
                    <h3 className="text-lg sm:text-xl font-bold font-display text-[#140F19] tracking-tight group-hover:text-[#FF4F18] transition-colors">
                      {step.title}
                    </h3>
                    <span className="text-[9px] font-bold uppercase text-[#140F19] bg-[#BEF264] border border-black/5 px-2.5 py-1 rounded-full w-fit tracking-wider shadow-sm">
                      {step.highlight}
                    </span>
                  </div>

                  <p className="text-[#140F19]/60 text-xs sm:text-sm font-normal leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA bottom block */}
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white border border-[#140F19]/10 hover:border-[#FF4F18] text-xs font-bold uppercase tracking-wider text-[#140F19] transition-all cursor-pointer focus:outline-none"
            id="timeline-bottom-cta"
          >
            <span>Ready to discuss your process?</span>
            <span className="text-[#FF4F18] flex items-center font-bold">
              <span>Book Discovery Call</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </motion.button>
        </div>

      </div>
    </section>
  );
}
