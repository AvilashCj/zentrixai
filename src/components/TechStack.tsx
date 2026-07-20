import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import { Sparkles, Brain, HelpCircle, ArrowUpRight } from 'lucide-react';

interface OrbitTechItem {
  name: string;
  category: string;
  iconName: string;
  description: string;
  color: string;
  highlightColor: string;
}

const orbitTechs: OrbitTechItem[] = [
  { 
    name: 'OpenAI', 
    category: 'LLM & Foundation', 
    iconName: 'BrainCircuit', 
    description: 'GPT-4o integrations for advanced reasoning and content generation systems.',
    color: 'bg-[#FF4F18]/10 text-[#FF4F18] border-[#FF4F18]/20',
    highlightColor: '#FF4F18'
  },
  { 
    name: 'Claude', 
    category: 'LLM & Foundation', 
    iconName: 'Sparkles', 
    description: 'Anthropic Claude models optimized for structured JSON schemas and tool-calling code.',
    color: 'bg-amber-100 text-amber-700 border-amber-200',
    highlightColor: '#F59E0B'
  },
  { 
    name: 'Gemini', 
    category: 'LLM & Foundation', 
    iconName: 'Cpu', 
    description: 'Google Gemini Flash for low-latency visual analytics and long-context analysis.',
    color: 'bg-[#BEF264]/10 text-emerald-700 border-[#BEF264]/25',
    highlightColor: '#BEF264'
  },
  { 
    name: 'n8n', 
    category: 'Workflow & Automation', 
    iconName: 'Workflow', 
    description: 'Hosting and orchestration of multi-step, asynchronous back-office workflow pipelines.',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    highlightColor: '#6366F1'
  },
  { 
    name: 'Python', 
    category: 'Programming & AI', 
    iconName: 'Terminal', 
    description: 'Robust backend analytics, custom scraping utilities, and statistical scripting.',
    color: 'bg-sky-50 text-sky-700 border-sky-200',
    highlightColor: '#0EA5E9'
  },
  { 
    name: 'Node.js', 
    category: 'Programming & API', 
    iconName: 'Code2', 
    description: 'High-throughput event loops driving real-time WebSocket messaging and API gateways.',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    highlightColor: '#10B981'
  },
  { 
    name: 'LangChain', 
    category: 'AI Framework', 
    iconName: 'Network', 
    description: 'Chaining agent actions, robust memory retrieval, and structured RAG lookups.',
    color: 'bg-pink-50 text-pink-700 border-pink-200',
    highlightColor: '#EC4899'
  },
  { 
    name: 'Supabase', 
    category: 'Database & Auth', 
    iconName: 'CloudLightning', 
    description: 'Secure, real-time PostgreSQL database layers with dynamic JWT security filters.',
    color: 'bg-[#FAF9F6] text-[#140F19] border-[#140F19]/10',
    highlightColor: '#140F19'
  },
  { 
    name: 'Docker', 
    category: 'DevOps & Containment', 
    iconName: 'Container', 
    description: 'Isolated microservices and standardized runner images built for instantaneous cloud scaling.',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    highlightColor: '#3B82F6'
  },
  { 
    name: 'AWS', 
    category: 'Cloud Infrastructure', 
    iconName: 'Cloud', 
    description: 'Enterprise serverless lambda execution, file buckets, and isolated network virtualization.',
    color: 'bg-orange-50 text-orange-700 border-orange-200',
    highlightColor: '#F97316'
  }
];

export default function TechStack() {
  const [rotation, setRotation] = useState(0);
  const [selectedTech, setSelectedTech] = useState<OrbitTechItem>(orbitTechs[0]);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Auto rotation in background - slower speed and pauses when hovered or dragged
  useEffect(() => {
    let animationId: number;
    const animate = () => {
      if (!isDragging && !isHovered) {
        setRotation(prev => (prev + 0.001) % (Math.PI * 2));
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, [isDragging, isHovered]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX;
    // Rotate 3D orbit with drag
    setRotation(prev => (prev + deltaX * 0.004) % (Math.PI * 2));
    setDragStartX(e.clientX);
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - dragStartX;
    setRotation(prev => (prev + deltaX * 0.006) % (Math.PI * 2));
    setDragStartX(e.touches[0].clientX);
  };

  return (
    <section id="tech-stack" className="py-24 relative overflow-hidden bg-[#F4F3EF] border-t border-[#140F19]/10 select-none">
      {/* Absolute futuristic backgrounds */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] left-[5%] w-[500px] h-[500px] rounded-full bg-[#FF4F18]/5 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] rounded-full bg-[#BEF264]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/80 text-xs font-bold text-[#140F19] tracking-wider uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4F18]" />
            <span>Developer Ecosystem</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display text-[#140F19] tracking-tight mb-4 leading-none" id="techstack-heading">
            3D Holographic Showcase
          </h2>
          
          <p className="text-[#140F19]/60 text-sm max-w-xl mx-auto font-normal" id="techstack-subheading">
            Drag or swipe to spin the circular orbit. Select any core vector node to analyze details.
          </p>
        </div>

        {/* Orbit Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
          
          {/* LEFT COLUMN: THE INTERACTIVE 3D ORBIT (lg:col-span-7) */}
          <div 
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={() => {
              handleMouseUpOrLeave();
              setIsHovered(false);
            }}
            onMouseEnter={() => setIsHovered(true)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUpOrLeave}
            className="lg:col-span-7 relative h-[420px] sm:h-[480px] flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-[40px] border border-[#140F19]/5 shadow-inner overflow-hidden cursor-grab active:cursor-grabbing"
          >
            {/* Holographic Glowing Central Node */}
            <div 
              className="absolute w-20 h-20 rounded-full bg-gradient-to-tr from-[#140F19] to-[#FF4F18]/80 flex items-center justify-center shadow-2xl z-15 border-2 border-white/40"
              style={{ pointerEvents: 'none' }}
            >
              <div className="absolute inset-2 rounded-full border border-white/20 border-dashed animate-spin" style={{ animationDuration: '12s' }} />
              <div className="absolute inset-0 bg-[#FF4F18]/10 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
              <Brain className="w-7 h-7 text-[#BEF264]" />
            </div>

            {/* Orbit Path Ellipse Visualizers - tilted using rotateX and perspective */}
            <div 
              className="absolute w-[340px] sm:w-[500px] h-[160px] sm:h-[220px] border border-[#140F19]/10 rounded-full pointer-events-none transform"
              style={{
                transform: 'rotateX(70deg)',
                boxShadow: '0 0 50px rgba(255, 79, 24, 0.03)'
              }}
            />
            <div 
              className="absolute w-[400px] sm:w-[580px] h-[200px] sm:h-[280px] border border-dashed border-[#140F19]/5 rounded-full pointer-events-none transform"
              style={{
                transform: 'rotateX(70deg) rotate(25deg)'
              }}
            />

            {/* Render Orbiting Icons */}
            {orbitTechs.map((tech, index) => {
              const count = orbitTechs.length;
              // Calculate trigonometric spatial positions
              const angle = (index / count) * Math.PI * 2 + rotation;
              
              // Wider, more spacious coordinate system to prevent overlap
              const radiusX = window.innerWidth < 640 ? 130 : 220; // Ellipse X Radius
              const radiusY = window.innerWidth < 640 ? 65 : 110;  // Ellipse Y Radius (provides beautiful spacing)

              const x = radiusX * Math.cos(angle);
              const y = radiusY * Math.sin(angle);
              
              // Scale and Opacity based on depth (sin(angle) goes from -1 [back] to 1 [front])
              const sinAngle = Math.sin(angle);
              const zNormalized = (sinAngle + 1) / 2; // Range 0 to 1
              
              // Depth-of-field 3D effects
              const scale = 0.7 + zNormalized * 0.45;       // Closer icons look larger
              const opacity = 0.45 + zNormalized * 0.55;     // Closer icons look crisp and opaque
              const blurVal = (1 - zNormalized) * 1.5;       // Back icons get subtle 3D cinematic blur
              const zIndex = Math.round(zNormalized * 20) + 5; // Layering relative to center node (zIndex 15)

              const isSelected = selectedTech.name === tech.name;

              return (
                <motion.div
                  key={tech.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTech(tech);
                  }}
                  style={{
                    x,
                    y,
                    scale,
                    opacity,
                    zIndex,
                    filter: `blur(${blurVal}px)`,
                    position: 'absolute'
                  }}
                  className={`group/node flex flex-col items-center justify-center cursor-pointer transition-all duration-300`}
                >
                  {/* Compact, elegant glassmorphic circular icon node */}
                  <div 
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-white border shadow-lg transition-all duration-300 ${
                      isSelected 
                        ? 'border-[#FF4F18] ring-4 ring-[#FF4F18]/10 scale-110 shadow-xl bg-white' 
                        : 'border-[#140F19]/10 group-hover/node:border-[#140F19]/30 group-hover/node:scale-105 bg-white/90 backdrop-blur-sm'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${tech.color}`}>
                      <LucideIcon name={tech.iconName} size={18} />
                    </div>
                  </div>

                  {/* Absolute subtle floating name label below circle (avoids horizontal box overlap completely!) */}
                  <div className="absolute -bottom-5 pointer-events-none transform transition-transform duration-300">
                    <span 
                      className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#FF4F18] text-white border-[#FF4F18] shadow-md scale-105'
                          : 'bg-white/90 text-[#140F19]/80 border-[#140F19]/10 group-hover/node:text-[#140F19] group-hover/node:border-[#140F19]/20'
                      }`}
                    >
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: DETAIL GLASSMOPHIC BENTO PANEL (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTech.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-[#140F19] text-white rounded-[32px] p-8 border border-white/5 shadow-2xl relative overflow-hidden h-full flex flex-col justify-between"
              >
                {/* Visual Glow Core behind details */}
                <div 
                  className="absolute right-[-40px] bottom-[-40px] w-64 h-64 rounded-full opacity-10 pointer-events-none blur-[60px] transition-all duration-300"
                  style={{ backgroundColor: selectedTech.highlightColor }}
                />

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-white/10 border border-white/5 text-[#BEF264]">
                      {selectedTech.category}
                    </span>
                    <HelpCircle className="w-4 h-4 text-white/30" />
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                        <LucideIcon name={selectedTech.iconName} className="text-[#BEF264]" size={22} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-display tracking-tight text-white">{selectedTech.name}</h3>
                      <p className="text-[9px] text-[#FF4F18] font-bold tracking-widest uppercase">ZENTRIX CAPABILITY ACCREDITED</p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <p className="text-xs text-white/70 leading-relaxed font-normal mb-6">
                      {selectedTech.description}
                    </p>

                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between text-xs font-bold uppercase text-white/40">
                        <span>Automation Tier</span>
                        <span className="text-[#BEF264] font-mono">INDUSTRIAL GRADE</span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-bold uppercase text-white/40">
                        <span>API Speed Rank</span>
                        <span className="text-sky-400 font-mono">ULTRA LOW LATENCY</span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-bold uppercase text-white/40">
                        <span>Data Custody</span>
                        <span className="text-emerald-400 font-mono">FULLY ENCRYPTED</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Need this integrated?</span>
                  <a 
                    href="#contact" 
                    className="inline-flex items-center space-x-1 px-4 py-2 rounded-full bg-white text-[#140F19] hover:bg-[#FF4F18] hover:text-white text-[10px] font-black uppercase tracking-wider transition-all shadow-md group"
                  >
                    <span>Request Build</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4F18] group-hover:text-white transition-all" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
