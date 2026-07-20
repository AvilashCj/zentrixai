import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import AICore3D from './AICore3D';
import { 
  ArrowRight, 
  Bot, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Database, 
  Zap, 
  Sliders, 
  Shield, 
  MessageSquare, 
  Network,
  Target,
  TrendingUp,
  Puzzle,
  Plus,
  Minus,
  Smartphone,
  Check,
  Star
} from 'lucide-react';

interface AgentType {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  baseRoi: number;
  baseHours: number;
  setupTime: string;
  defaultBudget: string;
}

export default function Hero() {
  const agentTypes: AgentType[] = [
    {
      id: 'conversational',
      name: 'Support Agent',
      desc: 'Multilingual conversational AI for email & chat support',
      icon: <MessageSquare className="w-4 h-4 text-[#FF4F18]" />,
      baseRoi: 8.5,
      baseHours: 120,
      setupTime: '3-5 Days',
      defaultBudget: '$5,000 - $10,000'
    },
    {
      id: 'workflow',
      name: 'Workflow Automator',
      desc: 'Cross-platform API & pipeline sync via n8n/make',
      icon: <Network className="w-4 h-4 text-[#D946EF]" />,
      baseRoi: 12.0,
      baseHours: 280,
      setupTime: '5-7 Days',
      defaultBudget: '$10,000 - $25,000'
    },
    {
      id: 'analyst',
      name: 'Data Intelligence',
      desc: 'Automated scraping, structured analysis & SQL reports',
      icon: <Database className="w-4 h-4 text-sky-400" />,
      baseRoi: 9.5,
      baseHours: 180,
      setupTime: '4-6 Days',
      defaultBudget: '$5,000 - $10,000'
    },
    {
      id: 'autonomous',
      name: 'Autonomous Agent',
      desc: 'End-to-end executive operations with memory & tools',
      icon: <Cpu className="w-4 h-4 text-[#BEF264]" />,
      baseRoi: 16.5,
      baseHours: 640,
      setupTime: '10-14 Days',
      defaultBudget: '$25,000+'
    }
  ];

  const integrationChannels = [
    { id: 'slack', label: 'Slack & Discord' },
    { id: 'crm', label: 'CRM (HubSpot)' },
    { id: 'email', label: 'Email Integrations' },
    { id: 'custom', label: 'Custom REST API' }
  ];

  const volumeTiers = [
    { id: 'low', label: '1,000/mo', multiplier: 1.0 },
    { id: 'mid', label: '10,000/mo', multiplier: 2.2 },
    { id: 'high', label: '50,000/mo', multiplier: 4.5 },
    { id: 'enterprise', label: '100,000+/mo', multiplier: 8.0 }
  ];

  const [selectedAgent, setSelectedAgent] = useState<AgentType>(agentTypes[0]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['slack', 'email']);
  const [selectedVolume, setSelectedVolume] = useState(volumeTiers[1]);
  const [showConfigAlert, setShowConfigAlert] = useState(false);

  // FAQ Accordion active index
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Live calculated metrics
  const calculatedHours = Math.round(selectedAgent.baseHours * selectedVolume.multiplier);
  const calculatedRoi = (selectedAgent.baseRoi * (0.8 + selectedVolume.multiplier * 0.2)).toFixed(1);

  const toggleChannel = (channelId: string) => {
    setSelectedChannels(prev => 
      prev.includes(channelId)
        ? prev.filter(id => id !== channelId)
        : [...prev, channelId]
    );
  };

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDeploy = () => {
    const channelNames = selectedChannels
      .map(id => integrationChannels.find(c => c.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    const blueprintMessage = `Hi Zentrix AI team! I designed a custom AI Agent Blueprint using your Hero Configurator:
- Agent Type: ${selectedAgent.name}
- Workspace Channels: ${channelNames || 'Standalone Web Core'}
- Target Operational Volume: ${selectedVolume.label}
- Estimated Setup Speed: ${selectedAgent.setupTime}
- Target Monthly Hours Saved: ~${calculatedHours} hours

Let's schedule our strategy session to implement this automation!`;

    const blueprintObj = {
      message: blueprintMessage,
      budget: selectedAgent.defaultBudget
    };

    localStorage.setItem('zentrix_agent_blueprint', JSON.stringify(blueprintObj));
    window.dispatchEvent(new Event('zentrix-blueprint-updated'));

    setShowConfigAlert(true);
    setTimeout(() => {
      setShowConfigAlert(false);
      handleScrollTo('contact');
    }, 1800);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F4F3EF] selection:bg-[#FF4F18]/20 selection:text-[#140F19]"
    >
      {/* Decorative Minimal background grids / curves */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
        <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] rounded-full border border-[#140F19]/5" />
        <div className="absolute top-[20%] left-[10%] w-[450px] h-[450px] rounded-full border border-[#140F19]/5" />
        <div className="absolute top-[30%] left-[15%] w-[300px] h-[300px] rounded-full border border-[#140F19]/10 border-dashed" />
        
        {/* Glow fields matching theme palette */}
        <div className="absolute top-[15%] left-[25%] w-[400px] h-[400px] rounded-full bg-[#FF4F18]/5 blur-[120px] animated-glow-1" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-[#BEF264]/5 blur-[140px] animated-glow-2" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Main layout grid splitting Left (Light Swiss) and Right (Bento Stack) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start w-full">
          
          {/* ================= LEFT SIDE: SWISS EDITORIAL CANVAS ================= */}
          <div className="lg:col-span-7 flex flex-col space-y-10 pr-0 lg:pr-4">
            
            {/* Display Header */}
            <div className="flex flex-col space-y-4">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 self-start px-3 py-1 rounded-full border border-[#140F19]/15 bg-white/50 text-xs font-semibold tracking-wider text-[#140F19] uppercase"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FF4F18] animate-pulse" />
                <span>The New Standard of Agency</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-extrabold font-display tracking-tight text-[#140F19] leading-[0.95]"
                id="hero-headline"
              >
                Make <span className="text-[#FF4F18]">Good</span> <br />
                Ideas Better.
              </motion.h1>
            </div>

            {/* Main Interactive Portrait & Stats container with 3D Core */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-xl h-[360px] sm:h-[420px] rounded-[40px] overflow-hidden bg-white shadow-[0_15px_45px_rgba(20,15,25,0.06)] border border-[#140F19]/10"
            >
              <AICore3D />
            </motion.div>

            {/* Editorial Prose with Inline Badges (Replicating Screenshot text exactly) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col space-y-6"
            >
              <div className="text-xs font-bold uppercase tracking-widest text-[#140F19]/50 flex items-center space-x-2">
                <span className="h-[1px] w-6 bg-[#140F19]/30" />
                <span>Our Philosophy</span>
              </div>

              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#140F19] leading-snug max-w-2xl">
                We've Eliminated{' '}
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-[#BEF264] text-xs font-bold text-black border border-black/5 mx-1 uppercase shadow-sm">
                  <span>🟢</span> <span>Bureaucracy</span>
                </span>{' '}
                Enabling{' '}
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-[#FAF9F6] text-xs font-black text-[#140F19] border border-[#140F19]/10 mx-1 uppercase shadow-sm">
                  <span>zentrix</span>
                </span>{' '}
                To Use{' '}
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-[#E9D5FF] text-xs font-bold text-black border border-black/5 mx-1 uppercase shadow-sm">
                  <span>🟣</span> <span>Machine Intelligence</span>
                </span>{' '}
                To Help Brands Grow Faster{' '}
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-sky-100 text-xs font-bold text-[#1d4ed8] border border-blue-200 mx-1 uppercase shadow-sm">
                  <span>🔵</span> <span>Seamlessly</span>
                </span>{' '}
                And Operate More Effectively & Efficiently.
              </p>

              {/* Standard Launch Call buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => handleScrollTo('contact')}
                  className="px-8 py-4 rounded-full bg-[#D946EF] text-white hover:bg-[#c026d3] font-black uppercase tracking-wider text-xs shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer focus:outline-none flex items-center space-x-2"
                >
                  <span>Sign Up Now</span>
                  <Sparkles className="w-4 h-4 text-[#BEF264]" />
                </button>

                <button
                  onClick={() => handleScrollTo('solutions')}
                  className="px-8 py-4 rounded-full bg-[#140F19] hover:bg-[#FF4F18] text-white font-black uppercase tracking-wider text-xs shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer focus:outline-none flex items-center space-x-2 group"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#BEF264]" />
                </button>
              </div>
            </motion.div>

            {/* Mini section: Tech Boosts Creativity with interactive phone container */}
            <div className="border-t border-[#140F19]/10 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-4">
                <span className="px-3 py-1 rounded-full border border-[#140F19]/10 bg-white text-[10px] font-bold uppercase tracking-widest text-[#140F19]">
                  Our Solution
                </span>
                <h3 className="text-2xl font-bold font-display text-[#140F19] tracking-tight leading-none">
                  Tech Boosts Creativity.
                </h3>
                <p className="text-xs text-[#140F19]/60 leading-relaxed max-w-sm">
                  See how technology boosts creativity and innovation, helping individuals and brands express revolutionary ideas in entirely new ways.
                </p>

                <div className="space-y-2 pt-2">
                  <a href="#services" onClick={() => handleScrollTo('services')} className="group flex items-center justify-between p-3 rounded-xl border border-[#140F19]/10 hover:border-[#FF4F18] bg-white transition-all max-w-sm">
                    <span className="text-xs font-bold text-[#140F19]/80 font-mono">/01 Data-Driven Insights</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#140F19]/40 group-hover:text-[#FF4F18] group-hover:translate-x-0.5 transition-all" />
                  </a>
                  <a href="#services" onClick={() => handleScrollTo('services')} className="group flex items-center justify-between p-3 rounded-xl border border-[#140F19]/10 hover:border-[#FF4F18] bg-white transition-all max-w-sm">
                    <span className="text-xs font-bold text-[#140F19]/80 font-mono">/02 Bolder Creative Strategy</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#140F19]/40 group-hover:text-[#FF4F18] group-hover:translate-x-0.5 transition-all" />
                  </a>
                </div>
              </div>

              {/* Mock smartphone device showing insights */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative w-[180px] h-[250px] rounded-[30px] border-4 border-[#140F19] bg-[#140F19] p-3 shadow-xl overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#140F19] rounded-b-xl z-20" />
                  
                  {/* Inner screen content */}
                  <div className="w-full h-full rounded-[20px] bg-gradient-to-b from-[#ff3c5f] to-[#e11d48] p-3 flex flex-col justify-between text-white relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-bold font-mono tracking-wider opacity-90">ZENTRIX CORE v1.2</span>
                      <Sparkles className="w-3 h-3 text-[#BEF264] animate-spin" style={{ animationDuration: '6s' }} />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase tracking-widest bg-black/20 self-start px-2 py-0.5 rounded-full">
                        Efficiency
                      </span>
                      <div className="text-lg font-black tracking-tighter leading-none uppercase">
                        +340%
                      </div>
                      <p className="text-[8px] leading-tight text-white/80">
                        Automation workflow operationalized instantly.
                      </p>
                    </div>

                    <div className="bg-white/15 rounded-lg p-2 flex items-center justify-between">
                      <span className="text-[8px] font-mono">Real-time telemetry</span>
                      <div className="flex items-center space-x-0.5">
                        <span className="w-1 h-2 rounded bg-[#BEF264] animate-pulse" />
                        <span className="w-1 h-3 rounded bg-[#BEF264] animate-pulse" style={{ animationDelay: '0.1s' }} />
                        <span className="w-1 h-1 rounded bg-[#BEF264] animate-pulse" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ================= RIGHT SIDE: DUAL BENTO CANVAS ================= */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* ---------------- BENTO BLOCK 1: AI DEPLOYMENT CONTROLLER (DARK PLUM) ---------------- */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#140F19] rounded-[32px] p-6 sm:p-8 text-white border border-[#140F19] shadow-[0_20px_50px_rgba(20,15,25,0.15)] overflow-hidden relative group"
            >
              {/* Absolutes decorative background logo */}
              <div className="absolute right-[-30px] top-[-30px] opacity-10 text-white pointer-events-none select-none">
                <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="4" fill="none" />
                  <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </div>

              {/* Counters Header (Direct screenshot replica) */}
              <div className="grid grid-cols-3 gap-2 border-b border-white/10 pb-6 mb-6">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">100+</h4>
                  <p className="text-[9px] text-white/50 uppercase font-bold tracking-widest mt-1">Total Partners</p>
                </div>
                <div className="border-x border-white/10 px-3">
                  <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">10M+</h4>
                  <p className="text-[9px] text-white/50 uppercase font-bold tracking-widest mt-1">Client Earnings</p>
                </div>
                <div className="pl-2">
                  <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">15K+</h4>
                  <p className="text-[9px] text-white/50 uppercase font-bold tracking-widest mt-1">Creative Fans</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <p className="text-sm text-white/80 leading-relaxed font-medium">
                  Our AI-Powered Engine Analyzes Market Shifts In Real-Time. We Empower Your Brand To Build What <span className="text-[#FF4F18] font-bold">Lies Ahead</span> By Turning Raw Data Into An Unfair Advantage.
                </p>
              </div>

              {/* Nested Interactive Blueprint Engine */}
              <div className="border-t border-white/10 pt-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sliders className="w-4 h-4 text-[#FF4F18] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Interactive Blueprint Core</span>
                  </div>
                  <span className="text-[9px] font-mono text-[#BEF264] bg-[#BEF264]/10 border border-[#BEF264]/20 px-2 py-0.5 rounded-full uppercase">
                    Compute ROI Live
                  </span>
                </div>

                {/* Step 1: Specialist */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold uppercase text-white/40 tracking-widest">Step 1: Choose Specialist Type</span>
                  <div className="grid grid-cols-2 gap-2">
                    {agentTypes.map((agent) => {
                      const isSelected = selectedAgent.id === agent.id;
                      return (
                        <button
                          key={agent.id}
                          type="button"
                          onClick={() => setSelectedAgent(agent)}
                          className={`p-2.5 text-left rounded-xl border text-xs transition-all relative ${
                            isSelected
                              ? 'bg-white/10 border-white/30 text-white shadow-inner'
                              : 'bg-white/[0.02] border-white/5 text-white/60 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center space-x-1.5 mb-1">
                            {agent.icon}
                            <span className="font-bold block text-[10px] truncate">{agent.name}</span>
                          </div>
                          <span className="text-[8px] text-white/40 block truncate">{agent.setupTime} setup</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Workspace channels */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold uppercase text-white/40 tracking-widest">Step 2: Workspace Channels</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {integrationChannels.map((ch) => {
                      const isSelected = selectedChannels.includes(ch.id);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => toggleChannel(ch.id)}
                          className={`py-1.5 px-2 rounded-lg text-[9px] font-bold border transition-all text-center ${
                            isSelected
                              ? 'bg-[#FF4F18]/15 border-[#FF4F18]/40 text-[#FF4F18]'
                              : 'bg-white/[0.01] border-white/5 text-white/40 hover:text-white'
                          }`}
                        >
                          {ch.label.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Interaction Volume */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase text-white/40 tracking-widest">Step 3: Interaction Volume</span>
                    <span className="text-[10px] font-mono font-bold text-[#FF4F18]">{selectedVolume.label}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {volumeTiers.map((tier) => {
                      const isSelected = selectedVolume.id === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedVolume(tier)}
                          className={`py-1 rounded-lg text-[9px] font-semibold border transition-all text-center ${
                            isSelected
                              ? 'bg-white/10 border-white/30 text-white'
                              : 'bg-white/[0.01] border-white/5 text-white/40 hover:text-white'
                          }`}
                        >
                          {tier.label.replace('/mo', '')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic Return Outputs */}
                <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 grid grid-cols-2 gap-2 text-center">
                  <div className="flex flex-col border-r border-white/5">
                    <span className="text-[9px] text-white/40 uppercase font-semibold">Hours Reclaimed</span>
                    <span className="text-base font-bold font-mono text-[#FF4F18] mt-1">~{calculatedHours}h/mo</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-white/40 uppercase font-semibold">Target ROI</span>
                    <span className="text-base font-bold font-mono text-[#BEF264] mt-1">{calculatedRoi}x</span>
                  </div>
                </div>

                {/* Launch CTA */}
                <div className="relative pt-2">
                  <AnimatePresence mode="wait">
                    {showConfigAlert ? (
                      <motion.div
                        key="alert-state"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-[#BEF264] text-[#140F19] text-xs font-black rounded-full py-3.5 px-4 text-center flex items-center justify-center space-x-2"
                      >
                        <Zap className="w-4 h-4 animate-bounce text-[#FF4F18]" />
                        <span>Blueprint Compiled! pre-filling contact form...</span>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="btn-state"
                        onClick={handleDeploy}
                        className="w-full relative inline-flex items-center justify-center px-6 py-3.5 rounded-full text-xs font-black uppercase tracking-wider text-white transition-all bg-gradient-to-r from-[#FF4F18] to-amber-500 hover:opacity-95 shadow-md active:scale-[0.99] cursor-pointer focus:outline-none group"
                      >
                        <span className="relative flex items-center space-x-2">
                          <Zap className="w-4 h-4 text-white group-hover:scale-115 transition-transform" />
                          <span>Reserve Custom AI Blueprint</span>
                          <ArrowRight className="w-4 h-4 text-[#BEF264] group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* ---------------- BENTO BLOCK 2: ACCORDION FAQs (WHITE SCREEN REPLICA) ---------------- */}
            <div className="bg-white rounded-[32px] p-6 sm:p-8 text-[#140F19] border border-[#140F19]/10 shadow-[0_15px_45px_rgba(20,15,25,0.04)]">
              <h3 className="text-xl font-black text-[#140F19] tracking-tight uppercase mb-2">
                Frequently Asked Questions
              </h3>
              <p className="text-[10px] text-[#140F19]/60 leading-normal mb-6">
                See how technology boosts creativity and innovation, helping individuals express ideas in new ways.
              </p>

              <div className="space-y-3.5">
                {[
                  {
                    num: '/01',
                    q: 'Why AI? Why Now?',
                    a: 'Traditional agencies move slowly while the world sprints. Our AI approach helps your brand move faster and predict trends.'
                  },
                  {
                    num: '/02',
                    q: 'Does It Work For My Industry?',
                    a: 'Yes, our autonomous agents are fully customizable and pre-trained on diverse datasets spanning eCommerce, SaaS, fintech, and creative production.'
                  },
                  {
                    num: '/03',
                    q: 'What About "Human" Creativity?',
                    a: 'We amplify human potential rather than replacing it. Zentrix AI automates repetitive tasks to give your creative team total cognitive freedom.'
                  },
                  {
                    num: '/04',
                    q: 'How Fast Is "Fast"?',
                    a: 'Typical customized agent system deployment takes between 3 to 7 days, with initial returns and automated actions visible on day one.'
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="border-b border-[#140F19]/10 pb-3.5 last:border-none last:pb-0"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] font-mono text-[#140F19]/50">{faq.num}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-[#140F19] hover:text-[#FF4F18] transition-colors uppercase tracking-tight">
                            {faq.q}
                          </span>
                        </div>
                        <div className="w-6 h-6 rounded-full border border-[#140F19]/15 flex items-center justify-center text-[#140F19]/70 bg-white">
                          {isOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="text-xs text-[#140F19]/60 leading-relaxed mt-2.5 pl-7">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ---------------- BENTO BLOCK 3: WARP SPEED CALL (YELLOW REPLICA) ---------------- */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-[#F9E962] rounded-[32px] p-6 text-[#140F19] border border-[#140F19]/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="space-y-4 max-w-sm flex-1">
                {/* Embedded dynamic badge */}
                <div className="flex space-x-1.5 p-1 bg-white/40 rounded-full w-24 border border-white/20 shadow-sm justify-center">
                  <span className="w-5 h-5 rounded-full bg-[#BEF264] flex items-center justify-center text-[8px]">🟢</span>
                  <span className="w-5 h-5 rounded-full bg-[#FAF9F6] flex items-center justify-center text-[8px]">⚡</span>
                  <span className="w-5 h-5 rounded-full bg-[#FF4F18] flex items-center justify-center text-[8px] text-white font-mono font-bold">↗</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#140F19] tracking-tighter uppercase leading-none">
                  Ready To Scale<br />At Warp Speed?
                </h3>
                <p className="text-[11px] leading-relaxed text-[#140F19]/75">
                  Pause your current projects for now. Shift your focus towards what lies ahead and start building for the future today.
                </p>

                {/* Mini buttons */}
                <div className="flex items-center space-x-2 pt-2">
                  <button onClick={() => handleScrollTo('contact')} className="px-5 py-2.5 rounded-full bg-white text-[#140F19] border border-black/10 hover:bg-[#140F19] hover:text-white font-extrabold text-[10px] uppercase tracking-wide transition-all shadow-sm">
                    Sign Up
                  </button>
                  <button onClick={() => handleScrollTo('contact')} className="px-5 py-2.5 rounded-full bg-[#140F19] text-white hover:bg-[#FF4F18] font-extrabold text-[10px] uppercase tracking-wide transition-all shadow-md flex items-center space-x-1">
                    <span>Get Started</span>
                    <ArrowRight className="w-3 h-3 text-[#BEF264]" />
                  </button>
                </div>
              </div>

              {/* Landscape/Portrait styled photo */}
              <div className="w-[140px] h-[180px] rounded-2xl overflow-hidden border-2 border-[#140F19]/10 shadow-lg relative flex-shrink-0">
                <img 
                  src="/src/assets/images/ai_agency_workspace_1783500723447.jpg" 
                  alt="AI Agency workspace with glowing flowchart diagrams"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

          </div>

        </div>

        {/* ================= ARCHITECTURAL MAP CONNECTION ROW ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full mt-20 pt-16 border-t border-[#140F19]/10 relative"
          id="solar-ecosystem-nodes"
        >
          {/* Section heading */}
          <div className="text-center mb-12">
            <span className="text-xs font-mono tracking-widest text-[#FF4F18] uppercase bg-[#FF4F18]/5 border border-[#FF4F18]/10 px-3 py-1 rounded-full">
              Architectural Integration Map
            </span>
            <p className="text-[#140F19]/60 text-xs mt-3 uppercase tracking-wider font-bold">
              Click any core vector node to navigate directly to capabilities specifications
            </p>
          </div>

          {/* Interactive Node Grid resembling the diagram from screenshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-center justify-center relative z-10">
            
            {/* Strategy Card */}
            <motion.a
              href="#services"
              onClick={() => handleScrollTo('services')}
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex items-center space-x-3 p-4 rounded-2xl border border-[#140F19]/10 bg-white shadow-[0_4px_20px_rgba(20,15,25,0.03)] hover:border-[#FF4F18] transition-all group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#140F19] flex items-center justify-center">
                <Target className="w-5 h-5 text-[#FF4F18] group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-xs font-black text-[#140F19] uppercase tracking-wider">Strategy</h4>
                <p className="text-[9px] text-[#140F19]/50 font-mono">AI-Driven Roadmaps</p>
              </div>
            </motion.a>

            {/* Automation Card */}
            <motion.a
              href="#services"
              onClick={() => handleScrollTo('services')}
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex items-center space-x-3 p-4 rounded-2xl border border-[#140F19]/10 bg-white shadow-[0_4px_20px_rgba(20,15,25,0.03)] hover:border-[#FF4F18] transition-all group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#140F19] flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#BEF264] group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-xs font-black text-[#140F19] uppercase tracking-wider">Automation</h4>
                <p className="text-[9px] text-[#140F19]/50 font-mono">Smarter Workflows</p>
              </div>
            </motion.a>

            {/* AI Development Card */}
            <motion.a
              href="#services"
              onClick={() => handleScrollTo('services')}
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex items-center space-x-3 p-4 rounded-2xl border border-[#140F19]/10 bg-white shadow-[0_4px_20px_rgba(20,15,25,0.03)] hover:border-[#FF4F18] transition-all group md:scale-105"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#140F19] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-xs font-black text-[#140F19] uppercase tracking-wider">AI Systems</h4>
                <p className="text-[9px] text-[#140F19]/50 font-mono">Custom Mainframe</p>
              </div>
            </motion.a>

            {/* Integrations Card */}
            <motion.a
              href="#services"
              onClick={() => handleScrollTo('services')}
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex items-center space-x-3 p-4 rounded-2xl border border-[#140F19]/10 bg-white shadow-[0_4px_20px_rgba(20,15,25,0.03)] hover:border-[#FF4F18] transition-all group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#140F19] flex items-center justify-center">
                <Puzzle className="w-5 h-5 text-[#D946EF] group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-xs font-black text-[#140F19] uppercase tracking-wider">Integrations</h4>
                <p className="text-[9px] text-[#140F19]/50 font-mono">Seamless syncs</p>
              </div>
            </motion.a>

            {/* Growth Card */}
            <motion.a
              href="#services"
              onClick={() => handleScrollTo('services')}
              whileHover={{ y: -3, scale: 1.02 }}
              className="flex items-center space-x-3 p-4 rounded-2xl border border-[#140F19]/10 bg-white shadow-[0_4px_20px_rgba(20,15,25,0.03)] hover:border-[#FF4F18] transition-all group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#140F19] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-xs font-black text-[#140F19] uppercase tracking-wider">Growth</h4>
                <p className="text-[9px] text-[#140F19]/50 font-mono">Data-Backed Scaling</p>
              </div>
            </motion.a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
