import { motion } from 'framer-motion';
import { Calendar, Building, Rocket, GitBranch, ArrowUpRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Founder & Full Stack Developer",
      company: "YAStudio",
      period: "May 2026 – Present",
      description: "Founded independent AI-focused software studio to research, build, and deploy custom intelligent SaaS solutions.",
      bullets: [
        "Founded independent AI-focused software studio focusing on real-world product building.",
        "Built and launched AI-powered products (HireLens AI, TruPix) from concept to live production.",
        "Managed complete software lifecycle, including UI design, API engineering, and database clustering.",
        "Designed scalable web systems combining modern React clients and optimized backends.",
        "Owned deployment, custom CI/CD pipelines, and maintenance, ensuring 99.9% uptime."
      ],
      icon: <Rocket className="h-5 w-5 text-indigo-400" />
    },
    {
      role: "Project Lead",
      company: "NAIN Innovation Project",
      period: "2025 – 2026",
      description: "Led a government-supported innovation initiative mentored through the IIIT Bangalore Innovation Centre.",
      bullets: [
        "Led a government-supported innovation initiative addressing real-world service booking complexities.",
        "Mentored directly through the prestigious IIIT Bangalore Innovation Centre.",
        "Directed a cross-functional student team, managing milestone delivery, sprints, and code standards.",
        "Managed project execution, slide presentations, and core reviews with government and academic panels."
      ],
      icon: <Building className="h-5 w-5 text-[#a2c2fc]" />
    }
  ];

  const journey = [
    {
      year: "2026",
      title: "Founded YAStudio",
      description: "Launched an independent software studio to build AI-driven web systems and scale intelligent SaaS products."
    },
    {
      year: "2026",
      title: "Launched HireLens AI",
      description: "Designed and shipped an end-to-end ATS resume analysis platform and interactive speech-based mock interview sandbox."
    },
    {
      year: "2026",
      title: "Developed TruPix AI",
      description: "Trained and deployed a Deep Learning CNN model identifying image authenticity and synthetic art."
    },
    {
      year: "2025",
      title: "Presided St. Philomena IT Club",
      description: "Elected President, driving technical culture, hosting hackathons, and expanding opportunities for 700+ students."
    },
    {
      year: "2025",
      title: "Led NAIN Innovation",
      description: "Spearheaded research and booking pipelines for NAIN, incubated under the IIIT Bangalore Innovation Centre."
    }
  ];

  return (
    <section id="experience" className="py-28 relative overflow-hidden bg-[#09090b]">
      {/* Ambient backgrounds */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-indigo-500/5 blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Work Experience Grid */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold text-[#a2c2fc] uppercase tracking-widest mb-3 block">
                ENGINEERING HISTORY
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-10">
                Work Experience
              </h2>

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div 
                    key={index}
                    className="p-6 rounded-2xl border border-zinc-850 bg-[#0c0d12]/50 hover:bg-[#111219]/70 hover:border-zinc-700/60 shadow-xl transition-all duration-300 relative group"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                        {exp.icon}
                      </div>
                      <div>
                        <span className="text-[10px] text-[#a2c2fc] font-bold tracking-wider uppercase block">
                          {exp.period}
                        </span>
                        <h4 className="text-lg font-bold text-white leading-snug group-hover:text-[#a2c2fc] transition-colors">
                          {exp.role}
                        </h4>
                        <span className="text-xs text-zinc-500 font-semibold">{exp.company}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-400 italic mb-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-2 text-xs text-zinc-400">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#a2c2fc] mt-1.5 flex-shrink-0"></span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Builder Journey Timeline */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold text-[#a2c2fc] uppercase tracking-widest mb-3 block">
                CHRONOLOGY
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight mb-10">
                Builder Journey
              </h2>

              {/* Vertical Timeline */}
              <div className="relative border-l border-zinc-850 pl-6 ml-3 space-y-8">
                {journey.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative"
                  >
                    {/* Circle dot on left timeline border */}
                    <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 border-2 border-zinc-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#a2c2fc] group-hover:scale-125 transition-transform"></span>
                    </span>

                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#a2c2fc] uppercase tracking-wider block mb-1">
                        {item.year}
                      </span>
                      <h4 className="text-sm font-bold text-white mb-1.5">{item.title}</h4>
                      <p className="text-xs text-zinc-500 leading-normal">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
