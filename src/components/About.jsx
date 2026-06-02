import { motion } from 'framer-motion';
import { Terminal, Lightbulb, Compass, Award } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Lightbulb className="h-5 w-5 text-[#a2c2fc]" />,
      title: "Product Thinking",
      description: "Designing features around actual user problems, building end-to-end workflows, and creating products that scale."
    },
    {
      icon: <Compass className="h-5 w-5 text-[#a2c2fc]" />,
      title: "Startup Mindset",
      description: "Executing rapidly, building independently, and translating complex concepts into production-grade systems."
    }
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden bg-[#09090b]">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline and Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold text-[#a2c2fc] uppercase tracking-widest mb-3 block">
                ABOUT ME
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-8">
                Driven by logic. Designed for impact.
              </h2>
              
              <div className="space-y-6 text-zinc-400 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a BCA graduate specializing in <span className="text-white font-medium">Artificial Intelligence and Machine Learning</span> with hands-on experience building and deploying full-stack SaaS applications.
                </p>
                <p>
                  I independently design, develop, and deploy real-world software products combining modern web technologies, scalable backend systems, and AI-powered functionality.
                </p>
                <p>
                  My work ranges from intelligent resume analysis systems and AI authenticity detection tools to full-stack management platforms and business applications.
                </p>
                <p>
                  I enjoy solving practical problems through technology and continuously exploring new ways to combine AI with software engineering.
                </p>
              </div>

              {/* Value Cards */}
              <div className="grid sm:grid-cols-2 gap-6 mt-10 pt-8 border-t border-zinc-800/40">
                {values.map((val, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-900/80 border border-zinc-800/60 flex items-center justify-center">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1.5">{val.title}</h4>
                      <p className="text-xs text-zinc-500 leading-normal">{val.description}</p>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>

          {/* Right Column: Code Terminal Simulation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 w-full relative"
          >
            {/* Outer Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 to-[#60a5fa]/10 rounded-2xl blur-lg"></div>
            
            {/* Terminal Panel */}
            <div className="relative rounded-2xl border border-zinc-800 bg-[#0d0d12]/90 shadow-2xl overflow-hidden font-mono text-xs text-zinc-300">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#08080a] border-b border-zinc-800/60">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 rounded-full bg-[#ef4444]/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-[#eab308]/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-[#22c55e]/80 inline-block"></span>
                </div>
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-sans">
                  developer.json
                </span>
                <Terminal size={14} className="text-zinc-600" />
              </div>

              {/* Terminal Body */}
              <div className="p-6 space-y-4 leading-relaxed overflow-x-auto">
                <div>
                  <span className="text-[#c084fc]">const</span> <span className="text-white">builder</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">name:</span> <span className="text-[#a2c2fc]">"Yoosuf Ali Saleel"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">specialization:</span> <span className="text-[#a2c2fc]">"AI & Machine Learning"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">coreStack:</span> &#91;
                  <div className="pl-4">
                    <span className="text-[#60a5fa]">"React"</span>, <span className="text-[#60a5fa]">"Node.js"</span>, <span className="text-[#60a5fa]">"PostgreSQL"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-[#60a5fa]">"Gemini AI"</span>, <span className="text-[#60a5fa]">"Tailwind CSS"</span>
                  </div>
                  <span className="pl-4">&#93;,</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">focus:</span> <span className="text-[#818cf8]">&#123;</span>
                  <div className="pl-4">
                    <span className="text-zinc-500">fullStackDev:</span> <span className="text-[#22c55e]">true</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-500">aiProductBuilding:</span> <span className="text-[#22c55e]">true</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-500">deployments:</span> <span className="text-[#22c55e]">true</span>
                  </div>
                  <span className="pl-4">&#125;,</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-500">mindset:</span> <span className="text-[#a2c2fc]">"Build & Ship SaaS products"</span>
                </div>
                <div>
                  &#125;;
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
