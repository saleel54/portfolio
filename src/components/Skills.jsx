import { motion } from 'framer-motion';
import { Layers, Cpu, Cloud, BrainCircuit, Terminal, Database, Settings } from 'lucide-react';

const Skills = () => {
  const competencies = [
    {
      icon: <Layers className="h-6 w-6 text-indigo-400 animate-pulse" />,
      title: "Full Stack Development",
      description: "Engineering robust frontend architectures with high-performance backends.",
      tags: ["NEXT.JS", "TYPESCRIPT", "NEST.JS", "DOCKER"],
      borderColor: "border-l-indigo-500"
    },
    {
      icon: <BrainCircuit className="h-6 w-6 text-purple-400" />,
      title: "AI/ML Integration",
      description: "Implementing state-of-the-art models into production environments.",
      tags: ["PYTORCH", "TRANSFORMERS", "LANGCHAIN", "FASTAPI"],
      borderColor: "border-l-purple-500"
    },
    {
      icon: <Cloud className="h-6 w-6 text-emerald-400" />,
      title: "Cloud Infrastructure",
      description: "Designing resilient, auto-scaling systems for high-traffic applications.",
      tags: ["AWS", "TERRAFORM", "KUBERNETES", "REDIS"],
      borderColor: "border-l-emerald-500"
    }
  ];

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Layers size={16} className="text-[#a2c2fc]" />,
      skills: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      title: "Backend Engineering",
      icon: <Terminal size={16} className="text-[#a2c2fc]" />,
      skills: ["Node.js", "Express.js", "PHP", "REST APIs"]
    },
    {
      title: "Databases & Storage",
      icon: <Database size={16} className="text-[#a2c2fc]" />,
      skills: ["PostgreSQL", "MySQL", "Neon", "Supabase"]
    },
    {
      title: "Artificial Intelligence",
      icon: <Cpu size={16} className="text-[#a2c2fc]" />,
      skills: ["Gemini AI", "CNN", "Machine Learning", "Model Training"]
    },
    {
      title: "Tools & Deployments",
      icon: <Settings size={16} className="text-[#a2c2fc]" />,
      skills: ["Git", "GitHub", "Vercel", "Render", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="py-28 relative overflow-hidden bg-[#09090b]">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Competencies Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold text-[#a2c2fc] uppercase tracking-widest mb-3 block">
            TECHNICAL ARSENAL
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Core Competencies
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Mastering the intersection of web engineering and machine learning.
          </p>
        </motion.div>

        {/* Competencies 3-Card Grid matching Image 4 */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {competencies.map((comp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl border border-zinc-800 bg-[#0d0d12]/50 p-6 flex flex-col justify-between border-l-4 ${comp.borderColor} shadow-lg hover:bg-[#111117]/80 hover:border-zinc-700/80 transition-all duration-300`}
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800/80 flex items-center justify-center mb-5">
                  {comp.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{comp.title}</h4>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">{comp.description}</p>
              </div>

              {/* Tags inside card */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {comp.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 bg-zinc-950/80 border border-zinc-850 rounded text-[9px] font-mono font-semibold text-zinc-500 tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Category breakdown header */}
        <div className="border-t border-zinc-800/40 pt-16 mb-12">
          <h3 className="text-xl font-bold text-white">Full Technological Stack</h3>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">Specific languages, frameworks, and database engines deployed in production.</p>
        </div>

        {/* Full Stack categorized list */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-[#0b0c10]/40 border border-zinc-850 p-5 rounded-2xl flex flex-col hover:border-zinc-800 transition-colors"
            >
              <div className="flex items-center gap-2 mb-4 border-b border-zinc-800/40 pb-3">
                {category.icon}
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{category.title}</h4>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-2.5 py-1 bg-zinc-900/60 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
