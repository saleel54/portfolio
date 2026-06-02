import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Cpu, ArrowUpRight, Check, ShieldCheck, BarChart3, Mic, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const FeaturedProduct = () => {
  const [atsScore, setAtsScore] = useState(0);
  const [pulseWave, setPulseWave] = useState([1.2, 0.8, 1.5, 0.6, 1.1]);
  const [hasScreenshot, setHasScreenshot] = useState(true);

  useEffect(() => {
    // Animate ATS Score up to 88% on mount
    const scoreTimer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 2;
        if (current >= 88) {
          setAtsScore(88);
          clearInterval(interval);
        } else {
          setAtsScore(current);
        }
      }, 25);
    }, 500);

    // Animate speech waves
    const waveTimer = setInterval(() => {
      setPulseWave(prev => prev.map(() => 0.5 + Math.random() * 1.5));
    }, 400);

    return () => {
      clearTimeout(scoreTimer);
      clearInterval(waveTimer);
    };
  }, []);

  const features = [
    { icon: <Brain size={16} className="text-[#a2c2fc]" />, text: "ATS Resume Analysis & Scoring" },
    { icon: <Cpu size={16} className="text-[#a2c2fc]" />, text: "Automated Skill Gap Detection" },
    { icon: <Sparkles size={16} className="text-[#a2c2fc]" />, text: "Gemini AI Recommendations" },
    { icon: <Mic size={16} className="text-[#a2c2fc]" />, text: "Voice-Based Mock Interviews" },
    { icon: <BarChart3 size={16} className="text-[#a2c2fc]" />, text: "Analytics Performance Dashboard" },
    { icon: <ShieldCheck size={16} className="text-[#a2c2fc]" />, text: "Secure Clerk Authentication" }
  ];

  const techStack = [
    "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Gemini AI", "Tailwind CSS"
  ];

  return (
    <section id="featured-product" className="py-28 relative overflow-hidden bg-[#09090b] border-t border-zinc-900">
      {/* Grid Pattern overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-dots opacity-30"></div>
        {/* Soft Radial Ambient light */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full radial-glow --glow-color-[rgba(99,102,241,0.06)] blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold tracking-wider uppercase border border-indigo-500/20 mb-4">
            <Sparkles size={12} className="animate-spin" />
            Flagship Product Launch
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            HireLens AI
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            AI-Powered Resume Analysis & Interview Preparation Platform
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Product Info */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                ATS Compatibility & Live Interview Sandbox
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                HireLens AI bridges the gap between candidates and high-growth careers. Using Gemini AI, it parses resumes against target job descriptions in real-time, isolates critical missing competencies, and builds a customized speech-based mock interview simulator.
              </p>

              {/* Grid of Key Features */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {features.map((feat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800/80 flex items-center justify-center">
                      {feat.icon}
                    </div>
                    <span className="text-xs sm:text-sm text-zinc-300 font-medium">{feat.text}</span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div className="mb-10">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block mb-3">
                  BUILT WITH PRODUCTION STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-zinc-900/60 border border-zinc-800/60 rounded-lg text-xs font-semibold text-[#a2c2fc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="https://hirelensbyyastudio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#a2c2fc] hover:bg-[#b5d0ff] text-zinc-950 font-semibold px-6 py-3 rounded-xl transition-all duration-300 text-sm tracking-wide shadow-lg shadow-[#a2c2fc]/10 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Visit HireLens AI
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="https://github.com/saleel54"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-md hover:bg-zinc-900/40 text-zinc-300 hover:text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 text-sm tracking-wide hover:border-zinc-700 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <FaGithub size={16} />
                  GitHub Repository
                </a>
              </div>

            </motion.div>
          </div>

          {/* Right Column: Dynamic Mockup Container */}
          <div className="lg:col-span-6 w-full relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Outer Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500/10 via-[#a2c2fc]/5 to-cyan-500/10 rounded-3xl blur-xl"></div>
              
              {/* Dashboard Layout Container */}
              <div className="relative rounded-3xl border border-zinc-850 bg-[#0d0d12]/95 shadow-2xl overflow-hidden">
                {hasScreenshot ? (
                  <div className="flex flex-col w-full group/browser">
                    {/* Browser Header Bar */}
                    <div className="flex items-center justify-between px-3 py-2.5 bg-[#0d0d12] border-b border-zinc-800/80 z-10">
                      <div className="flex space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80 inline-block"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80 inline-block"></span>
                      </div>
                      <div className="text-[9px] text-zinc-500 bg-zinc-950 border border-zinc-850 px-6 py-0.5 rounded font-mono select-none">
                        hirelens.app
                      </div>
                      <div className="w-8"></div>
                    </div>
                    {/* Image Frame */}
                    <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                      <img 
                        src="/images/hirelens.png" 
                        alt="HireLens AI Dashboard" 
                        onError={() => setHasScreenshot(false)}
                        className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-6">
                    {/* Mockup Header bar */}
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm">HL</div>
                        <div>
                          <h4 className="text-xs font-extrabold text-white">HireLens Dashboard</h4>
                          <span className="text-[10px] text-zinc-500 font-medium">Session ID: 9f8a32-gemini</span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Gemini Pipeline Active
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Left Mockup Card: ATS Dial */}
                      <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 flex flex-col items-center justify-center text-center">
                        <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-3">ATS MATCH MATCHING</h5>
                        <div className="relative w-28 h-28 flex items-center justify-center">
                          {/* SVG circle */}
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="56" cy="56" r="48" stroke="#1f2937" strokeWidth="6" fill="transparent" />
                            <circle 
                              cx="56" 
                              cy="56" 
                              r="48" 
                              stroke="#6366f1" 
                              strokeWidth="6" 
                              fill="transparent" 
                              strokeDasharray={2 * Math.PI * 48}
                              strokeDashoffset={2 * Math.PI * 48 * (1 - atsScore / 100)}
                              className="transition-all duration-1000 ease-out"
                            />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="font-display font-black text-2xl text-white">{atsScore}%</span>
                            <span className="text-[9px] text-[#a2c2fc] font-semibold">EXCELLENT</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Mockup Card: Skill Gap */}
                      <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 space-y-3.5">
                        <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">SKILL GAP ISOLATION</h5>
                        
                        <div className="space-y-1.5">
                          <span className="text-[9px] text-emerald-400 font-semibold block">MATCHED SKILLS:</span>
                          <div className="flex flex-wrap gap-1.5">
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/10">React</span>
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/10">Node.js</span>
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/10">APIs</span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[9px] text-rose-400 font-semibold block">RECOMMENDED ADDS:</span>
                          <div className="flex flex-wrap gap-1.5">
                            <span className="text-[9px] bg-rose-500/10 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/10">PostgreSQL</span>
                            <span className="text-[9px] bg-rose-500/10 text-rose-400 px-1.5 py-0.5 rounded border border-rose-500/10">Clerk Auth</span>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Bottom Mockup Card: AI Audio Sandbox */}
                    <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 mt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">VOICE PRACTICE SANDBOX</h5>
                        <span className="text-[9px] font-mono text-zinc-500">Audio Sync: Online</span>
                      </div>

                      <div className="bg-zinc-950 rounded-lg p-3 border border-zinc-800/60 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Mic size={14} className="text-[#a2c2fc]" />
                          <span className="text-[10px] text-zinc-300">Live AI Question Loop</span>
                        </div>
                        {/* Simulated waves */}
                        <div className="flex items-end gap-1 h-4">
                          {pulseWave.map((h, i) => (
                            <span 
                              key={i} 
                              className="w-1 bg-[#a2c2fc] rounded-full transition-all duration-300"
                              style={{ height: `${h * 10}px` }}
                            ></span>
                          ))}
                        </div>
                      </div>

                      <p className="text-[10px] text-zinc-500 italic bg-zinc-950/40 p-2 rounded border border-zinc-800/40 leading-normal">
                        "AI Recommendation: Connect your PostgreSQL schema optimization to quantifiable speed gains in your next query layout."
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
