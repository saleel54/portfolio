import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, ShieldAlert, Cpu, Calendar, BarChart3, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const HireLensVisual = () => {
  const [hasScreenshot, setHasScreenshot] = useState(true);

  if (hasScreenshot) {
    return (
      <div className="absolute inset-0 bg-[#06070a] flex flex-col justify-between overflow-hidden group/browser">
        {/* Browser Header Bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#0d0d12] border-b border-zinc-800/80 z-10">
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
        {/* Real Screenshot Wrapper */}
        <div className="relative flex-grow overflow-hidden bg-zinc-950">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 opacity-30"></div>
          <img 
            src="/images/hirelens.png" 
            alt="HireLens AI Real Screenshot" 
            onError={() => setHasScreenshot(false)}
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" 
          />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-zinc-950 flex flex-col justify-between p-6">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">HL-PIPELINE // ACTIVE</span>
        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
      </div>
      <div className="flex items-center justify-center py-4">
        {/* Simple ATS Dial Vector */}
        <div className="w-24 h-24 rounded-full border-4 border-zinc-800 border-t-indigo-500 flex items-center justify-center relative">
          <span className="font-display font-black text-xl text-white">88%</span>
          <span className="absolute -bottom-5 text-[8px] text-zinc-500 uppercase tracking-widest">ATS Match</span>
        </div>
      </div>
      <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 border-t border-zinc-900 pt-3">
        <span>CLERK_AUTH // SECURE</span>
        <span>GEMINI_1.5 // ENABLED</span>
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "HireLens AI",
      tagline: "Flagship AI Platform",
      description: "AI-powered resume optimization and simulated voice interview sandbox detecting ATS discrepancies and matching competencies using Gemini AI models.",
      tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Gemini AI"],
      github: "https://github.com/saleel54",
      demo: "https://hirelensbyyastudio.vercel.app",
      linkText: "Explore Flagship Launch",
      isFeatured: true,
      visual: <HireLensVisual />
    },
    {
      title: "TruPix AI",
      tagline: "AI Authenticity Detection System",
      description: "Automated image authenticity verification platform detecting deepfakes, AI-generated art, and metadata manipulation using convolutional neural networks.",
      tech: ["Next.js", "FastAPI", "Python", "CNN", "Machine Learning"],
      github: "https://github.com/saleel54",
      demo: "https://example.com",
      linkText: "View Case Study",
      isFeatured: false,
      visual: (
        <div className="absolute inset-0 bg-[#06070a] flex flex-col justify-between overflow-hidden group/browser">
          {/* Browser Header Bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-[#0d0d12] border-b border-zinc-800/80 z-10">
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80 inline-block"></span>
            </div>
            <div className="text-[9px] text-zinc-500 bg-zinc-950 border border-zinc-850 px-6 py-0.5 rounded font-mono select-none">
              trupix.dev
            </div>
            <div className="w-8"></div>
          </div>
          {/* Real Screenshot Wrapper */}
          <div className="relative flex-grow overflow-hidden bg-zinc-950">
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 opacity-30"></div>
            <img 
              src="/images/trupix.png" 
              alt="TruPix AI Real Screenshot" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" 
            />
          </div>
        </div>
      )
    },
    {
      title: "Localynk",
      tagline: "Labour Management Ecosystem",
      description: "A comprehensive labour management ecosystem facilitating real-time coordination, dynamic scheduling, and automated billing for local services.",
      tech: ["React", "PostgreSQL", "PHP", "MySQL", "JavaScript"],
      github: "https://github.com/saleel54",
      demo: "https://example.com",
      linkText: "Explore Platform",
      isFeatured: false,
      visual: (
        <div className="absolute inset-0 bg-[#07090e] flex flex-col justify-between overflow-hidden group/browser">
          {/* Browser Header Bar */}
          <div className="flex items-center justify-between px-3 py-2 bg-[#0d0d12] border-b border-zinc-800/80 z-10">
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80 inline-block"></span>
            </div>
            <div className="text-[9px] text-zinc-500 bg-zinc-950 border border-zinc-850 px-6 py-0.5 rounded font-mono select-none">
              localynk.app
            </div>
            <div className="w-8"></div>
          </div>
          {/* Real Screenshot Wrapper */}
          <div className="relative flex-grow overflow-hidden bg-zinc-950">
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 opacity-30"></div>
            <img 
              src="/images/localynk.png" 
              alt="Localynk Real Screenshot" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" 
            />
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="py-28 relative overflow-hidden bg-[#09090b]">
      {/* Background Dots */}
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-2xl"
        >
          <span className="text-xs font-bold text-[#a2c2fc] uppercase tracking-widest mb-3 block">
            SELECTED SUITE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Products & Projects
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            A selection of tools and platforms built to solve real-world complexities through code.
          </p>
        </motion.div>

        {/* Dynamic Project Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group flex flex-col rounded-3xl border border-zinc-850 bg-[#0c0d12]/60 hover:bg-[#111219]/90 hover:border-zinc-700/60 overflow-hidden shadow-xl transition-all duration-500 ${
                project.isFeatured ? 'md:col-span-2 md:flex-row' : ''
              }`}
            >
              {/* Visual Presentation Frame */}
              <div className={`relative aspect-[16/10] bg-[#07080b] border-b border-zinc-800/60 overflow-hidden ${
                project.isFeatured ? 'md:w-1/2 md:aspect-auto md:border-b-0 md:border-r border-zinc-800/60' : 'w-full'
              }`}>
                {project.visual}

                {/* Tech Badge overlays at the bottom left of card media */}
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5 z-20">
                  {project.tech.slice(0, 2).map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 bg-zinc-950/80 border border-zinc-800 text-[10px] font-mono text-zinc-300 rounded font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Text Description Frame */}
              <div className={`p-6 sm:p-8 flex flex-col justify-between ${
                project.isFeatured ? 'md:w-1/2' : 'w-full'
              }`}>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold text-[#a2c2fc] uppercase tracking-wider">
                      {project.tagline}
                    </span>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-white transition-colors"
                      >
                        <FaGithub size={16} />
                      </a>
                    </div>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-[#a2c2fc] transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#a2c2fc] group-hover:text-[#b5d0ff] transition-all cursor-pointer">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                    {project.linkText}
                    <ArrowRight size={14} className="mt-0.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
