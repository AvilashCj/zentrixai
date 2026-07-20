import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10">
      {/* Background radial overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#FF4F18]/5 blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Customer Testimonials</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-[#140F19] tracking-tight" id="testimonials-heading">
            What Our Partners Say
          </h2>
        </div>

        {/* Testimonials Slider Frame */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full bg-white border border-[#140F19]/10 rounded-[32px] p-8 sm:p-12 relative shadow-[0_15px_45px_rgba(20,15,25,0.03)] overflow-hidden text-[#140F19]"
              id="testimonial-active-card"
            >
              {/* Massive decorative quote mark */}
              <Quote className="absolute -top-4 -right-4 w-32 h-32 text-[#140F19]/5 pointer-events-none" />

              {/* Five Star rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FF4F18] text-[#FF4F18]" />
                ))}
              </div>

              {/* Testimonial Quote */}
              <blockquote className="text-lg sm:text-xl text-[#140F19] leading-relaxed font-medium italic mb-8">
                "{testimonials[activeIndex].content}"
              </blockquote>

              {/* Client Info Grid */}
              <div className="flex items-center space-x-4">
                {/* Custom Avatar Bubble */}
                <div className="w-12 h-12 rounded-full bg-[#140F19] flex items-center justify-center border border-[#140F19]/10 shadow-sm shrink-0">
                  <span className="text-sm font-black font-mono text-[#BEF264] uppercase">
                    {testimonials[activeIndex].avatarFallback}
                  </span>
                </div>

                <div className="flex flex-col">
                  <cite className="text-sm font-bold text-[#140F19] not-italic tracking-wide">
                    {testimonials[activeIndex].name}
                  </cite>
                  <span className="text-xs text-[#140F19]/60 font-medium">
                    {testimonials[activeIndex].role} &middot; <span className="text-[#FF4F18]">{testimonials[activeIndex].company}</span>
                  </span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        {/* Carousel Navigation Controller Buttons */}
        <div className="flex items-center justify-between mt-8" id="testimonial-nav-controls">
          {/* Indicator dots */}
          <div className="flex items-center space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-8 bg-[#FF4F18]' : 'w-2 bg-[#140F19]/20'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[#140F19]/10 bg-white hover:bg-[#140F19] hover:text-white flex items-center justify-center text-[#140F19] transition-all cursor-pointer focus:outline-none"
              id="prev-testimonial-btn"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#140F19]/10 bg-white hover:bg-[#140F19] hover:text-white flex items-center justify-center text-[#140F19] transition-all cursor-pointer focus:outline-none"
              id="next-testimonial-btn"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
