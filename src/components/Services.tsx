import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { services } from '../data';
import { Service } from '../types';
import LucideIcon from './LucideIcon';
import { X, Check, ArrowRight, Sparkles } from 'lucide-react';

interface ServiceCardProps {
  key?: string;
  service: Service;
  index: number;
  onOpenModal: (service: Service) => void;
}

function ServiceCard({ service, index, onOpenModal }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glowStyle, setGlowStyle] = useState({ opacity: 0, x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    const rotateX = -(y - yc) / 12;
    const rotateY = (x - xc) / 12;
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlowStyle({
      opacity: 1,
      x,
      y
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowStyle({ opacity: 0, x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{
        transform,
        transition: 'transform 0.1s ease-out, box-shadow 0.1s ease-out',
        transformStyle: 'preserve-3d',
      }}
      className="group relative bg-white border border-[#140F19]/10 rounded-[32px] p-8 hover:border-[#FF4F18] hover:shadow-[0_25px_60px_rgba(20,15,25,0.06)] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
      id={`service-card-${service.id}`}
      onClick={() => onOpenModal(service)}
    >
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
        style={{
          opacity: glowStyle.opacity,
          background: `radial-gradient(circle 220px at ${glowStyle.x}px ${glowStyle.y}px, rgba(255, 79, 24, 0.07), transparent 80%)`
        }}
      />

      <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
        <div className="w-12 h-12 rounded-full bg-[#140F19] flex items-center justify-center border border-[#140F19]/10 group-hover:bg-[#FF4F18] transition-all duration-300 mb-6 shadow-sm">
          <LucideIcon
            name={service.iconName}
            className="text-[#BEF264] transition-colors duration-300"
            size={20}
          />
        </div>

        <h3 className="text-xl font-bold font-display text-[#140F19] tracking-tight mb-3 group-hover:text-[#FF4F18] transition-colors duration-300">
          {service.title}
        </h3>
        
        <p className="text-[#140F19]/60 text-sm leading-relaxed mb-6 font-normal">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-4" style={{ transform: 'translateZ(10px)' }}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenModal(service);
          }}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#140F19] group-hover:text-[#FF4F18] transition-colors focus:outline-none w-fit group/btn uppercase tracking-wider"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#FF4F18] group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleOpenModal = (service: Service) => {
    setSelectedService(service);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[25%] right-0 w-[400px] h-[400px] rounded-full bg-[#FF4F18]/5 blur-[100px] animated-glow-2" />
        <div className="absolute bottom-[20%] left-0 w-[450px] h-[450px] rounded-full bg-[#BEF264]/5 blur-[120px] animated-glow-1" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/50 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Specialized Capabilities</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display text-[#140F19] tracking-tight mb-6"
            id="services-heading"
          >
            Elite AI Integrations <br />
            <span className="text-[#FF4F18]">
              Automate Your Workload
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm text-[#140F19]/70 font-normal"
            id="services-subheading"
          >
            Stop wasting time on redundant processes. We deploy custom autonomous models and orchestrate serverless databases.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>
      </div>

      {/* Learn More Interactive Dialog Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-[#140F19]/80 backdrop-blur-md"
            />

            {/* Modal content box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-white rounded-[32px] border border-[#140F19]/10 p-6 md:p-8 shadow-2xl z-10 overflow-hidden text-[#140F19]"
              id="service-modal-panel"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 rounded-full text-[#140F19]/50 hover:text-white hover:bg-[#140F19] transition-all focus:outline-none"
                id="close-modal-button"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal header details */}
              <div className="flex items-start space-x-4 pr-8 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#140F19] flex items-center justify-center shrink-0">
                  <LucideIcon name={selectedService.iconName} className="text-[#BEF264]" size={20} />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold font-display text-[#140F19] tracking-tight">{selectedService.title}</h3>
                  <p className="text-[10px] text-[#FF4F18] font-bold tracking-wider uppercase mt-1">Zentrix AI Solution Deployment</p>
                </div>
              </div>

              <div className="border-t border-[#140F19]/10 pt-6">
                <p className="text-[#140F19]/75 text-xs leading-relaxed mb-6">
                  {selectedService.description}
                </p>

                <h4 className="text-[10px] font-black text-[#140F19]/40 uppercase tracking-widest mb-4">
                  What we build & integrate:
                </h4>

                {/* Staggered features list */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {selectedService.details.map((detail, dIdx) => (
                    <motion.li
                      key={detail}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: dIdx * 0.08 }}
                      className="flex items-start space-x-2.5 text-xs text-[#140F19]/80 font-semibold"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#BEF264] flex items-center justify-center shrink-0 mt-0.5 border border-black/5">
                        <Check className="w-2.5 h-2.5 text-[#140F19]" />
                      </div>
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Simulated ROI highlight */}
                <div className="bg-[#140F19] text-white rounded-2xl border border-white/5 p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-5 h-5 text-[#BEF264]" />
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">Target ROI Projection</p>
                      <p className="text-[9px] text-white/50">Typical output registered within first 30 days of launch</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-[#FF4F18] font-mono">80%+</span>
                    <p className="text-[8px] text-white/40 uppercase font-bold tracking-wider">Efficiency gain</p>
                  </div>
                </div>
              </div>

              {/* Action Trigger */}
              <div className="mt-8 pt-6 border-t border-[#140F19]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[10px] text-[#140F19]/50 uppercase font-bold">Interested in implementing {selectedService.title}?</p>
                <button
                  onClick={() => {
                    handleCloseModal();
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#140F19] text-white hover:bg-[#FF4F18] text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 focus:outline-none"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#BEF264]" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
