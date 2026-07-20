import React from 'react';
import { motion } from 'motion/react';
import { Network, Database, Layers, ArrowUpRight, Zap } from 'lucide-react';

export default function Trust() {
  const technologies = [
    { name: 'OpenAI', logoClass: 'text-emerald-400', desc: 'GPT models API' },
    { name: 'Google Cloud', logoClass: 'text-blue-400', desc: 'Gemini, Vertex AI' },
    { name: 'Slack', logoClass: 'text-yellow-400', desc: 'Custom workspace tools' },
    { name: 'Notion', logoClass: 'text-slate-300', desc: 'CRM, Knowledge Base' },
    { name: 'Microsoft', logoClass: 'text-indigo-400', desc: 'Azure, SharePoint integrations' },
    { name: 'HubSpot', logoClass: 'text-orange-400', desc: 'Sales CRM & pipelines' },
  ];

  return (
    <section id="trust" className="py-12 border-y border-[#140F19]/10 bg-[#FAF9F6]/50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-[#F4F3EF] to-transparent z-10" />
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-[#F4F3EF] to-transparent z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF4F18]">
            Powered by industry-leading technology pipelines
          </p>
        </div>

        {/* Desktop scrolling/flex-wrap layout of technologies logos */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:gap-12">
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-white hover:bg-white border border-[#140F19]/10 hover:border-[#FF4F18] shadow-[0_4px_20px_rgba(20,15,25,0.02)] transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[#140F19] border border-[#140F19]/10 group-hover:bg-[#FF4F18] transition-all duration-300">
                <Zap className="w-3.5 h-3.5 text-[#BEF264] transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#140F19] tracking-tight flex items-center">
                  {tech.name}
                  <ArrowUpRight className="w-2.5 h-2.5 text-[#FF4F18] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ml-0.5" />
                </span>
                <span className="text-[9px] text-[#140F19]/50 font-mono tracking-wide">{tech.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
