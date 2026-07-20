import React from 'react';
import { motion } from 'motion/react';
import { stats } from '../data';
import { Sparkles, Cpu, ShieldCheck, Zap } from 'lucide-react';

export default function Stats() {
  return (
    <section id="stats" className="py-24 relative overflow-hidden bg-[#FAF9F6] border-y border-[#140F19]/10">
      {/* Dynamic background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[30%] w-[300px] h-[300px] rounded-full bg-[#FF4F18]/5 blur-[80px] animated-glow-3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Description with glow */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
              <Zap className="w-3.5 h-3.5 text-[#FF4F18]" />
              <span>Proven Results</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight mb-6 leading-none">
              Why Leaders <br />
              Partner With <span className="text-[#FF4F18]">Zentrix AI</span>
            </h2>

            <p className="text-[#140F19]/60 text-sm leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0 font-normal">
              Unlike generic consultants, we build real integration pipelines. Our agents handle real databases, synchronize records seamlessly, and resolve customer support queries using safe, enterprise-grade LLM architectures.
            </p>

            {/* Minor features list */}
            <div className="space-y-4 max-w-md mx-auto lg:mx-0">
              {[
                { icon: ShieldCheck, title: 'Safe & Compliant Architecture', text: 'Enterprise isolation protocols for full data custody.' },
                { icon: Cpu, title: 'Optimized LLM Pipelines', text: 'Custom models trained for task-specific intelligence.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-left">
                  <div className="w-9 h-9 rounded-full bg-[#140F19] flex items-center justify-center shrink-0 border border-[#140F19]/10">
                    <item.icon className="w-4 h-4 text-[#BEF264]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#140F19] tracking-wide">{item.title}</h4>
                    <p className="text-xs text-[#140F19]/60 mt-1">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Core Stats Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="relative bg-white border border-[#140F19]/10 rounded-[32px] p-8 overflow-hidden hover:border-[#FF4F18] hover:shadow-[0_15px_40px_rgba(20,15,25,0.03)] transition-all duration-300 group"
                  id={`stat-card-${idx}`}
                >
                  <span className="text-4xl sm:text-5xl font-black tracking-tight text-[#140F19] font-mono block">
                    {stat.value}
                  </span>
                  
                  <h3 className="text-xs font-bold text-[#FF4F18] mt-3 group-hover:text-[#140F19] transition-colors duration-300 uppercase tracking-wider">
                    {stat.label}
                  </h3>
                  
                  <p className="text-[#140F19]/50 text-xs mt-1.5 font-semibold leading-relaxed">
                    {stat.subtext}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
