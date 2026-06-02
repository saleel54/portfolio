import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowUpRight, FileText, CheckCircle2 } from 'lucide-react';

const AnimatedCounter = ({ value, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  
  // Extract number and suffix (like '+', '%')
  const numericPart = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    let start = 0;
    const end = numericPart;
    if (start === end) {
      setCount(end);
      return;
    }
    
    const totalMiliseconds = duration * 1000;
    // Cap step interval to a reasonable rate
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 60); // Accelerate count-up
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [numericPart, duration]);

  return (
    <span className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
      {count}
      <span className="text-[#a2c2fc]">{suffix}</span>
    </span>
  );
};

const Hero = () => {
  const [imageError, setImageError] = useState(false);
  const stats = [
    { value: "4+", label: "Major Projects" },
    { value: "3+", label: "Live Deployments" },
    { value: "700+", label: "Students Impacted" },
    { value: "100%", label: "Self-Built Projects" }
  ];

  const badges = [
    "AI Product Builder",
    "Full Stack Developer",
    "SaaS Creator",
    "Open To Work"
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#09090b]">
      {/* Background Grids & Ambient Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-dots opacity-40"></div>
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        {/* Soft Indigo Orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full radial-glow --glow-color-[rgba(99,102,241,0.08)] blur-[100px] opacity-60"></div>
        {/* Soft Cyan Orb */}
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full radial-glow --glow-color-[rgba(6,182,212,0.05)] blur-[90px] opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Glowing Founder Photo Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mb-6 group cursor-pointer"
          >
            {/* Outer Glowing Border Ring */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#a2c2fc] via-[#60a5fa] to-[#c084fc] rounded-full blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-zinc-950 border-2 border-zinc-900 flex items-center justify-center">
              {!imageError ? (
                <img
                  src="/images/profile.png"
                  alt="Yoosuf Ali Saleel"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 text-white select-none">
                  <span className="font-display font-black text-2xl tracking-tighter text-[#a2c2fc]">YAS</span>
                  <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold mt-1">Dev</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md text-xs font-semibold text-zinc-300 tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#60a5fa] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#60a5fa]"></span>
              </span>
              Available for AI Collaborations
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Building <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#a2c2fc] via-[#60a5fa] to-[#c084fc]">AI-Powered Products</span> & Scalable Web Applications
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10 font-normal"
          >
            Full Stack Developer and AI Product Builder focused on creating intelligent software solutions, modern SaaS products, and impactful user experiences.
          </motion.p>

          {/* Checkmark Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-10 text-xs sm:text-sm text-zinc-400 font-medium border-b border-zinc-800/40 pb-6 w-full max-w-xl"
          >
            {badges.map((badge, index) => (
              <span key={index} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#a2c2fc]" />
                {badge}
              </span>
            ))}
          </motion.div>

          {/* Call To Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#a2c2fc] hover:bg-[#b5d0ff] text-zinc-950 font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 text-sm tracking-wide shadow-lg shadow-[#a2c2fc]/10 hover:shadow-[#a2c2fc]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              View Projects
              <ChevronDown size={16} className="mt-0.5 animate-bounce" />
            </a>

            <a
              href="https://hirelensbyyastudio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-md hover:bg-zinc-900/40 text-zinc-300 hover:text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 text-sm tracking-wide hover:border-zinc-700 hover:scale-[1.02] active:scale-[0.98]"
            >
              Live Product
              <ArrowUpRight size={16} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-zinc-800/80 bg-zinc-950/20 backdrop-blur-md hover:bg-zinc-900/40 text-zinc-300 hover:text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 text-sm tracking-wide hover:border-zinc-700 hover:scale-[1.02] active:scale-[0.98]"
            >
              Resume
              <FileText size={16} />
            </a>
          </motion.div>

          {/* Animated Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 border border-zinc-800/40 bg-zinc-950/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl w-full"
          >
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center justify-center text-center">
                <AnimatedCounter value={stat.value} />
                <span className="text-xs sm:text-sm text-zinc-500 font-semibold tracking-wider uppercase mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
